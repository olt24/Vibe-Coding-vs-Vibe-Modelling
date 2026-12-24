package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;
import java.util.Random;

/**
 * Works through the batch of one slot, one workpiece at a time (MOD-4, MOD-5, MOD-6). No threads of its own: a run
 * service calls {@link #run()} on a thread and may read {@link #snapshot()} from another. All waiting goes through the
 * {@link Pacer}; all randomness comes from the slot's own generator, so timing cannot change results (SIM-11).
 */
public final class SlotProcessor {

	private static final List<String> RECOVERABLE = List.of("Recalibration needed", "Overheated");
	private static final List<String> NON_RECOVERABLE = List.of("Component broke down, maintenance required",
			"Not enough power");

	private final SlotDefinition definition;
	private final SimConfig config;
	private final List<Workpiece> batch;
	private final Pacer pacer;
	private final ActionLog log;
	private final Random random;
	private final SlotAttributes attributes = new SlotAttributes();
	private final Object lock = new Object();

	// progress, guarded by lock
	private String currentState = "INIT";
	private SlotOutcome outcome = SlotOutcome.NOT_STARTED;
	private boolean running;
	private String failureReason = "";
	private int processed;
	private int errorCount;
	private long downtimeMs;
	private long plantMs;
	private int executed;

	/** The sorting line's current tool colour; null at the start of the slot. */
	private Colour toolColour;

	public SlotProcessor(SlotDefinition definition, SimConfig slotConfig, List<Workpiece> batchCopy, long runSeed,
			Pacer pacer, ActionLog log) {
		this.definition = definition;
		this.config = slotConfig;
		this.batch = batchCopy;
		this.pacer = pacer;
		this.log = log;
		this.random = new Random(slotSeed(runSeed, definition.lineIndex()));
	}

	/** The seed of one slot's generator: the run seed mixed with the slot's line index (0 to 5). */
	public static long slotSeed(long runSeed, int lineIndex) {
		return runSeed ^ (0x9E3779B97F4A7C15L * (lineIndex + 1));
	}

	/** Runs the slot to its end and returns the final results. */
	public SlotResult run() {
		synchronized (lock) {
			running = true;
			outcome = SlotOutcome.RUNNING;
		}
		SlotOutcome end = process();
		synchronized (lock) {
			running = false;
			outcome = end;
			if (end != SlotOutcome.COMPLETED) {
				currentState = "ERROR";
			}
		}
		String counts = processedNow() + "/" + batch.size() + " workpieces";
		log.add((end == SlotOutcome.COMPLETED ? "Slot finished: " : "Slot ended: ") + counts);
		return snapshot();
	}

	/** The values reached so far; consistent, and safe to call from any thread. */
	public SlotResult snapshot() {
		synchronized (lock) {
			long consumption = Math.round(SimConstants.ENERGY_PER_TRANSITION_WH * (double) executed
					+ SimConstants.IDLE_DRAW_WH_PER_S * downtimeMs / 1000.0);
			double throughput = processed == 0 ? 0.0 : processed * 3_600_000.0 / (plantMs + downtimeMs);
			return new SlotResult(definition.key(), definition.machineName(), currentState, running, outcome,
					failureReason, processed, batch.size(), errorCount, downtimeMs, plantMs, executed, consumption,
					throughput);
		}
	}

	/** A copy of the internal attributes reached so far. */
	public SlotAttributes attributes() {
		synchronized (lock) {
			return attributes.copy();
		}
	}

	private int processedNow() {
		synchronized (lock) {
			return processed;
		}
	}

	private SlotOutcome process() {
		for (Workpiece wp : batch) {
			if (config.verboseLog()) {
				log.add("Workpiece " + wp.number() + " (" + wp.colour().label() + ") started");
			}
			int workpieceErrors = 0;
			boolean surchargeLogged = false;
			boolean done = false;
			while (!done) {
				boolean restart = false;
				List<Transition> transitions = definition.transitions();
				for (int i = 0; i < transitions.size() && !restart; i++) {
					Transition t = transitions.get(i);
					if (pacer.stopped()) {
						return SlotOutcome.STOPPED;
					}
					// The error is rolled first to know the transition's length: extra time only counts on success (I-1).
					boolean error = random.nextInt(100) < config.errorChancePercent();
					long extra = 0;
					if (!error) {
						extra = extraTime(wp, i);
						if (extra > 0 && !isToolSwap(i)) {
							if (!surchargeLogged) {
								surchargeLogged = true;
								log.add("Colour surcharge for " + wp.colour().label() + " workpiece " + wp.number()
										+ " (+" + extra + " ms per transition)");
							}
						}
						if (isToolSwap(i) && extra > 0) {
							toolColour = wp.colour();
							log.add("Tool swap to " + wp.colour().label() + " for workpiece " + wp.number() + " (+"
									+ SimConstants.TOOL_SWAP_MS + " ms)");
						}
					}
					synchronized (lock) {
						executed++;
						plantMs += t.durationMs() + extra;
						if (!error) {
							currentState = t.state();
							t.effect().accept(attributes);
						}
					}
					if (!error && config.verboseLog()) {
						log.add("State " + t.state());
					}
					if (!pacer.advanceTo(modelTime())) {
						return SlotOutcome.STOPPED;
					}
					if (error) {
						boolean nonRecoverable = random.nextInt(100) < config.nonRecoverableErrorChancePercent();
						String message = (nonRecoverable ? NON_RECOVERABLE : RECOVERABLE).get(random.nextInt(2));
						if (nonRecoverable) {
							return fail(message);
						}
						workpieceErrors++;
						synchronized (lock) {
							errorCount++;
							currentState = "ERROR";
						}
						log.add("Error on workpiece " + wp.number() + ": " + message);
						synchronized (lock) {
							downtimeMs += config.errorRecoveryTimeSec() * 1000L;
						}
						if (!pacer.advanceTo(modelTime())) {
							return SlotOutcome.STOPPED;
						}
						if (workpieceErrors > config.maxRetriesPerPackage()) {
							return fail(message);
						}
						log.add("Retry " + workpieceErrors + " of " + config.maxRetriesPerPackage() + " for workpiece "
								+ wp.number());
						restart = true;
					}
				}
				done = !restart;
			}
			synchronized (lock) {
				processed++;
			}
		}
		return SlotOutcome.COMPLETED;
	}

	/** Permanent failure (MOD-6). */
	private SlotOutcome fail(String message) {
		log.add("Fatal error: " + message);
		synchronized (lock) {
			failureReason = definition.machineName() + ": " + message;
		}
		return SlotOutcome.FAILED;
	}

	private long modelTime() {
		synchronized (lock) {
			return plantMs + downtimeMs;
		}
	}

	private boolean isToolSwap(int transitionIndex) {
		return definition.key().equals(Slots.SORTING_LINE) && transitionIndex == 0;
	}

	/** Extra time of a successful transition of this workpiece (Table 4.1). */
	private long extraTime(Workpiece wp, int transitionIndex) {
		switch (definition.key()) {
			case Slots.SORTING_LINE:
				return transitionIndex == 0 && toolColour != wp.colour() ? SimConstants.TOOL_SWAP_MS : 0;
			case Slots.MULTI_PROCESSING:
				return wp.colour() == Colour.RED ? SimConstants.RED_SURCHARGE_MS : 0;
			case Slots.HIGH_BAY:
				return wp.colour() == Colour.BLUE ? SimConstants.BLUE_SURCHARGE_MS : 0;
			default:
				return 0;
		}
	}
}
