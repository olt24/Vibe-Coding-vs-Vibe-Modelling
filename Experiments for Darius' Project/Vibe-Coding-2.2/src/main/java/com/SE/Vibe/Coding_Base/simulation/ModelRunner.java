package com.SE.Vibe.Coding_Base.simulation;

import com.SE.Vibe.Coding_Base.simulation.RunResult.SlotRun;
import com.SE.Vibe.Coding_Base.simulation.RunResult.Status;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.function.Supplier;

/**
 * Single-threaded reference implementation of a run (MOD-2, MOD-3): deterministic and instant, the oracle the threaded
 * run service must agree with. Real-time results (real durations) are not part of it.
 */
public final class ModelRunner {

	private static final String STOPPED_BY_USER = "Stopped by user";

	private ModelRunner() {
	}

	public static RunResult runFull(SimConfig config) {
		return runFull(config, () -> InstantPacer.INSTANCE);
	}

	/** A full run: the six slots one after another in line order; a permanent failure ends the run at once. */
	public static RunResult runFull(SimConfig config, Supplier<Pacer> pacers) {
		List<Workpiece> batch = Batch.create(config.redPackagesCount(), config.bluePackagesCount(),
				config.packageOrder(), config.randomSeed());
		List<SlotRun> started = new ArrayList<>();
		for (SlotDefinition def : Slots.ALL) {
			SlotRun run = runSlot(def, config, batch, pacers);
			started.add(run);
			SlotOutcome outcome = run.result().outcome();
			if (outcome == SlotOutcome.FAILED) {
				return new RunResult(Status.FAILED, run.result().failureReason(), started);
			}
			if (outcome == SlotOutcome.STOPPED) {
				return new RunResult(Status.FAILED, STOPPED_BY_USER, started);
			}
		}
		return new RunResult(Status.FINISHED, "", started);
	}

	public static RunResult runPartial(SimConfig config, Collection<String> slotKeys) {
		return runPartial(config, slotKeys, () -> InstantPacer.INSTANCE);
	}

	/**
	 * A partial run: the selected slots work independently (simulated one after another in line order). If any failed,
	 * the run fails with the reason of the failure with the smallest model time, ties going to the earlier slot (I-12).
	 */
	public static RunResult runPartial(SimConfig config, Collection<String> slotKeys, Supplier<Pacer> pacers) {
		slotKeys.forEach(Slots::byKey); // rejects unknown keys
		List<Workpiece> batch = Batch.create(config.redPackagesCount(), config.bluePackagesCount(),
				config.packageOrder(), config.randomSeed());
		List<SlotRun> started = new ArrayList<>();
		boolean stopped = false;
		for (SlotDefinition def : Slots.ALL) {
			if (!slotKeys.contains(def.key())) {
				continue;
			}
			SlotRun run = runSlot(def, config, batch, pacers);
			started.add(run);
			stopped |= run.result().outcome() == SlotOutcome.STOPPED;
		}
		if (stopped) {
			return new RunResult(Status.FAILED, STOPPED_BY_USER, started);
		}
		SlotResult first = firstFailure(started.stream().map(SlotRun::result).toList());
		if (first != null) {
			return new RunResult(Status.FAILED, first.failureReason(), started);
		}
		return new RunResult(Status.FINISHED, "", started);
	}

	/**
	 * The failure that decides a partial run (I-12): among the slots that failed permanently the one with the
	 * smallest model time (plant duration plus downtime); ties go to the earlier slot in line order. Null if none failed.
	 */
	public static SlotResult firstFailure(Collection<SlotResult> results) {
		return results.stream().filter(r -> r.outcome() == SlotOutcome.FAILED)
				.min(java.util.Comparator.comparingLong(SlotResult::modelTimeMs)
						.thenComparingInt(r -> Slots.byKey(r.slotKey()).lineIndex()))
				.orElse(null);
	}

	private static SlotRun runSlot(SlotDefinition def, SimConfig config, List<Workpiece> batch, Supplier<Pacer> pacers) {
		List<String> lines = new ArrayList<>();
		SlotProcessor processor = new SlotProcessor(def, config, Batch.copy(batch), config.randomSeed(), pacers.get(),
				lines::add);
		return new SlotRun(processor.run(), List.copyOf(lines));
	}
}
