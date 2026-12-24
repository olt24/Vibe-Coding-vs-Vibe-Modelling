package com.SE.Vibe.Coding_Base.live;

import java.io.IOException;
import java.time.Duration;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ThreadFactory;
import java.util.concurrent.TimeUnit;

import com.SE.Vibe.Coding_Base.simulation.run.RunReport;
import com.SE.Vibe.Coding_Base.simulation.run.RunService;
import com.SE.Vibe.Coding_Base.simulation.run.RunStatus;
import com.SE.Vibe.Coding_Base.simulation.run.TrackingReport;
import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.DisposableBean;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.ConcurrentWebSocketSessionDecorator;

/**
 * Pushes the live twins, the machines' activity and the simulation run to the connected clients: changed
 * twins every 200 ms, a new activity sample every second, the run with its simulated machines every
 * 200 ms and its package tracking every 500 ms while it is active, and its end. Activity is sampled, live
 * and simulated, whether or not anyone is connected.
 *
 * <p>Neither ingestion nor the run is ever involved in sending: a twin change only marks the machine, the
 * end of a run only marks it as due, and each client's {@link ClientOutbox} sends on a thread of its own.
 */
@Component
public class LivePush implements DisposableBean {

	static final Duration TWIN_INTERVAL = Duration.ofMillis(200);
	static final Duration RUN_INTERVAL = Duration.ofMillis(200);
	static final Duration TRACKING_INTERVAL = Duration.ofMillis(500);
	static final Duration ACTIVITY_INTERVAL = Duration.ofSeconds(1);
	/** A send to a client taking longer than this ends the connection. */
	static final int SEND_TIME_LIMIT_MILLIS = 5_000;
	private static final int SEND_BUFFER_LIMIT_BYTES = 1024 * 1024;

	private static final Logger log = LoggerFactory.getLogger(LivePush.class);

	private final LiveTwins liveTwins;
	private final RunService runs;
	private final ObjectMapper json;
	private final ActivityHistory activity = new ActivityHistory();
	private final Set<Machine> changed = ConcurrentHashMap.newKeySet();
	private final Map<String, ClientOutbox> clients = new ConcurrentHashMap<>();
	private final ScheduledExecutorService timer = Executors.newSingleThreadScheduledExecutor(named("live-push"));
	// Grows only as far as there are clients being sent to at the same time.
	private final ExecutorService senders = Executors.newCachedThreadPool(named("live-send"));

	private final ClientOutbox.Messages messages = new ClientOutbox.Messages() {

		@Override
		public String liveTwins(Set<Machine> machines) throws IOException {
			List<TwinSnapshot> twins = new ArrayList<>(machines.size());
			for (Machine machine : machines) { // an EnumSet, so in process order
				twins.add(LivePush.this.liveTwins.get(machine));
			}
			return message("liveTwins", twins);
		}

		@Override
		public String activity() throws IOException {
			RunStatus status = LivePush.this.runs.status();
			return message("activity", LivePush.this.activity.all(status.running() ? status.runId() : null));
		}

		@Override
		public ClientOutbox.RunMessage run() throws IOException {
			RunReport report = LivePush.this.runs.report();
			return new ClientOutbox.RunMessage(message("run", report), report.status().running());
		}

		@Override
		public ClientOutbox.RunMessage tracking() throws IOException {
			TrackingReport tracking = LivePush.this.runs.tracking();
			return new ClientOutbox.RunMessage(message("tracking", tracking), tracking != null);
		}

		@Override
		public String runEnded(long runId) throws IOException {
			return message("runEnded", new RunEnded(runId));
		}
	};

	/** @param json the mapper of the HTTP API, so that twins look the same on both ways */
	public LivePush(LiveTwins liveTwins, RunService runs, ObjectMapper json) {
		this.liveTwins = liveTwins;
		this.runs = runs;
		this.json = json;
		liveTwins.addListener(twin -> changed.add(Machine.byName(twin.machineName()).orElseThrow()));
		runs.addListener((runId, resultsStored) -> clients.values()
				.forEach(client -> client.runOver(resultsStored ? runId : null)));
		every(TWIN_INTERVAL, this::pushChanges);
		every(RUN_INTERVAL, this::pushRunProgress);
		every(TRACKING_INTERVAL, this::pushTracking);
		every(ACTIVITY_INTERVAL, this::sampleActivity);
	}

	/** Takes on a new client, which is sent all current data first. */
	void connect(WebSocketSession session) {
		WebSocketSession limited = new ConcurrentWebSocketSessionDecorator(session, SEND_TIME_LIMIT_MILLIS,
				SEND_BUFFER_LIMIT_BYTES);
		ClientOutbox outbox = new ClientOutbox(limited, messages, senders);
		clients.put(session.getId(), outbox);
		outbox.wake();
	}

	void disconnect(String sessionId) {
		ClientOutbox outbox = clients.remove(sessionId);
		if (outbox != null) {
			outbox.discard();
		}
	}

	int clientCount() {
		return clients.size();
	}

	private void pushChanges() {
		Set<Machine> due = EnumSet.noneOf(Machine.class);
		for (Machine machine : Machine.values()) {
			// A change from here on marks the machine again, for the next round.
			if (changed.remove(machine)) {
				due.add(machine);
			}
		}
		if (!due.isEmpty()) {
			clients.values().forEach(client -> client.twinsChanged(due));
		}
	}

	/** Without a run there is no news: its end is reported by the listener. */
	private void pushRunProgress() {
		if (runs.status().running()) {
			clients.values().forEach(ClientOutbox::runProgressed);
		}
	}

	private void pushTracking() {
		if (runs.status().running()) {
			clients.values().forEach(ClientOutbox::trackingProgressed);
		}
	}

	/** Package-visible so that a test can make the push send continuously. */
	void sampleActivity() {
		activity.record(liveTwins.all());
		RunReport report = runs.report();
		if (report.status().running()) {
			activity.recordSimulated(report.status().runId(), report.machines());
		}
		clients.values().forEach(ClientOutbox::activityRecorded);
	}

	private String message(String type, Object data) throws IOException {
		return json.writeValueAsString(new Message(type, data));
	}

	private record Message(String type, Object data) {
	}

	private record RunEnded(long runId) {
	}

	private void every(Duration interval, Runnable task) {
		timer.scheduleAtFixedRate(() -> {
			try {
				task.run();
			}
			catch (RuntimeException e) {
				// An exception escaping here would end the repetition for good.
				log.error("Pushing to the clients failed", e);
			}
		}, interval.toNanos(), interval.toNanos(), TimeUnit.NANOSECONDS);
	}

	private static ThreadFactory named(String name) {
		return task -> {
			Thread thread = new Thread(task, name);
			thread.setDaemon(true);
			return thread;
		};
	}

	@Override
	public void destroy() {
		timer.shutdownNow();
		clients.values().forEach(ClientOutbox::discard);
		clients.clear();
		senders.shutdownNow();
	}
}
