package com.SE.Vibe.Coding_Base.live;

import java.io.IOException;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.Executor;
import java.util.concurrent.RejectedExecutionException;
import java.util.function.Consumer;

import com.SE.Vibe.Coding_Base.simulation.run.RunStatus;
import com.SE.Vibe.Coding_Base.twin.Machine;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.ConcurrentWebSocketSessionDecorator;

/**
 * One connected client and what is due for it.
 *
 * <p>Offering only takes note and returns. At most one sender task per client runs, so messages keep
 * their order and a client that accepts nothing holds up only its own thread. What a slow client has
 * not taken yet collapses into the latest values: the sender reads the twins, the activity and the
 * tracking when it sends, and of a running run only the latest status offered is kept. The one thing that queues up is
 * the ends of runs, which must not be missed; a client that takes nothing is disconnected long before
 * they could be many.
 */
final class ClientChannel {

	/** The text of each message, made when it is about to be sent. */
	interface Content {

		String liveTwins(Set<Machine> machines);

		String activity();

		String run(RunStatus status);

		String runEnded(long runId);

		/** Null if there is no tracking to send now, as without an active run. */
		String tracking();
	}

	private static final Logger LOG = LoggerFactory.getLogger(ClientChannel.class);

	private final ConcurrentWebSocketSessionDecorator session;
	private final Content content;
	private final Executor senders;
	/** Told when sending fails; the channel is of no further use then. */
	private final Consumer<ClientChannel> onFailure;

	private final Set<Machine> dueTwins = EnumSet.noneOf(Machine.class);
	private boolean activityDue;
	private boolean trackingDue;
	/** The ends of runs not yet sent, in their order. */
	private final List<RunStatus> dueEnds = new ArrayList<>();
	/** A status to send after those ends; null if none is due. */
	private RunStatus dueRun;
	private boolean sending;
	private boolean closed;

	ClientChannel(WebSocketSession session, Content content, Executor senders, int sendTimeLimitMillis,
			int bufferLimitBytes, Consumer<ClientChannel> onFailure) {
		this.session = new ConcurrentWebSocketSessionDecorator(session, sendTimeLimitMillis, bufferLimitBytes);
		this.content = content;
		this.senders = senders;
		this.onFailure = onFailure;
	}

	String id() {
		return session.getId();
	}

	/**
	 * Everything a new client needs: all twins, then the activity, then the status of the runs; null if
	 * that is about to come with the next {@link #offerRuns}.
	 */
	synchronized void offerEverything(RunStatus run) {
		dueTwins.addAll(EnumSet.allOf(Machine.class));
		activityDue = true;
		dueRun = run;
		startSender();
	}

	/**
	 * What is new about the runs: those that ended, in their order, and after them the status of the
	 * active run, or null if none is active.
	 */
	synchronized void offerRuns(List<RunStatus> ends, RunStatus running) {
		if (!ends.isEmpty()) {
			// A status still waiting is older than these ends.
			dueRun = null;
			dueEnds.addAll(ends);
		}
		if (running != null) {
			dueRun = running;
		}
		if (!ends.isEmpty() || running != null) {
			startSender();
		}
	}

	synchronized void offerTwins(Set<Machine> changed) {
		if (!changed.isEmpty()) {
			dueTwins.addAll(changed);
			startSender();
		}
	}

	synchronized void offerActivity() {
		activityDue = true;
		startSender();
	}

	synchronized void offerTracking() {
		trackingDue = true;
		startSender();
	}

	/** How long the message now being sent has been on its way; 0 if none is. */
	long currentSendMillis() {
		return session.getTimeSinceSendStarted();
	}

	/** Nothing more is sent after this. */
	synchronized void stop() {
		closed = true;
	}

	/** Closes the connection. May block for as long as the client accepts nothing. */
	void close(CloseStatus status) {
		stop();
		try {
			session.close(status);
		}
		catch (IOException | RuntimeException ex) {
			LOG.debug("Closing the connection of a client failed", ex);
		}
	}

	private void startSender() {
		if (!sending && !closed) {
			sending = true;
			try {
				senders.execute(this::send);
			}
			catch (RejectedExecutionException ex) {
				sending = false;
			}
		}
	}

	private void send() {
		try {
			while (true) {
				Set<Machine> twins;
				boolean activity;
				boolean tracking;
				List<RunStatus> ends;
				RunStatus run;
				synchronized (this) {
					if (closed || dueTwins.isEmpty() && !activityDue && !trackingDue && dueEnds.isEmpty()
							&& dueRun == null) {
						sending = false;
						return;
					}
					twins = EnumSet.noneOf(Machine.class);
					twins.addAll(dueTwins);
					dueTwins.clear();
					activity = activityDue;
					activityDue = false;
					tracking = trackingDue;
					trackingDue = false;
					ends = List.copyOf(dueEnds);
					dueEnds.clear();
					run = dueRun;
					dueRun = null;
				}
				if (!twins.isEmpty()) {
					session.sendMessage(new TextMessage(content.liveTwins(twins)));
				}
				if (activity) {
					session.sendMessage(new TextMessage(content.activity()));
				}
				for (RunStatus end : ends) {
					session.sendMessage(new TextMessage(content.run(end)));
					session.sendMessage(new TextMessage(content.runEnded(end.runId())));
				}
				if (run != null) {
					session.sendMessage(new TextMessage(content.run(run)));
				}
				// Last, so that it follows the status that tells of its run.
				if (tracking) {
					String message = content.tracking();
					if (message != null) {
						session.sendMessage(new TextMessage(message));
					}
				}
			}
		}
		catch (IOException | RuntimeException ex) {
			LOG.info("Sending to a client failed; disconnecting it ({})", ex.toString());
			stop();
			onFailure.accept(this);
		}
	}
}
