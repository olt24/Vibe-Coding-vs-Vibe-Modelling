package com.SE.Vibe.Coding_Base.live;

import java.io.IOException;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.Executor;
import java.util.concurrent.RejectedExecutionException;
import java.util.function.Consumer;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * What one client is missing, and the sending of it. It does not keep messages,
 * only which twins, whether the activity, the run and its packages are out of date,
 * and the IDs of ended runs the client has not been told of. A message is built from
 * the latest values at the moment it is sent, and only one task at a time
 * sends for a client. So messages arrive in order, what waits for a slow client
 * stays small, values replaced meanwhile are left out, and a client that does
 * not read holds up nothing but its own sending.
 */
class ClientOutbox {

	/** Builds messages from the values of this moment. */
	interface Messages {

		String liveTwins(Set<Machine> machines);

		String activity();

		String run();

		String tracking();

		String runEnded(long runId);
	}

	/** Sends one message to the client; it may block for long. */
	@FunctionalInterface
	interface Transport {
		void send(String message) throws IOException;
	}

	private final Messages messages;
	private final Transport transport;
	private final Executor senders;
	private final Consumer<Exception> onFailure;

	private final Set<Machine> missingTwins = EnumSet.noneOf(Machine.class);
	private boolean missingActivity;
	private boolean missingRun;
	private boolean missingTracking;
	/** Unlike values, none of these replaces another; one is added only when a run ends. */
	private final List<Long> missingEnds = new ArrayList<>();
	private boolean sending;
	private boolean closed;

	ClientOutbox(Messages messages, Transport transport, Executor senders, Consumer<Exception> onFailure) {
		this.messages = messages;
		this.transport = transport;
		this.senders = senders;
		this.onFailure = onFailure;
	}

	/** Never waits for the client. */
	synchronized void twinsChanged(Set<Machine> machines) {
		missingTwins.addAll(machines);
		startSending();
	}

	/** Never waits for the client. */
	synchronized void activityChanged() {
		missingActivity = true;
		startSending();
	}

	/** Never waits for the client. */
	synchronized void trackingChanged() {
		missingTracking = true;
		startSending();
	}

	/**
	 * Never waits for the client. The run message sent next is built after the
	 * given ends, so it shows them or something newer.
	 *
	 * @param ended the IDs of the runs that have ended since the last call
	 */
	synchronized void runChanged(List<Long> ended) {
		missingRun = true;
		missingEnds.addAll(ended);
		startSending();
	}

	/** A new client misses everything but the ends it was not there for. */
	synchronized void everythingMissing() {
		missingTwins.addAll(EnumSet.allOf(Machine.class));
		missingActivity = true;
		missingRun = true;
		missingTracking = true;
		startSending();
	}

	synchronized void close() {
		closed = true;
		missingTwins.clear();
		missingActivity = false;
		missingRun = false;
		missingTracking = false;
		missingEnds.clear();
	}

	private boolean nothingMissing() {
		// An end is only ever missed together with the run.
		return missingTwins.isEmpty() && !missingActivity && !missingRun && !missingTracking;
	}

	private void startSending() {
		if (sending || closed || nothingMissing()) {
			return;
		}
		try {
			senders.execute(this::send);
			sending = true;
		} catch (RejectedExecutionException stopping) {
			closed = true;
		}
	}

	/** Sends until the client misses nothing more. */
	private void send() {
		try {
			while (true) {
				Set<Machine> twins;
				boolean activity;
				boolean run;
				boolean tracking;
				List<Long> ends;
				synchronized (this) {
					if (closed || nothingMissing()) {
						sending = false;
						return;
					}
					twins = missingTwins.isEmpty() ? Set.of() : EnumSet.copyOf(missingTwins);
					missingTwins.clear();
					activity = missingActivity;
					missingActivity = false;
					run = missingRun;
					missingRun = false;
					tracking = missingTracking;
					missingTracking = false;
					ends = List.copyOf(missingEnds);
					missingEnds.clear();
				}
				// First: a new client then knows of an active run before it has anything
				// that it could show as live.
				if (run) {
					transport.send(messages.run());
				}
				if (!twins.isEmpty()) {
					transport.send(messages.liveTwins(twins));
				}
				if (activity) {
					transport.send(messages.activity());
				}
				if (tracking) {
					transport.send(messages.tracking());
				}
				for (long runId : ends) {
					transport.send(messages.runEnded(runId));
				}
			}
		} catch (IOException | RuntimeException failure) {
			close();
			onFailure.accept(failure);
		}
	}
}
