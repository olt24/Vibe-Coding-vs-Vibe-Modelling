package com.SE.Vibe.Coding_Base.live;

import java.time.Duration;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ThreadFactory;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.ingestion.TwinListener;
import com.SE.Vibe.Coding_Base.simulation.run.RunListener;
import com.SE.Vibe.Coding_Base.simulation.run.RunService;
import com.SE.Vibe.Coding_Base.simulation.run.RunStatus;
import com.SE.Vibe.Coding_Base.simulation.run.RunTracking;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.Twin;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.SmartLifecycle;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.WebSocketSession;

/**
 * Pushes the live twins, the recent activity and the runs to every connected client (PLAN.md "Push"
 * and "Push cadence"): changed twins every 200 ms, the activity every second, the active run every
 * 200 ms, its package tracking every 500 ms, and each run's end once. The activity is that of the live twins, and while a run is active
 * that of its simulated twins (PLAN.md I-7); both histories are kept apart.
 *
 * <p>Its one scheduler thread never sends; each {@link ClientChannel} does that on its own. So neither
 * the processing of messages nor any client waits for another client.
 */
@Component
public class LiveBroadcaster implements TwinListener, RunListener, SmartLifecycle {

	/** The times and limits; tests use shorter ones. */
	record Settings(Duration pushInterval, Duration sampleInterval, Duration sendTimeLimit, int bufferLimitBytes,
			Duration trackingInterval) {

		static final Settings STANDARD = new Settings(Duration.ofMillis(200), Duration.ofSeconds(1),
				Duration.ofSeconds(5), 1024 * 1024);

		/** With tracking as often as in production. */
		Settings(Duration pushInterval, Duration sampleInterval, Duration sendTimeLimit, int bufferLimitBytes) {
			this(pushInterval, sampleInterval, sendTimeLimit, bufferLimitBytes, Duration.ofMillis(500));
		}
	}

	/** The data of a {@code runEnded} message. */
	record EndedRun(long runId) {
	}

	/** The envelope of every message. */
	record Envelope(String type, Object data) {
	}

	private static final Logger LOG = LoggerFactory.getLogger(LiveBroadcaster.class);

	private final TwinRegistry registry;
	private final ObjectMapper json;
	private final Settings settings;
	private final ActivityHistory activity = new ActivityHistory();
	private final ClientChannel.Content content = new Content();

	/** Guards what follows it, up to the channels; held only briefly, never during any sending. */
	private final Object lock = new Object();
	private final Set<Machine> changed = EnumSet.noneOf(Machine.class);
	private RunStatus latestRun = RunStatus.NO_RUN;
	/** The packages of the active run as last heard of; null before the first one. */
	private RunTracking latestTracking;
	/** The ends of runs since the last push, in their order. */
	private final List<RunStatus> runEnds = new ArrayList<>();
	/** The samples of the simulated twins of the latest run; null before the first one. */
	private ActivityHistory simulatedActivity;
	private Long simulatedRunId;
	/** A run has started or ended since the last push, so another activity applies. */
	private boolean activitySwitched;
	private final Map<String, ClientChannel> channels = new LinkedHashMap<>();

	private ScheduledExecutorService scheduler;
	private ExecutorService senders;

	@Autowired
	public LiveBroadcaster(TwinRegistry registry, MessageProcessor processor, ObjectMapper json, RunService runs) {
		this(registry, processor, json, Settings.STANDARD);
		runs.addListener(this);
	}

	LiveBroadcaster(TwinRegistry registry, MessageProcessor processor, ObjectMapper json, Settings settings) {
		this.registry = registry;
		this.json = json;
		this.settings = settings;
		processor.addListener(this);
	}

	/** Runs on the thread that processes the message, so it only takes note. */
	@Override
	public void twinChanged(Twin previous, Twin current) {
		synchronized (lock) {
			changed.add(current.machine());
		}
	}

	/** Runs on the thread of the simulation, so it only takes note. */
	@Override
	public void runStatus(RunStatus status) {
		synchronized (lock) {
			latestRun = status;
			if (status.running() && !status.runId().equals(simulatedRunId)) {
				simulatedRunId = status.runId();
				simulatedActivity = new ActivityHistory();
				activitySwitched = true;
			}
			if (!status.running()) {
				activitySwitched = true;
				// Kept apart: a short run can start and end between two pushes.
				runEnds.add(status);
			}
		}
	}

	/** Runs on the thread of the simulation, so it only takes note. */
	@Override
	public void runTracking(RunTracking tracking) {
		synchronized (lock) {
			latestTracking = tracking;
		}
	}

	@Override
	public synchronized void start() {
		if (scheduler != null) {
			return;
		}
		senders = Executors.newCachedThreadPool(daemonThreads("live-sender-"));
		scheduler = Executors.newSingleThreadScheduledExecutor(daemonThreads("live-broadcaster-"));
		schedule(this::push, settings.pushInterval());
		schedule(this::sample, settings.sampleInterval());
		schedule(this::pushTracking, settings.trackingInterval());
	}

	@Override
	public synchronized void stop() {
		if (scheduler == null) {
			return;
		}
		scheduler.shutdownNow();
		scheduler = null;
		List<ClientChannel> open;
		synchronized (lock) {
			open = new ArrayList<>(channels.values());
			channels.clear();
		}
		open.forEach(channel -> closeInBackground(channel, CloseStatus.GOING_AWAY));
		senders.shutdown();
		try {
			if (!senders.awaitTermination(2, TimeUnit.SECONDS)) {
				senders.shutdownNow();
			}
		}
		catch (InterruptedException ex) {
			Thread.currentThread().interrupt();
		}
	}

	@Override
	public synchronized boolean isRunning() {
		return scheduler != null;
	}

	/** Adds a client; it receives all twins and the activity first. */
	synchronized void connect(WebSocketSession session) {
		if (scheduler == null) {
			return;
		}
		ClientChannel channel = new ClientChannel(session, content, senders,
				(int) settings.sendTimeLimit().toMillis(), settings.bufferLimitBytes(), this::drop);
		// In one step, so that no change can fall between the first message and the later ones.
		synchronized (lock) {
			// If a run has ended since the last push, the next one brings the news, in its order.
			channel.offerEverything(runEnds.isEmpty() ? latestRun : null);
			if (latestRun.running()) {
				channel.offerTracking();
			}
			channels.put(channel.id(), channel);
		}
	}

	void disconnect(String sessionId) {
		synchronized (lock) {
			ClientChannel channel = channels.remove(sessionId);
			if (channel != null) {
				channel.stop();
			}
		}
	}

	int clientCount() {
		synchronized (lock) {
			return channels.size();
		}
	}

	/** Every push interval: hand over what is new, and disconnect clients that accept nothing. */
	private void push() {
		List<ClientChannel> stalled = new ArrayList<>();
		synchronized (lock) {
			Set<Machine> due = EnumSet.noneOf(Machine.class);
			due.addAll(changed);
			changed.clear();
			List<RunStatus> ends = List.copyOf(runEnds);
			runEnds.clear();
			RunStatus running = latestRun.running() ? latestRun : null;
			boolean switched = activitySwitched;
			activitySwitched = false;
			for (ClientChannel channel : channels.values()) {
				channel.offerTwins(due);
				if (switched) {
					channel.offerActivity();
				}
				channel.offerRuns(ends, running);
				if (channel.currentSendMillis() > settings.sendTimeLimit().toMillis()) {
					stalled.add(channel);
				}
			}
			stalled.forEach(channel -> channels.remove(channel.id()));
		}
		for (ClientChannel channel : stalled) {
			LOG.warn("A client accepted no data for more than {} ms; disconnecting it",
					settings.sendTimeLimit().toMillis());
			closeInBackground(channel, CloseStatus.SESSION_NOT_RELIABLE);
		}
	}

	/** Every tracking interval, while a run is active. */
	private void pushTracking() {
		synchronized (lock) {
			if (latestRun.running()) {
				channels.values().forEach(ClientChannel::offerTracking);
			}
		}
	}

	/** The tracking of the active run; null without one, or before its first tracking has arrived. */
	private RunTracking currentTracking() {
		synchronized (lock) {
			return latestRun.running() && latestTracking != null && latestRun.runId() == latestTracking.runId()
					? latestTracking : null;
		}
	}

	/** Every sample interval, with or without clients. */
	private void sample() {
		// Also during a run, so that the live history is whole when it ends.
		activity.sample(registry.all());
		synchronized (lock) {
			if (latestRun.running() && latestRun.machines() != null) {
				simulatedActivity.sampleSimulated(latestRun.machines());
			}
			channels.values().forEach(ClientChannel::offerActivity);
		}
	}

	/** The activity that applies now: of the simulated twins while a run is active, else of the live ones. */
	private List<ActivityHistory.MachineActivity> currentActivity() {
		synchronized (lock) {
			return latestRun.running() ? simulatedActivity.snapshot(simulatedRunId) : activity.snapshot();
		}
	}

	private void drop(ClientChannel channel) {
		synchronized (lock) {
			channels.remove(channel.id(), channel);
		}
		closeInBackground(channel, CloseStatus.SESSION_NOT_RELIABLE);
	}

	private void closeInBackground(ClientChannel channel, CloseStatus status) {
		channel.stop();
		try {
			senders.execute(() -> channel.close(status));
		}
		catch (RejectedExecutionException ex) {
			LOG.debug("Not closing a client: the broadcaster is stopping");
		}
	}

	private void schedule(Runnable task, Duration interval) {
		scheduler.scheduleAtFixedRate(() -> {
			try {
				task.run();
			}
			catch (RuntimeException ex) {
				// A task that throws would not be run again.
				LOG.error("The live push failed", ex);
			}
		}, interval.toNanos(), interval.toNanos(), TimeUnit.NANOSECONDS);
	}

	private static ThreadFactory daemonThreads(String prefix) {
		AtomicInteger number = new AtomicInteger();
		return task -> {
			Thread thread = new Thread(task, prefix + number.incrementAndGet());
			thread.setDaemon(true);
			return thread;
		};
	}

	private final class Content implements ClientChannel.Content {

		@Override
		public String liveTwins(Set<Machine> machines) {
			// An EnumSet: process order.
			return write(new Envelope("liveTwins",
					machines.stream().map(machine -> LiveTwinView.of(registry.get(machine))).toList()));
		}

		@Override
		public String activity() {
			return write(new Envelope("activity", currentActivity()));
		}

		@Override
		public String run(RunStatus status) {
			return write(new Envelope("run", status));
		}

		@Override
		public String runEnded(long runId) {
			return write(new Envelope("runEnded", new EndedRun(runId)));
		}

		@Override
		public String tracking() {
			RunTracking tracking = currentTracking();
			return tracking == null ? null : write(new Envelope("tracking", tracking));
		}

		private String write(Envelope message) {
			try {
				return json.writeValueAsString(message);
			}
			catch (JsonProcessingException ex) {
				throw new IllegalStateException("Cannot write a " + message.type() + " message", ex);
			}
		}
	}
}
