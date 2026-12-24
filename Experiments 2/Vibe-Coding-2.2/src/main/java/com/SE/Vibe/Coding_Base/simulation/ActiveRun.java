package com.SE.Vibe.Coding_Base.simulation;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CountDownLatch;

/** A run that is being executed: its configuration, batch, slots and stop latch. Persisted under its own lock. */
final class ActiveRun {

	/** One slot of the run; its processor exists once the slot has started. */
	static final class SlotRunner {
		final SlotDefinition definition;
		final long machineId;
		volatile SlotProcessor processor;
		volatile long startNanos;
		volatile long endNanos;
		volatile SlotResult finalResult;
		/** The slot's action log (MOD-7). */
		final LogBuffer log = new LogBuffer();
		/** Log versions last persisted and last pushed, and when it was pushed (nanos). */
		volatile long persistedLogVersion = -1;
		volatile long pushedLogVersion = -1;
		volatile long lastLogPushNanos;

		SlotRunner(SlotDefinition definition, long machineId) {
			this.definition = definition;
			this.machineId = machineId;
		}

		boolean started() {
			return processor != null;
		}
	}

	final long id;
	final SimConfig config;
	final boolean full;
	final long startNanos;
	final List<Workpiece> batch;
	final List<SlotRunner> slots = new ArrayList<>();
	/** Counted down to stop the run; released at shutdown too. */
	final CountDownLatch stop = new CountDownLatch(1);
	volatile Throwable error;
	/** Set by a stop request; slots that have not started never start (SIM-6). */
	volatile boolean stopRequested;
	boolean ended;
	Thread thread;

	ActiveRun(long id, SimConfig config, boolean full, long startNanos, List<Workpiece> batch) {
		this.id = id;
		this.config = config;
		this.full = full;
		this.startNanos = startNanos;
		this.batch = batch;
	}
}
