package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.Batch;
import com.SE.Vibe.Coding_Base.simulation.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.SlotKey;
import com.SE.Vibe.Coding_Base.simulation.SlotOutcome;
import com.SE.Vibe.Coding_Base.simulation.SlotProcessor;
import com.SE.Vibe.Coding_Base.simulation.SlotResult;
import com.SE.Vibe.Coding_Base.simulation.Workpiece;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * One active run. A coordinator (virtual thread) works the slots: a full run one after another (MOD-2),
 * a partial run each on its own virtual thread (MOD-3). The state is held here and written through to
 * the database: by {@link #persistProgress()} every tick and synchronously when a slot or the run ends.
 * A stop releases the stop latch, which ends every waiting slot at once (MOD-7).
 */
public final class RunExecution {

	private static final Logger LOG = LoggerFactory.getLogger(RunExecution.class);
	/** New log lines of a slot are pushed at most this often (and once more at the slot's end). */
	static final long LOG_PUSH_INTERVAL_MS = 1000;

	/** One slot of the run. */
	static final class Slot {
		final SlotKey key;
		final long simMachineId;
		final SlotLog log = new SlotLog();
		volatile SlotProcessor processor;
		volatile boolean started;
		volatile boolean finished;
		volatile long startNanos;
		volatile SlotResult result;
		volatile long realMs;
		volatile int duration;
		/** This slot carries the stop line (I-13); set under the run's lock. */
		boolean logStop;
		long persistedLogTotal = -1;
		long pushedLogTotal;
		long lastLogPushNanos;

		Slot(SlotKey key, long simMachineId) {
			this.key = key;
			this.simMachineId = simMachineId;
		}
	}

	private final long simulationId;
	private final RunConfig config;
	private final RunParameters params;
	private final List<Slot> slots = new ArrayList<>();
	private final SimulationRepository repository;
	private final SimulationEvents events;
	private final CountDownLatch stopLatch = new CountDownLatch(1);
	private final CountDownLatch endLatch = new CountDownLatch(1);
	private final long startNanos = System.nanoTime();
	/** All database writes of the run go through this lock, so the final write always wins over a late tick. */
	private final Object lock = new Object();
	private volatile boolean ended;
	private volatile boolean stopRequested;

	public RunExecution(long simulationId, RunConfig config, List<Long> simMachineIds, SimulationRepository repository,
			SimulationEvents events) {
		this.simulationId = simulationId;
		this.config = config;
		this.params = config.toParameters();
		this.repository = repository;
		this.events = events;
		for (int i = 0; i < config.slots().size(); i++) {
			slots.add(new Slot(config.slots().get(i), simMachineIds.get(i)));
		}
	}

	public long simulationId() {
		return simulationId;
	}

	public boolean isEnded() {
		return ended;
	}

	/** Waits until the run has ended; true if it ended within the time. */
	public boolean awaitEnd(long timeoutMs) throws InterruptedException {
		return endLatch.await(timeoutMs, TimeUnit.MILLISECONDS);
	}

	/**
	 * Stops the run (MOD-7): the stop is logged once on the running slot latest in line order (the last
	 * started slot if none is running), then the stop latch is released so that every waiting slot ends at once.
	 */
	public void stop() {
		synchronized (lock) {
			if (ended || stopRequested) {
				return;
			}
			stopRequested = true;
			Slot target = null;
			for (Slot s : slots) {
				if (s.started && !s.finished) {
					target = s;
				}
			}
			if (target == null) {
				for (Slot s : slots) {
					if (s.started) {
						target = s;
					}
				}
			}
			if (target != null) {
				if (target.finished) {
					target.log.add("Stopped by user");
					writeSlotLog(target);
				} else {
					target.logStop = true; // written by the slot's thread after its slot-ended line
				}
			}
		}
		stopLatch.countDown();
	}

	/** Releases the stop latch without logging (kept for tests of the pacer). */
	void requestStop() {
		stop();
	}

	/** Starts the run at once on its own virtual thread; {@code onEnd} runs when it has ended. */
	public void start(Runnable onEnd) {
		Thread.ofVirtual().name("sim-run-" + simulationId).start(() -> {
			try {
				execute();
			} catch (Throwable t) {
				LOG.error("Run {} failed unexpectedly", simulationId, t);
				finish("Internal error: " + t);
			} finally {
				onEnd.run();
			}
		});
	}

	private void execute() throws InterruptedException {
		List<Workpiece> batch = Batch.create(params);
		if (config.fullRun()) {
			for (Slot slot : slots) {
				if (stopRequested || !runSlot(slot, batch)) {
					break; // a permanent failure or a stop ends the run at once
				}
			}
		} else {
			List<Thread> threads = new ArrayList<>();
			for (Slot slot : slots) {
				threads.add(Thread.ofVirtual().name("sim-run-" + simulationId + "-" + slot.key.key())
						.start(() -> runSlot(slot, batch)));
			}
			for (Thread t : threads) {
				t.join();
			}
		}
		finish(null);
	}

	/** @return true if the slot finished all workpieces */
	private boolean runSlot(Slot slot, List<Workpiece> batch) {
		long start = System.nanoTime();
		SlotProcessor processor = new SlotProcessor(slot.key, params, batch,
				new RealTimePacer(start, params.speedModifier(), stopLatch),
				new LoggingSlotListener(slot.log, params.verboseLog()));
		slot.processor = processor;
		slot.startNanos = start;
		slot.started = true;
		synchronized (lock) {
			writeSlot(slot, processor.snapshot(), true, 0, 0);
			writeRunSummary();
		}
		SlotResult result;
		try {
			result = processor.run();
		} catch (RuntimeException e) {
			LOG.error("Slot {} of run {} failed unexpectedly", slot.key.key(), simulationId, e);
			throw e;
		}
		long realMs = (System.nanoTime() - start) / 1_000_000;
		int duration = result.outcome() == SlotOutcome.STOPPED ? 0 : (int) Math.max(1, realMs / 1000);
		synchronized (lock) {
			slot.result = result;
			slot.realMs = realMs;
			slot.duration = duration;
			slot.finished = true;
			if (slot.logStop) {
				slot.log.add("Stopped by user"); // after the slot-ended line of the processor
			}
			writeSlot(slot, result, false, realMs, duration);
			writeRunSummary();
		}
		events.runChanged(simulationId);
		slot.pushedLogTotal = slot.log.total();
		events.logChanged(simulationId, slot.simMachineId, slot.key.key(), slot.log::window);
		return result.outcome() == SlotOutcome.FINISHED;
	}

	/** Called every tick: writes the progress of the running slots and the run, then pushes it. */
	public void persistProgress() {
		List<Slot> logsToPush = new ArrayList<>();
		synchronized (lock) {
			if (ended) {
				return;
			}
			for (Slot slot : slots) {
				if (slot.started && !slot.finished && slot.processor != null) {
					long realMs = (System.nanoTime() - slot.startNanos) / 1_000_000;
					writeSlot(slot, slot.processor.snapshot(), true, realMs, 0);
					long now = System.nanoTime();
					if (slot.log.total() != slot.pushedLogTotal
							&& (now - slot.lastLogPushNanos) / 1_000_000 >= LOG_PUSH_INTERVAL_MS) {
						slot.lastLogPushNanos = now;
						slot.pushedLogTotal = slot.log.total();
						logsToPush.add(slot);
					}
				}
			}
			writeRunSummary();
		}
		events.runChanged(simulationId);
		for (Slot slot : logsToPush) {
			events.logChanged(simulationId, slot.simMachineId, slot.key.key(), slot.log::window);
		}
	}

	private void writeSlot(Slot slot, SlotResult r, boolean running, long realMs, int duration) {
		repository.updateSlot(slot.simMachineId, r.currentState(), running, r.internalState(), slot.key);
		repository.upsertResult(slot.simMachineId, slot.key.machineName(), r, realMs, duration);
		writeSlotLog(slot);
	}

	/** Writes the log window if it changed since it was last stored. */
	private void writeSlotLog(Slot slot) {
		long total = slot.log.total();
		if (total != slot.persistedLogTotal) {
			slot.persistedLogTotal = total;
			repository.updateActionLog(slot.simMachineId, slot.log.window());
		}
	}

	/** Under the lock: the run's duration and totals while it is still running. */
	private void writeRunSummary() {
		Totals t = totals(false);
		repository.updateRun(simulationId, "RUNNING", "", t.durationSec, t.total, t.avg, t.countMachines);
	}

	private record Totals(int durationSec, long total, long avg, int countMachines) {
	}

	private Totals totals(boolean ending) {
		long total = 0;
		int started = 0;
		for (Slot slot : slots) {
			if (!slot.started) {
				continue;
			}
			started++;
			SlotResult r = slot.finished ? slot.result : slot.processor.snapshot();
			total += r.consumptionWh();
		}
		int count = ending ? started : slots.size();
		long seconds = (System.nanoTime() - startNanos) / 1_000_000_000L;
		int duration = (int) (ending ? Math.max(1, seconds) : seconds);
		return new Totals(duration, total, count == 0 ? 0 : Math.floorDiv(total, count), count);
	}

	/** Ends the run: state, failure reason, totals; written synchronously. */
	private void finish(String internalError) {
		synchronized (lock) {
			if (ended) {
				return;
			}
			boolean allFinished = internalError == null && slots.stream().allMatch(
					s -> s.finished && s.result.outcome() == SlotOutcome.FINISHED);
			String reason = internalError != null ? internalError : stopRequested && !allFinished ? "Stopped by user" : failureReason();
			Totals t = totals(true);
			if (!allFinished && reason.isEmpty()) {
				reason = "The run did not finish";
			}
			repository.updateRun(simulationId, allFinished ? "FINISHED" : "FAILED", allFinished ? "" : reason, t.durationSec,
					t.total, t.avg, t.countMachines);
			ended = true;
		}
		endLatch.countDown();
		events.runChanged(simulationId);
	}

	private String failureReason() {
		List<SlotResult> results = new ArrayList<>();
		for (Slot s : slots) {
			if (s.finished) {
				results.add(s.result);
			}
		}
		return pickFailureReason(results);
	}

	/**
	 * "Stopped by user" if a slot was stopped; otherwise the reason of the failed slot with the smallest
	 * model time at failure (plant duration plus downtime), the earlier slot in line order on a tie (I-12).
	 */
	static String pickFailureReason(List<SlotResult> results) {
		if (results.stream().anyMatch(r -> r.outcome() == SlotOutcome.STOPPED)) {
			return "Stopped by user";
		}
		return results.stream().filter(r -> r.outcome() == SlotOutcome.FAILED)
				.min(Comparator.comparingLong((SlotResult r) -> r.simulatedDurationMs() + r.downtimeMs())
						.thenComparingInt(r -> r.slot().lineIndex()))
				.map(SlotResult::failureReason).orElse("");
	}
}
