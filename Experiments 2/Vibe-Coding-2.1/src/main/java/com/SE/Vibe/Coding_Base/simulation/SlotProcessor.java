package com.SE.Vibe.Coding_Base.simulation;

import java.time.Clock;
import java.util.List;
import java.util.Locale;
import java.util.Random;

/**
 * Works through a batch on one slot, one workpiece at a time (SRS MOD-4 to MOD-6). A transition's random
 * draws are made when it starts, because they decide how long it takes; its outcome takes effect when its
 * time has passed. It writes the slot's action log up to the slot's end (SIM-7). Not thread-safe; one processor serves one run of one slot.
 */
public final class SlotProcessor {

	/** Messages of recoverable errors (SRS Table 4.2). */
	static final List<String> RECOVERABLE = List.of("Recalibration needed", "Overheated");

	/** Messages of non-recoverable errors (SRS Table 4.2). */
	static final List<String> NON_RECOVERABLE = List.of("Component broke down, maintenance required",
			"Not enough power");

	private final SimMachine machine;
	private final List<Workpiece> batch;
	private final SimulationParameters parameters;
	private final Pacer pacer;
	private final Random random;
	private final ActionLog log;

	private int processed;
	private int errors;
	private long downtimeMs;
	private long plantMs;
	private long transitions;

	public SlotProcessor(SimMachine machine, List<Workpiece> batch, SimulationParameters parameters, Pacer pacer) {
		this(machine, batch, parameters, pacer, new ActionLog(Clock.systemDefaultZone(), false));
	}

	SlotProcessor(SimMachine machine, List<Workpiece> batch, SimulationParameters parameters, Pacer pacer,
			ActionLog log) {
		this(machine, batch, parameters, pacer, new Random(seed(parameters.randomSeed(), machine.type())), log);
	}

	SlotProcessor(SimMachine machine, List<Workpiece> batch, SimulationParameters parameters, Pacer pacer,
			Random random) {
		this(machine, batch, parameters, pacer, random, new ActionLog(Clock.systemDefaultZone(), false));
	}

	SlotProcessor(SimMachine machine, List<Workpiece> batch, SimulationParameters parameters, Pacer pacer,
			Random random, ActionLog log) {
		this.machine = machine;
		// Not copied: a batch is read-only and may be very large.
		this.batch = batch;
		this.parameters = parameters;
		this.pacer = pacer;
		this.random = random;
		this.log = log;
	}

	/** Every slot draws its own sequence, so the timing of parallel slots cannot change results (SIM-11). */
	static long seed(int randomSeed, SlotType slot) {
		return randomSeed ^ (0x9E3779B97F4A7C15L * (slot.lineIndex() + 1));
	}

	/** The results reached so far. */
	public SlotResult result() {
		return SlotResult.of(processed, errors, downtimeMs, plantMs, transitions);
	}

	/** Processes the whole batch, unless a permanent failure or a stop ends the slot before. */
	public SlotOutcome run() throws InterruptedException {
		machine.setRunning(true);
		try {
			for (Workpiece workpiece : batch) {
				if (log.verbose()) {
					log.add("Workpiece " + workpiece.number() + " (" + colour(workpiece) + ") started");
				}
				SlotOutcome end = process(workpiece);
				if (end != null) {
					if (machine.currentState() != SlotState.ERROR) {
						enter(SlotState.ERROR);
					}
					log.add("Slot ended: " + processed + "/" + batch.size() + " workpieces");
					return end;
				}
				processed++;
			}
			log.add("Slot finished: " + processed + "/" + batch.size() + " workpieces");
			return SlotOutcome.finished();
		} finally {
			machine.setRunning(false);
		}
	}

	/** Returns null when the workpiece is done, otherwise why the slot ends. */
	private SlotOutcome process(Workpiece workpiece) throws InterruptedException {
		List<Transition> process = machine.process();
		int workpieceErrors = 0;
		int step = 0;
		while (step < process.size()) {
			if (pacer.stopRequested()) {
				return SlotOutcome.stopped();
			}
			Transition transition = process.get(step);
			Fault fault = roll();
			// Extra time is added only to a transition that succeeds.
			long durationMs = transition.durationMs() + (fault == null ? machine.extraTimeMs(step, workpiece) : 0);
			if (!pacer.waitUntil(modelTimeMs() + durationMs)) {
				return SlotOutcome.stopped();
			}
			plantMs += durationMs;
			transitions++;
			if (fault == null) {
				String extraTime = machine.succeeded(step, workpiece);
				if (extraTime != null) {
					log.add(extraTime);
				}
				enter(transition.state());
				transition.effect().run();
				step++;
			} else if (!fault.recoverable()) {
				return failed(fault);
			} else {
				log.add("Error on workpiece " + workpiece.number() + ": " + fault.message());
				enter(SlotState.ERROR);
				errors++;
				workpieceErrors++;
				if (!pacer.waitUntil(modelTimeMs() + parameters.errorRecoveryTimeMs())) {
					return SlotOutcome.stopped();
				}
				downtimeMs += parameters.errorRecoveryTimeMs();
				if (workpieceErrors > parameters.maxRetriesPerPackage()) {
					return failed(fault);
				}
				log.add("Retry " + workpieceErrors + " of " + parameters.maxRetriesPerPackage() + " for workpiece "
						+ workpiece.number());
				step = 0;
			}
		}
		return null;
	}

	private SlotOutcome failed(Fault fault) {
		log.add("Fatal error: " + fault.message());
		return SlotOutcome.failed(machine.type(), fault.message());
	}

	private void enter(SlotState state) {
		machine.enter(state);
		if (log.verbose()) {
			log.add("State " + state);
		}
	}

	static String colour(Workpiece workpiece) {
		return workpiece.colour().name().toLowerCase(Locale.ROOT);
	}

	private long modelTimeMs() {
		return plantMs + downtimeMs;
	}

	/** One draw per transition; only an error draws its kind and then its message. Null means no error. */
	private Fault roll() {
		if (random.nextInt(100) >= parameters.errorChancePercent()) {
			return null;
		}
		boolean recoverable = random.nextInt(100) >= parameters.nonRecoverableErrorChancePercent();
		List<String> messages = recoverable ? RECOVERABLE : NON_RECOVERABLE;
		return new Fault(recoverable, messages.get(random.nextInt(messages.size())));
	}

	private record Fault(boolean recoverable, String message) {
	}
}
