package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;
import java.util.Random;

/**
 * Runs one slot through a batch (MOD-4, MOD-5, MOD-6). No threads: all waiting goes through the
 * {@link Pacer}. Use one instance for one run of one slot.
 */
public final class SlotProcessor {

	public static final int TOOL_SWAP_MS = 500;
	public static final int ENERGY_PER_TRANSITION_WH = 2;
	static final int RED_SURCHARGE_MS = 500;
	static final int BLUE_SURCHARGE_MS = 400;
	static final String[] RECOVERABLE = { "Recalibration needed", "Overheated" };
	static final String[] NON_RECOVERABLE = { "Component broke down, maintenance required", "Not enough power" };

	private final SlotKey slot;
	private final RunParameters params;
	private final List<Workpiece> batch;
	private final Pacer pacer;
	private final SlotListener listener;

	private final InternalState internal = new InternalState();
	private final Random random;
	// volatile: snapshot() may be called from another thread while the slot runs (one writer)
	private volatile long plantMs;
	private volatile long downtimeMs;
	private volatile int executed;
	private volatile int errors;
	private volatile int processed;
	private volatile String state = "INIT";
	private Colour toolColour;

	public SlotProcessor(SlotKey slot, RunParameters params, List<Workpiece> batch, Pacer pacer, SlotListener listener) {
		this.slot = slot;
		this.params = params;
		this.batch = batch;
		this.pacer = pacer;
		this.listener = listener == null ? SlotListener.NONE : listener;
		// SIM-11: every slot draws from its own generator derived from the seed
		this.random = new Random(params.randomSeed() ^ (0x9E3779B97F4A7C15L * (slot.lineIndex() + 1)));
	}

	public SlotResult run() {
		List<Transition> transitions = Processes.of(slot);
		for (Workpiece wp : batch) {
			listener.workpieceStarted(wp);
			int recoverableErrors = 0;
			boolean surchargeReported = false;
			boolean done = false;
			while (!done) {
				boolean first = true;
				boolean restart = false;
				for (Transition t : transitions) {
					if (!pacer.awaitModelTime(plantMs + downtimeMs)) {
						return end(SlotOutcome.STOPPED, null);
					}
					executed++;
					boolean error = random.nextInt(100) < params.errorChancePercent();
					if (error) {
						plantMs += t.durationMs(); // the transition ran, but no extra time and no effect
						boolean nonRecoverable = random.nextInt(100) < params.nonRecoverableErrorChancePercent();
						int pick = random.nextInt(2);
						String message = nonRecoverable ? NON_RECOVERABLE[pick] : RECOVERABLE[pick];
						listener.errorOccurred(wp, message, !nonRecoverable);
						if (nonRecoverable) {
							return fail(message);
						}
						errors++;
						downtimeMs += params.errorRecoveryTimeMs();
						recoverableErrors++;
						state = "ERROR";
						if (recoverableErrors > params.maxRetriesPerPackage()) {
							return fail(message);
						}
						listener.retry(wp, recoverableErrors, params.maxRetriesPerPackage());
						restart = true;
						break;
					}
					int extra = 0;
					if (slot == SlotKey.SORTING_LINE && first && wp.colour() != toolColour) {
						extra += TOOL_SWAP_MS;
						toolColour = wp.colour();
						listener.toolSwap(wp.colour(), wp, TOOL_SWAP_MS);
					} else if (slot == SlotKey.MULTI_PROCESSING && wp.colour() == Colour.RED) {
						extra += RED_SURCHARGE_MS;
						if (!surchargeReported) {
							surchargeReported = true;
							listener.surcharge(Colour.RED, wp, RED_SURCHARGE_MS);
						}
					} else if (slot == SlotKey.HIGH_BAY && wp.colour() == Colour.BLUE) {
						extra += BLUE_SURCHARGE_MS;
						if (!surchargeReported) {
							surchargeReported = true;
							listener.surcharge(Colour.BLUE, wp, BLUE_SURCHARGE_MS);
						}
					}
					plantMs += t.durationMs() + extra;
					synchronized (internal) {
						t.applyEffect(internal);
					}
					state = t.state();
					listener.stateEntered(state);
					first = false;
				}
				done = !restart;
			}
			processed++;
		}
		return end(SlotOutcome.FINISHED, null);
	}

	private SlotResult fail(String message) {
		state = "ERROR";
		String reason = slot.machineName() + ": " + message;
		listener.fatalError(message);
		return end(SlotOutcome.FAILED, reason);
	}

	/** Reaches the final model time (a stop during that wait ends the slot as stopped) and builds the result. */
	private SlotResult end(SlotOutcome outcome, String reason) {
		SlotOutcome result = outcome;
		if (outcome != SlotOutcome.STOPPED && !pacer.awaitModelTime(plantMs + downtimeMs)) {
			result = SlotOutcome.STOPPED;
		}
		if (result == SlotOutcome.STOPPED) {
			state = "ERROR";
		}
		listener.slotEnded(processed, batch.size(), result);
		return buildResult(result, result == SlotOutcome.FAILED ? reason : null);
	}

	/**
	 * The results reached so far, from any thread, while the slot runs. The outcome is RUNNING.
	 * After the slot has ended it equals the final result except for the outcome.
	 */
	public SlotResult snapshot() {
		return buildResult(SlotOutcome.RUNNING, null);
	}

	private SlotResult buildResult(SlotOutcome outcome, String reason) {
		// 2 Wh per transition + 0.2 Wh per second of downtime (= 1 Wh per 5,000 ms), rounded half up
		long consumption = Math.floorDiv(ENERGY_PER_TRANSITION_WH * 5_000L * executed + downtimeMs + 2_500L, 5_000L);
		long modelMs = plantMs + downtimeMs;
		double throughput = processed == 0 || modelMs == 0 ? 0 : processed / (modelMs / 3_600_000.0);
		InternalState.Snapshot internalSnapshot;
		synchronized (internal) {
			internalSnapshot = internal.snapshot();
		}
		return new SlotResult(slot, outcome, reason, state, processed, batch.size(), errors, downtimeMs, plantMs, executed,
				consumption, throughput, internalSnapshot);
	}
}
