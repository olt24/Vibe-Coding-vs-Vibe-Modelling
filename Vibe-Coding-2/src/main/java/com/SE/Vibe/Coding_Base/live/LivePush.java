package com.SE.Vibe.Coding_Base.live;

import java.io.IOException;
import java.time.Duration;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Queue;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedQueue;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ThreadFactory;
import java.util.concurrent.TimeUnit;
import java.util.stream.Stream;

import javax.annotation.PreDestroy;

import com.SE.Vibe.Coding_Base.simulation.run.RunFeed;
import com.SE.Vibe.Coding_Base.simulation.run.RunMachine;
import com.SE.Vibe.Coding_Base.simulation.run.RunStatus;
import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.adapter.NativeWebSocketSession;
import org.springframework.web.socket.handler.ConcurrentWebSocketSessionDecorator;

/**
 * Pushes the live twins, the simulation run and the activity of the twins to be
 * shown, which are the simulated ones while a run is active, to the connected
 * clients. A change of a twin only notes the machine, and the end of a run only
 * its ID; the sending happens on other threads, so no client can hold up
 * ingestion or a run.
 */
@Component
public class LivePush implements ClientOutbox.Messages {

	private static final Logger log = LoggerFactory.getLogger(LivePush.class);

	private static final Duration TWIN_INTERVAL = Duration.ofMillis(200);
	private static final Duration SAMPLE_INTERVAL = Duration.ofSeconds(1);
	private static final Duration TRACKING_INTERVAL = Duration.ofMillis(500);
	static final int SEND_TIME_LIMIT_MILLIS = 5_000;
	private static final int BUFFER_SIZE_LIMIT = 1024 * 1024;
	/** Tomcat's name for the time after which a blocked send fails. */
	private static final String TOMCAT_SEND_TIMEOUT = "org.apache.tomcat.websocket.BLOCKING_SEND_TIMEOUT";

	/** The form of every message. */
	private record Message(String type, Object data) {
	}

	private record Ended(long runId) {
	}

	private record Client(ConcurrentWebSocketSessionDecorator session, ClientOutbox outbox) {
	}

	private final LiveTwinStore twins;
	private final RunFeed runs;
	private final ObjectMapper json;
	private final ActivityHistory liveActivity = new ActivityHistory(null);
	/** That of the latest run seen to be active; replaced, not cleared, for the next. */
	private volatile ActivityHistory simulatedActivity;
	/** The run whose twins are to be shown, or null for the live ones; of the timer thread. */
	private Long shownRun;
	private final Set<Machine> changed = ConcurrentHashMap.newKeySet();
	/** The runs that have ended since the last tick of {@link #pushRun}. */
	private final Queue<Long> endedRuns = new ConcurrentLinkedQueue<>();
	private final Map<String, Client> clients = new ConcurrentHashMap<>();
	/** Each blocked client keeps one of these threads busy until its send is given up. */
	private final ExecutorService senders = Executors.newCachedThreadPool(daemons("ftdt-push-sender"));
	private final ScheduledExecutorService timer =
			Executors.newSingleThreadScheduledExecutor(daemons("ftdt-push-timer"));

	public LivePush(LiveTwinStore twins, RunFeed runs, ObjectMapper json) {
		this.twins = twins;
		this.runs = runs;
		this.json = json;
		// Called while the message is applied: it must not do more than this.
		twins.addListener(twin -> changed.add(Machine.byName(twin.machineName()).orElseThrow()));
		runs.addEndListener(endedRuns::add);
		every(TWIN_INTERVAL, () -> {
			pushChangedTwins();
			pushRun();
			endStuckSends();
		});
		every(SAMPLE_INTERVAL, this::sample);
		every(TRACKING_INTERVAL, this::pushTracking);
	}

	void connect(WebSocketSession session) {
		limitBlockingSends(session);
		ConcurrentWebSocketSessionDecorator decorated =
				new ConcurrentWebSocketSessionDecorator(session, SEND_TIME_LIMIT_MILLIS, BUFFER_SIZE_LIMIT);
		ClientOutbox outbox = new ClientOutbox(this, message -> decorated.sendMessage(new TextMessage(message)),
				senders, failure -> {
					log.debug("A message could not be sent to a client", failure);
					drop(session.getId());
				});
		// Registered before it is told what it misses, so that no change falls between.
		// Both in one step under the outbox's lock: otherwise the timer could come
		// first, and the first message would hold only the twins that just changed.
		synchronized (outbox) {
			clients.put(session.getId(), new Client(decorated, outbox));
			outbox.everythingMissing();
		}
	}

	/** Forgets a client whose connection has ended. */
	void disconnect(String sessionId) {
		Client client = clients.remove(sessionId);
		if (client != null) {
			client.outbox().close();
		}
	}

	int clientCount() {
		return clients.size();
	}

	@Override
	public String liveTwins(Set<Machine> machines) {
		return write("liveTwins", Stream.of(Machine.values())
				.filter(machines::contains)
				.map(twins::get)
				.toList());
	}

	@Override
	public String activity() {
		RunStatus status = runs.status();
		if (!status.running()) {
			return write("activity", liveActivity.all());
		}
		ActivityHistory simulated = simulatedActivity;
		// Empty while the timer has not yet seen that this run began.
		return write("activity", simulated != null && simulated.isOfRun(status.runId()) ? simulated.all()
				: new ActivityHistory(status.runId()).all());
	}

	@Override
	public String run() {
		return write("run", runs.status());
	}

	@Override
	public String tracking() {
		return write("tracking", runs.tracking());
	}

	@Override
	public String runEnded(long runId) {
		return write("runEnded", new Ended(runId));
	}

	private String write(String type, Object data) {
		try {
			return json.writeValueAsString(new Message(type, data));
		} catch (JsonProcessingException failure) {
			throw new IllegalStateException("A message cannot be written as JSON", failure);
		}
	}

	private void pushChangedTwins() {
		Set<Machine> machines = EnumSet.noneOf(Machine.class);
		for (Machine machine : Machine.values()) {
			if (changed.remove(machine)) {
				machines.add(machine);
			}
		}
		if (!machines.isEmpty()) {
			clients.values().forEach(client -> client.outbox().twinsChanged(machines));
		}
	}

	/**
	 * While a run is active, and once more for the runs that have ended. The ends
	 * are collected here and not sent as they happen, so that a run that starts and
	 * ends between two ticks is not missed and run messages keep their distance.
	 */
	private void pushRun() {
		// The ends first: the status read after them shows them or something newer.
		List<Long> ended = new ArrayList<>();
		for (Long runId = endedRuns.poll(); runId != null; runId = endedRuns.poll()) {
			ended.add(runId);
		}
		RunStatus status = runs.status();
		boolean otherTwins = follow(status);
		if (status.running() || !ended.isEmpty()) {
			clients.values().forEach(client -> client.outbox().runChanged(ended));
		}
		if (otherTwins) {
			// At once, so that no client waits for the next sample with activity of the others.
			clients.values().forEach(client -> client.outbox().activityChanged());
		}
	}

	/**
	 * Takes note of which twins are to be shown; for a run seen for the first time,
	 * its history begins empty.
	 *
	 * @return whether that is not what it was
	 */
	private boolean follow(RunStatus status) {
		Long run = status.running() ? status.runId() : null;
		if (Objects.equals(run, shownRun)) {
			return false;
		}
		shownRun = run;
		if (run != null) {
			simulatedActivity = new ActivityHistory(run);
		}
		return true;
	}

	private void pushTracking() {
		if (runs.status().running()) {
			clients.values().forEach(client -> client.outbox().trackingChanged());
		}
	}

	private void sample() {
		for (Machine machine : Machine.values()) {
			liveActivity.add(machine, twins.get(machine).state() == TwinState.RUNNING);
		}
		RunStatus status = runs.status();
		// First, so that a sample never goes into the history of another run.
		follow(status);
		if (status.running()) {
			for (RunMachine machine : status.machines()) {
				simulatedActivity.add(Machine.byName(machine.machineName()).orElseThrow(),
						machine.state() == TwinState.RUNNING);
			}
		}
		clients.values().forEach(client -> client.outbox().activityChanged());
	}

	/**
	 * With one sender for each client, the decorator never sees a second one and
	 * so never checks its time limit itself.
	 */
	private void endStuckSends() {
		clients.forEach((id, client) -> {
			if (client.session().getTimeSinceSendStarted() > SEND_TIME_LIMIT_MILLIS) {
				log.warn("Ending the connection of a client that has not taken a message for {} s",
						SEND_TIME_LIMIT_MILLIS / 1000);
				drop(id);
			}
		});
	}

	private void drop(String sessionId) {
		Client client = clients.remove(sessionId);
		if (client == null) {
			return;
		}
		client.outbox().close();
		try {
			// Closing can block as well, so it does not run on the timer.
			senders.execute(() -> close(client.session()));
		} catch (RejectedExecutionException stopping) {
			log.debug("The connection is left to the web server, which is stopping");
		}
	}

	private static void close(WebSocketSession session) {
		try {
			session.close(CloseStatus.SESSION_NOT_RELIABLE);
		} catch (IOException | RuntimeException failure) {
			log.debug("A connection did not close cleanly", failure);
		}
	}

	private static void limitBlockingSends(WebSocketSession session) {
		if (session instanceof NativeWebSocketSession nativeSession) {
			javax.websocket.Session socket = nativeSession.getNativeSession(javax.websocket.Session.class);
			if (socket != null) {
				socket.getUserProperties().put(TOMCAT_SEND_TIMEOUT, (long) SEND_TIME_LIMIT_MILLIS);
			}
		}
	}

	private void every(Duration interval, Runnable task) {
		timer.scheduleAtFixedRate(() -> {
			try {
				task.run();
			} catch (RuntimeException failure) {
				// An exception that escaped would silently end the timer.
				log.error("Pushing to the clients failed", failure);
			}
		}, interval.toMillis(), interval.toMillis(), TimeUnit.MILLISECONDS);
	}

	private static ThreadFactory daemons(String name) {
		return task -> {
			Thread thread = new Thread(task, name);
			thread.setDaemon(true);
			return thread;
		};
	}

	@PreDestroy
	void stop() {
		timer.shutdownNow();
		senders.shutdownNow();
		clients.clear();
	}
}
