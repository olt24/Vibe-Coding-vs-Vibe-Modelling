package com.SE.Vibe.Coding_Base.live;

import java.io.IOException;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.Executor;
import java.util.concurrent.RejectedExecutionException;

import com.SE.Vibe.Coding_Base.twin.Machine;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;

/**
 * Sends to one client. It holds no messages, only what is due, and builds each message from the current
 * values just before sending it. So nothing piles up for a slow client, which simply gets the latest
 * values. Of what is due together, the run status goes first. Only the ends of runs are events rather than values: the ID of each is kept until it is sent,
 * and a run makes just one. At most one thread sends for a client at a time, which keeps its messages in
 * order, and a blocked client holds up only that thread.
 */
final class ClientOutbox {

	/** Builds the JSON messages from the current data. */
	interface Messages {

		String liveTwins(Set<Machine> machines) throws IOException;

		String activity() throws IOException;

		RunMessage run() throws IOException;

		RunMessage tracking() throws IOException;

		String runEnded(long runId) throws IOException;
	}

	/** A message about the run, and whether what it says is of an active run. */
	record RunMessage(String text, boolean running) {
	}

	private static final Logger log = LoggerFactory.getLogger(ClientOutbox.class);

	private final WebSocketSession session;
	private final Messages messages;
	private final Executor senders;

	// Guarded by this. A new client is due everything.
	private final EnumSet<Machine> dueTwins = EnumSet.allOf(Machine.class);
	private boolean activityDue = true;
	/** The status is to be sent whatever it says: to a new client, and when a run is over. */
	private boolean runStatusDue = true;
	/** An active run has moved on. */
	private boolean runProgressDue;
	// The same two for the package tracking.
	private boolean trackingStatusDue = true;
	private boolean trackingProgressDue;
	private final List<Long> endedRuns = new ArrayList<>();
	private boolean sending;
	private boolean closed;

	ClientOutbox(WebSocketSession session, Messages messages, Executor senders) {
		this.session = session;
		this.messages = messages;
		this.senders = senders;
	}

	/** Starts sending what is due. Never blocks, like the other methods that report news. */
	synchronized void wake() {
		if (!sending && !closed && anythingDue()) {
			sending = true;
			try {
				senders.execute(this::drain);
			}
			catch (RejectedExecutionException e) {
				sending = false; // shutting down
			}
		}
	}

	synchronized void twinsChanged(Set<Machine> machines) {
		dueTwins.addAll(machines);
		wake();
	}

	synchronized void activityRecorded() {
		activityDue = true;
		wake();
	}

	/**
	 * The status of the active run is worth sending again. Should the run be over by the time of sending,
	 * nothing is sent: that is for {@link #runOver} to report, so that a client hears of it once.
	 */
	synchronized void runProgressed() {
		runProgressDue = true;
		wake();
	}

	/** The package tracking of the active run is worth sending again; nothing is sent if the run is over. */
	synchronized void trackingProgressed() {
		trackingProgressDue = true;
		wake();
	}

	/**
	 * A run is over and, unless the ID is null, its results are stored. Reported once the run has stopped
	 * being the active one, so that the status sent before the ID no longer shows it.
	 */
	synchronized void runOver(Long storedRunId) {
		if (storedRunId != null) {
			endedRuns.add(storedRunId);
		}
		runStatusDue = true;
		wake();
	}

	/** Stops sending, for a client that is gone. */
	synchronized void discard() {
		closed = true;
	}

	private void drain() {
		while (true) {
			Set<Machine> twins;
			boolean activity;
			boolean runStatus;
			boolean runProgress;
			boolean trackingStatus;
			boolean trackingProgress;
			List<Long> ended;
			synchronized (this) {
				if (closed || !anythingDue()) {
					sending = false;
					return;
				}
				twins = EnumSet.copyOf(dueTwins);
				dueTwins.clear();
				activity = activityDue;
				activityDue = false;
				runStatus = runStatusDue;
				runStatusDue = false;
				runProgress = runProgressDue;
				runProgressDue = false;
				trackingStatus = trackingStatusDue;
				trackingStatusDue = false;
				trackingProgress = trackingProgressDue;
				trackingProgressDue = false;
				// Taken together with the flag: the status goes first.
				ended = List.copyOf(endedRuns);
				endedRuns.clear();
			}
			try {
				// The run first: it tells a client whether what follows is what a view should show.
				if (runStatus || runProgress) {
					sendAboutRun(messages.run(), runStatus);
				}
				if (!twins.isEmpty()) {
					session.sendMessage(new TextMessage(messages.liveTwins(twins)));
				}
				if (activity) {
					session.sendMessage(new TextMessage(messages.activity()));
				}
				if (trackingStatus || trackingProgress) {
					sendAboutRun(messages.tracking(), trackingStatus);
				}
				for (long runId : ended) {
					session.sendMessage(new TextMessage(messages.runEnded(runId)));
				}
			}
			catch (IOException | RuntimeException e) {
				fail(e);
				return;
			}
		}
	}

	/** A message that is only due because the run moved on is dropped if there is no active run any more. */
	private void sendAboutRun(RunMessage message, boolean whateverItSays) throws IOException {
		if (whateverItSays || message.running()) {
			session.sendMessage(new TextMessage(message.text()));
		}
	}

	private synchronized boolean anythingDue() {
		return !dueTwins.isEmpty() || activityDue || runStatusDue || runProgressDue || trackingStatusDue
				|| trackingProgressDue || !endedRuns.isEmpty();
	}

	private void fail(Exception cause) {
		log.warn("Disconnecting a client that cannot be sent to: {}", cause.toString());
		discard();
		try {
			session.close(CloseStatus.SESSION_NOT_RELIABLE);
		}
		catch (IOException | RuntimeException e) {
			log.debug("Closing the failed session failed too: {}", e.toString());
		}
	}
}
