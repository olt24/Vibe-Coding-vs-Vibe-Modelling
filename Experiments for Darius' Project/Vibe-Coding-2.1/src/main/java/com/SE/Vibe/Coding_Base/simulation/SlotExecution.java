package com.SE.Vibe.Coding_Base.simulation;

import java.time.Clock;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * One slot of an active run. Its own thread processes the batch and publishes immutable snapshots; other
 * threads read only those, never the machine or the processor.
 */
final class SlotExecution {

	private static final Logger LOG = LoggerFactory.getLogger(SlotExecution.class);

	private final SimMachineData stored;
	private final SimMachine machine;
	private final List<Workpiece> batch;
	private final SimulationParameters parameters;
	private final int speed;
	private final CountDownLatch stop;
	private final ActionLog log;
	/** How many lines of the log had been added when its window was last sent; guarded by the run. */
	private long sentLines;

	/** Null until the slot has started. */
	private volatile Snapshot snapshot;
	private SlotProcessor processor;
	private long startNanos;

	SlotExecution(SimMachineData stored, SlotType type, List<Workpiece> batch, SimulationParameters parameters,
			int speed, CountDownLatch stop, Clock clock) {
		this.stored = stored;
		this.machine = type.newMachine();
		this.batch = batch;
		this.parameters = parameters;
		this.speed = speed;
		this.stop = stop;
		this.log = new ActionLog(clock, stored.config().verboseLog());
	}

	/** Processes the batch on the calling thread and returns how the slot ended. */
	SlotOutcome run() {
		startNanos = System.nanoTime();
		RealPacer pacer = new RealPacer(startNanos, speed, stop, () -> publish(null));
		processor = new SlotProcessor(machine, batch, parameters, pacer, log);
		publish(null);
		SlotOutcome outcome;
		try {
			outcome = processor.run();
			if (outcome.kind() != SlotOutcome.Kind.STOPPED) {
				pacer.finish(modelTimeMs());
			}
		} catch (InterruptedException interrupted) {
			Thread.currentThread().interrupt();
			outcome = SlotOutcome.stopped();
		} catch (RuntimeException | Error failure) {
			LOG.error("The slot {} failed unexpectedly", machine.type().key(), failure);
			log.add("Fatal error: Internal error");
			// A permanent failure like any other: the slot ends in ERROR (SRS MOD-6).
			machine.enter(SlotState.ERROR);
			if (log.verbose()) {
				log.add("State " + SlotState.ERROR);
			}
			log.add("Slot ended: " + processor.result().processedPackagesCount() + "/" + batch.size() + " workpieces");
			outcome = SlotOutcome.failed(machine.type(), "Internal error");
		}
		publish(outcome);
		return outcome;
	}

	/** Adds the line about the stop of the run (SRS MOD-7). */
	void logStop() {
		log.add("Stopped by user");
	}

	/** The log window if it has lines that were not sent yet, otherwise null. */
	List<String> unsentLog() {
		long count = log.count();
		if (count == sentLines) {
			return null;
		}
		sentLines = count;
		return log.lines();
	}

	boolean started() {
		return snapshot != null;
	}

	/** Plant time and downtime reached; read after the slot has ended. */
	long modelTimeMs() {
		SlotResult result = processor.result();
		return result.simulatedDurationMs() + result.downtimeMs();
	}

	SlotType type() {
		return machine.type();
	}

	/** The slot as it is to be stored now. */
	SimMachineData data() {
		Snapshot current = snapshot;
		if (current == null) {
			return stored;
		}
		boolean ended = current.outcome() != null;
		long realMillis = ended ? current.realMillis()
				: TimeUnit.NANOSECONDS.toMillis(System.nanoTime() - current.startNanos());
		// Whole seconds, at least 1, once the slot finished or failed; a stopped slot keeps 0 (SRS Table 4.3).
		long duration = ended && current.outcome().kind() != SlotOutcome.Kind.STOPPED
				? Math.max(1, realMillis / 1_000)
				: 0;
		SlotResult result = current.result();
		return new SimMachineData(stored.id(), stored.name(), stored.slotKey(), current.state().name(),
				current.running(), stored.config(), current.attributes(),
				new SimMachineResult(null, stored.name(), result.processedPackagesCount(), result.errorCount(),
						result.downtimeMs(), result.simulatedDurationMs(), realMillis, duration, result.consumption(),
						result.throughput()),
				log.lines());
	}

	private void publish(SlotOutcome outcome) {
		snapshot = new Snapshot(machine.currentState(), machine.running(), machine.internalAttributes(),
				processor.result(), startNanos, TimeUnit.NANOSECONDS.toMillis(System.nanoTime() - startNanos), outcome);
	}

	private record Snapshot(SlotState state, boolean running, Map<String, Object> attributes, SlotResult result,
			long startNanos, long realMillis, SlotOutcome outcome) {
	}
}
