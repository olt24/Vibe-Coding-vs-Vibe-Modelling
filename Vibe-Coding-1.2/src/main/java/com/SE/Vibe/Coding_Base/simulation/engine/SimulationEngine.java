package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.MachineState.*;
import static com.SE.Vibe.Coding_Base.twin.Machine.SORTING_LINE_01;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.OptionalDouble;
import java.util.Random;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * The simulation model of SRS chapter 4 as a discrete-event simulation.
 * Simulated time is in microseconds and moves only when the caller asks for it with {@link #advanceTo} or
 * {@link #stop}; how the caller splits the way into steps makes no difference. The random generator
 * only chooses package colours.
 *
 * <p>Not safe for use by several threads at once.
 */
public final class SimulationEngine {

	private static final long MICROS_PER_TENTH_MINUTE = 6_000_000L;
	private static final long MICROS_PER_HOUR = 3_600_000_000L;
	private static final long COOLING_INTERVAL_MICROS = SimulationConstants.COOLING_INTERVAL_MS * 1_000;
	private static final long NEVER = Long.MAX_VALUE;
	/**
	 * Far more than one instant can need: every change moves or creates a package or starts an activity,
	 * and none of these can happen again at the same instant without end. Reaching it means a defect.
	 */
	private static final int MAX_PASSES = 100;
	private static final Machine[] MACHINES = Machine.values();
	private static final PackageColor[] COLOURS = PackageColor.values();

	private final EngineParameters parameters;
	private final Random random;
	private final long durationMicros;
	private final long intervalMicros;

	// Per machine, indexed by its position in process order.
	private final MachineState[] states = new MachineState[MACHINES.length];
	private final SimulatedPackage[] held = new SimulatedPackage[MACHINES.length];
	/** When the machine's activity ends, or {@link #NEVER} in a wait state. */
	private final long[] activityEnds = new long[MACHINES.length];
	private final int[] received = new int[MACHINES.length];
	private final int[] heatLevels = new int[MACHINES.length];
	private final int[] overheatings = new int[MACHINES.length];
	/**
	 * Overheating lies beside the Table 4.2 state: the machine has already entered the state that follows
	 * the receipt, which others see, but its activity has no end and its "when" exit waits (PLAN.md I-9).
	 */
	private final Phase[] phases = new Phase[MACHINES.length];
	/** When the machine's overheating phase ends, or {@link #NEVER} outside one. */
	private final long[] phaseEnds = new long[MACHINES.length];
	/** Overheatings found at the current instant, reported once it is complete. */
	private final List<Machine> toReport = new ArrayList<>();
	private final OverheatListener listener;

	private final List<SimulatedPackage> packages = new ArrayList<>();
	private int completedPackages;
	// Totals over all packages, so that the tracking does not have to look at each of them.
	private final int[] packagesOfColour = new int[COLOURS.length];
	private long completedLeadTimes;
	private final EnergyMeter energy = new EnergyMeter();
	private long now;
	private boolean ended;

	/** A run at simulated time 0, with everything that happens then already done. */
	public SimulationEngine(EngineParameters parameters, Random random) {
		this(parameters, random, (machine, simulatedMicros) -> {
		});
	}

	/** The same, with a listener that is told of every overheating. */
	public SimulationEngine(EngineParameters parameters, Random random, OverheatListener listener) {
		this.listener = Objects.requireNonNull(listener, "listener");
		this.parameters = Objects.requireNonNull(parameters, "parameters");
		this.random = Objects.requireNonNull(random, "random");
		durationMicros = parameters.durationMinutes() * 10L * MICROS_PER_TENTH_MINUTE;
		intervalMicros = parameters.packageIntervalTenths() * MICROS_PER_TENTH_MINUTE;
		Arrays.fill(phases, Phase.NONE);
		Arrays.fill(phaseEnds, NEVER);
		for (MachineState initial : List.of(SORTING_WAITING_INCOMING, GRIPPER_2_P1, CONVEYOR_WAITING_INCOMING,
				GRIPPER_1_IDLE, MULTI_WAITING_INCOMING, HIGH_BAY_NOT_READY_TO_RECEIVE)) {
			enter(initial);
		}
		settle();
	}

	// ---- Time --------------------------------------------------------------

	/**
	 * Simulates up to this time: everything due at or before it happens, but nothing at the end of the run
	 * or later. Reaching the configured duration ends the run. A time that has passed changes nothing.
	 */
	public void advanceTo(long simulatedMicros) {
		if (ended || simulatedMicros < now) {
			return;
		}
		for (long next = nextEventMicros(); next <= simulatedMicros && next < durationMicros;
				next = nextEventMicros()) {
			happenAt(next);
		}
		passTime(Math.min(simulatedMicros, durationMicros));
		ended = simulatedMicros >= durationMicros;
	}

	/**
	 * Ends the run at this time, or at the configured duration if that is earlier. What is due before the
	 * end happens; what is due exactly then does not. To stop a run, call this directly: after
	 * {@code advanceTo} to the same time, what was due then has already happened. A time that has passed
	 * ends the run at the current time. An ended run stays as it is.
	 */
	public void stop(long simulatedMicros) {
		if (ended) {
			return;
		}
		long end = Math.min(Math.max(simulatedMicros, now), durationMicros);
		for (long next = nextEventMicros(); next < end; next = nextEventMicros()) {
			happenAt(next);
		}
		passTime(end);
		ended = true;
	}

	/** The simulated time reached; for an ended run, the time it ended. */
	public long timeMicros() {
		return now;
	}

	public boolean isEnded() {
		return ended;
	}

	/** The next time at which something is due to happen by itself, whether or not the run lasts so long. */
	long nextEventMicros() {
		long next = (now / COOLING_INTERVAL_MICROS + 1) * COOLING_INTERVAL_MICROS;
		for (int i = 0; i < MACHINES.length; i++) {
			next = Math.min(next, Math.min(activityEnds[i], phaseEnds[i]));
		}
		// An overdue package waits for SortingLine01 to empty, which another event brings about.
		long packageDue = packages.get(packages.size() - 1).createdAt + intervalMicros;
		return packageDue > now ? Math.min(next, packageDue) : next;
	}

	private void happenAt(long time) {
		passTime(time);
		// The order of PLAN.md I-11: what ends now, then cooling, then everything that follows at once.
		for (Machine machine : MACHINES) {
			if (activityEnds[machine.ordinal()] == time) {
				finishActivity(machine);
			}
			else if (phaseEnds[machine.ordinal()] == time) {
				passOnOverheating(machine);
			}
		}
		if (time % COOLING_INTERVAL_MICROS == 0) {
			cool();
		}
		settle();
		report();
	}

	private void passTime(long time) {
		if (time > now) {
			long[] watts = new long[MACHINES.length];
			for (int i = 0; i < watts.length; i++) {
				watts[i] = power(i);
			}
			energy.add(now, time, watts);
			now = time;
		}
	}

	/** MOD-7: what a machine draws now, in watts. */
	private long power(int index) {
		return switch (phases[index]) {
			case OVERHEATED -> 0;
			case RESTARTING -> SimulationConstants.RESTART_ENERGY_USAGE;
			case NONE -> states[index].isActivity() ? SimulationConstants.ACTIVE_ENERGY_USAGE
					: SimulationConstants.IDLE_ENERGY_USAGE;
		};
	}

	/** Everything that follows at once from the current situation, repeated until nothing changes. */
	private void settle() {
		for (int pass = 0; pass < MAX_PASSES; pass++) {
			boolean changed = createPackageIfDue();
			for (TransferEdge edge : TransferEdge.values()) {
				changed |= transfer(edge);
			}
			for (Machine machine : MACHINES) {
				changed |= takeWhenExit(machine);
			}
			if (!changed) {
				return;
			}
		}
		throw new IllegalStateException("The model did not come to rest at " + now + " microseconds");
	}

	// ---- Packages ----------------------------------------------------------

	private boolean createPackageIfDue() {
		boolean due = packages.isEmpty() || now - packages.get(packages.size() - 1).createdAt >= intervalMicros;
		if (!due || holds(SORTING_LINE_01)) {
			return false;
		}
		SimulatedPackage created = new SimulatedPackage(packages.size(), COLOURS[random.nextInt(COLOURS.length)], now);
		packages.add(created);
		packagesOfColour[created.colour.ordinal()]++;
		receive(SORTING_LINE_01, created);
		return true;
	}

	private boolean transfer(TransferEdge edge) {
		Machine source = edge.source();
		Machine target = edge.target();
		if (!holds(source) || !edge.sourceStates().contains(states[source.ordinal()]) || holds(target)
				|| !isIn(edge.targetState())) {
			return false;
		}
		SimulatedPackage moved = held[source.ordinal()];
		held[source.ordinal()] = null;
		moved.pathPosition++;
		receive(target, moved);
		heatUp(target);
		takeEjectExit(source);
		return true;
	}

	private void receive(Machine machine, SimulatedPackage received) {
		held[machine.ordinal()] = received;
		this.received[machine.ordinal()]++;
		takeReceiveExit(machine);
	}

	private boolean holds(Machine machine) {
		return held[machine.ordinal()] != null;
	}

	// ---- Heat (MOD-5, MOD-6) ------------------------------------------------

	/**
	 * Counts a receipt by transfer, after the machine has taken its "on receive" exit. Above the threshold
	 * the overheating starts at once (PLAN.md I-9). The creation of a package adds no heat.
	 */
	private void heatUp(Machine machine) {
		int index = machine.ordinal();
		if (++heatLevels[index] <= SimulationConstants.HEAT_THRESHOLD) {
			return;
		}
		heatLevels[index] = 0;
		overheatings[index]++;
		phases[index] = Phase.OVERHEATED;
		phaseEnds[index] = now + scaled(SimulationConstants.OVERHEAT_TIMEOUT * 1_000, machine);
		// The timer of the state just entered starts only when both phases are over.
		activityEnds[index] = NEVER;
		toReport.add(machine);
	}

	private void passOnOverheating(Machine machine) {
		int index = machine.ordinal();
		if (phases[index] == Phase.OVERHEATED) {
			phases[index] = Phase.RESTARTING;
			phaseEnds[index] = now + scaled(SimulationConstants.RESTART_TIME * 1_000, machine);
		}
		else {
			phases[index] = Phase.NONE;
			phaseEnds[index] = NEVER;
			enter(states[index]);
		}
	}

	private void cool() {
		for (int i = 0; i < heatLevels.length; i++) {
			heatLevels[i] = Math.max(0, heatLevels[i] - 1);
		}
	}

	private void report() {
		if (!toReport.isEmpty()) {
			List<Machine> found = List.copyOf(toReport);
			toReport.clear();
			found.forEach(machine -> listener.overheated(machine, now));
		}
	}

	// ---- Table 4.2: the exits ----------------------------------------------

	/** The "on receive" exits. */
	private void takeReceiveExit(Machine machine) {
		MachineState state = states[machine.ordinal()];
		enter(switch (state) {
			case SORTING_WAITING_INCOMING, SORTING_WAITING_OUTGOING_RED, SORTING_WAITING_OUTGOING_BLUE,
					SORTING_WAITING_OUTGOING_WHITE -> SORTING_RUNNING;
			case GRIPPER_2_P2 -> GRIPPER_2_P2_TO_P3;
			case CONVEYOR_WAITING_INCOMING -> CONVEYOR_WAITING_GRIPPER;
			case GRIPPER_1_CONVEYOR -> GRIPPER_1_CONVEYOR_TO_MULTI_INCOMING;
			case MULTI_WAITING_INCOMING -> MULTI_WAITING_GRIPPER;
			case GRIPPER_1_MULTI_OUTGOING -> GRIPPER_1_MULTI_OUTGOING_TO_HIGHBAY;
			case HIGH_BAY_WAITING_FOR_GRIPPER_TO_LOAD -> HIGH_BAY_STORING_PACKET;
			default -> throw new IllegalStateException(state + " cannot receive a package");
		});
	}

	/** The "on eject" exits. */
	private void takeEjectExit(Machine machine) {
		MachineState state = states[machine.ordinal()];
		enter(switch (state) {
			// SortingLine01 stays as it is until it receives the next package.
			case SORTING_WAITING_OUTGOING_RED, SORTING_WAITING_OUTGOING_BLUE, SORTING_WAITING_OUTGOING_WHITE -> state;
			case GRIPPER_2_P3 -> GRIPPER_2_P3_TO_P4;
			case CONVEYOR_WAITING_OUTGOING -> CONVEYOR_WAITING_INCOMING;
			case GRIPPER_1_MULTI_INCOMING -> GRIPPER_1_MULTI_INCOMING_TO_IDLE_2;
			case MULTI_WAITING_OUTGOING -> MULTI_WAITING_INCOMING;
			case GRIPPER_1_HIGHBAY -> GRIPPER_1_HIGHBAY_TO_IDLE_3;
			default -> throw new IllegalStateException(state + " cannot eject a package");
		});
	}

	/** What follows the end of each activity. */
	private void finishActivity(Machine machine) {
		MachineState state = states[machine.ordinal()];
		enter(switch (state) {
			case SORTING_RUNNING -> waitingOutgoing(held[machine.ordinal()].colour);
			case GRIPPER_2_P1_TO_P2, GRIPPER_2_P4_TO_P2 -> GRIPPER_2_P2;
			case GRIPPER_2_P2_TO_P3 -> GRIPPER_2_P3;
			case GRIPPER_2_P3_TO_P4 -> GRIPPER_2_P4;
			case CONVEYOR_RUNNING -> CONVEYOR_WAITING_OUTGOING;
			case GRIPPER_1_IDLE_TO_CONVEYOR, GRIPPER_1_IDLE_3_TO_CONVEYOR -> GRIPPER_1_CONVEYOR;
			case GRIPPER_1_CONVEYOR_TO_MULTI_INCOMING -> GRIPPER_1_MULTI_INCOMING;
			case GRIPPER_1_MULTI_INCOMING_TO_IDLE_2 -> GRIPPER_1_IDLE_2;
			case GRIPPER_1_IDLE_2_TO_IDLE_3, GRIPPER_1_HIGHBAY_TO_IDLE_3 -> GRIPPER_1_IDLE_3;
			case GRIPPER_1_IDLE_3_TO_MULTI_OUTGOING -> GRIPPER_1_MULTI_OUTGOING;
			case GRIPPER_1_MULTI_OUTGOING_TO_HIGHBAY -> GRIPPER_1_HIGHBAY;
			case MULTI_RUNNING -> MULTI_WAITING_OUTGOING;
			case HIGH_BAY_GETTING_READY_TO_RECEIVE -> HIGH_BAY_WAITING_FOR_GRIPPER_TO_LOAD;
			case HIGH_BAY_STORING_PACKET -> {
				// MOD-8: the package is completed and leaves the line.
				held[machine.ordinal()].completedAt = now;
				completedPackages++;
				completedLeadTimes += now - held[machine.ordinal()].createdAt;
				held[machine.ordinal()] = null;
				yield HIGH_BAY_NOT_READY_TO_RECEIVE;
			}
			default -> throw new IllegalStateException(state + " is no activity");
		});
	}

	/** The "when" exits: takes the machine's exit if its condition holds. */
	private boolean takeWhenExit(Machine machine) {
		// An overheated machine waits, even if its condition holds (PLAN.md I-9).
		if (phases[machine.ordinal()] != Phase.NONE) {
			return false;
		}
		MachineState next = switch (states[machine.ordinal()]) {
			// These two look only at the state of SortingLine01, not at whether it holds a package.
			case GRIPPER_2_P1 -> lineReadyForGripper2() ? GRIPPER_2_P1_TO_P2 : null;
			case GRIPPER_2_P4 -> lineReadyForGripper2() ? GRIPPER_2_P4_TO_P2 : null;
			case CONVEYOR_WAITING_GRIPPER -> isIn(GRIPPER_2_P4) ? CONVEYOR_RUNNING : null;
			case GRIPPER_1_IDLE -> isIn(CONVEYOR_RUNNING) && isIn(MULTI_WAITING_INCOMING)
					? GRIPPER_1_IDLE_TO_CONVEYOR : null;
			case GRIPPER_1_IDLE_2 -> isIn(MULTI_WAITING_OUTGOING) ? GRIPPER_1_IDLE_2_TO_IDLE_3 : null;
			case GRIPPER_1_IDLE_3 -> exitOfIdle3();
			case MULTI_WAITING_GRIPPER -> isIn(GRIPPER_1_IDLE_2) ? MULTI_RUNNING : null;
			case HIGH_BAY_NOT_READY_TO_RECEIVE -> isIn(GRIPPER_1_IDLE_3) && isIn(MULTI_WAITING_OUTGOING)
					? HIGH_BAY_GETTING_READY_TO_RECEIVE : null;
			default -> null;
		};
		if (next == null) {
			return false;
		}
		enter(next);
		return true;
	}

	/** Exits (a), (b) and (c), in that order. */
	private MachineState exitOfIdle3() {
		if (isIn(MULTI_WAITING_OUTGOING) && isIn(HIGH_BAY_WAITING_FOR_GRIPPER_TO_LOAD)) {
			return GRIPPER_1_IDLE_3_TO_MULTI_OUTGOING;
		}
		if (isIn(CONVEYOR_WAITING_OUTGOING) && isIn(MULTI_WAITING_INCOMING)) {
			return GRIPPER_1_IDLE_3_TO_CONVEYOR;
		}
		if (isIn(CONVEYOR_RUNNING) && isIn(MULTI_WAITING_INCOMING)) {
			return GRIPPER_1_IDLE_TO_CONVEYOR;
		}
		return null;
	}

	private boolean lineReadyForGripper2() {
		return isIn(CONVEYOR_WAITING_INCOMING) && (isIn(SORTING_WAITING_OUTGOING_RED)
				|| isIn(SORTING_WAITING_OUTGOING_BLUE) || isIn(SORTING_WAITING_OUTGOING_WHITE));
	}

	private static MachineState waitingOutgoing(PackageColor colour) {
		return switch (colour) {
			case RED -> SORTING_WAITING_OUTGOING_RED;
			case BLUE -> SORTING_WAITING_OUTGOING_BLUE;
			case WHITE -> SORTING_WAITING_OUTGOING_WHITE;
		};
	}

	private boolean isIn(MachineState state) {
		return states[state.machine().ordinal()] == state;
	}

	/** Puts a machine into a state; an activity's timer starts now. Staying in a wait state is harmless. */
	private void enter(MachineState state) {
		int index = state.machine().ordinal();
		states[index] = state;
		activityEnds[index] = state.isActivity() ? now + scaled(state.durationMicros(), state.machine()) : NEVER;
	}

	/** A duration divided by the machine's m, to the nearest microsecond (MOD-4, MOD-6). */
	private long scaled(long micros, Machine machine) {
		long speedTenths = parameters.speedTenths().get(machine);
		return (micros * 10 + speedTenths / 2) / speedTenths;
	}

	// ---- What can be read ---------------------------------------------------

	public MachineView machine(Machine machine) {
		int index = machine.ordinal();
		SimulatedPackage holding = held[index];
		return new MachineView(machine, states[index], holding == null ? null : holding.view(),
				phases[index] != Phase.NONE, heatLevels[index], overheatings[index]);
	}

	/** The six machines in process order. */
	public List<MachineView> machines() {
		return Arrays.stream(MACHINES).map(this::machine).toList();
	}

	/** Every package created so far, in the order of their IDs. */
	public List<PackageView> packages() {
		return packages.stream().map(SimulatedPackage::view).toList();
	}

	/**
	 * How far the run has come, from running totals: unlike {@link #results()} it costs the same however
	 * many packages there are, so it can be read many times a second.
	 */
	public Progress progress() {
		return new Progress(now, ended, expectedPackages(), packages.size(), completedPackages,
				Arrays.stream(overheatings).sum());
	}

	private long expectedPackages() {
		long duration = parameters.durationMinutes();
		long interval = parameters.packageIntervalTenths();
		// T / g rounded up, in whole numbers: in floating point, T = 21 and g = 1.4 would give 16.
		return (duration * 10 + interval - 1) / interval;
	}

	/**
	 * The latest packages, at most this many and newest first, and the figures of the package tracking over
	 * all of them. Like {@link #progress()}, it costs the same however long the run has been.
	 */
	public PackageTracking tracking(int limit) {
		List<PackageView> latest = new ArrayList<>(Math.min(limit, packages.size()));
		for (int i = packages.size() - 1; i >= 0 && latest.size() < limit; i--) {
			latest.add(packages.get(i).view());
		}
		Map<PackageColor, Integer> perColour = new EnumMap<>(PackageColor.class);
		for (PackageColor colour : COLOURS) {
			perColour.put(colour, packagesOfColour[colour.ordinal()]);
		}
		return new PackageTracking(List.copyOf(latest), Collections.unmodifiableMap(perColour),
				averageLeadTimeSeconds(completedPackages, completedLeadTimes),
				packages.size() * 60.0 / parameters.durationMinutes());
	}

	private static OptionalDouble averageLeadTimeSeconds(int completed, long leadTimeMicros) {
		return completed == 0 ? OptionalDouble.empty() : OptionalDouble.of(leadTimeMicros / 1e6 / completed);
	}

	/** The results of SRS Table 4.3 as they are now. */
	public RunResults results() {
		long duration = parameters.durationMinutes();
		long expected = expectedPackages();
		int generated = packages.size();

		int completed = 0;
		long leadTimes = 0;
		List<Integer> perHour = new ArrayList<>();
		Map<PackageColor, Integer> perColour = new EnumMap<>(PackageColor.class);
		for (PackageColor colour : COLOURS) {
			perColour.put(colour, 0);
		}
		for (SimulatedPackage each : packages) {
			perColour.merge(each.colour, 1, Integer::sum);
			int hour = (int) (each.createdAt / MICROS_PER_HOUR);
			while (perHour.size() <= hour) {
				perHour.add(0);
			}
			perHour.set(hour, perHour.get(hour) + 1);
			if (each.completedAt != null) {
				completed++;
				leadTimes += each.completedAt - each.createdAt;
			}
		}
		Map<Machine, Integer> processed = new EnumMap<>(Machine.class);
		Map<Machine, Integer> overheated = new EnumMap<>(Machine.class);
		for (Machine machine : MACHINES) {
			processed.put(machine, received[machine.ordinal()]);
			overheated.put(machine, overheatings[machine.ordinal()]);
		}
		double total = energy.total();

		return new RunResults(
				expected,
				generated,
				completed,
				expected * 60 / duration,
				generated * 60.0 / duration,
				duration / Math.max(expected, 1),
				duration / (double) Math.max(generated, 1),
				List.copyOf(perHour),
				Collections.unmodifiableMap(perColour),
				averageLeadTimeSeconds(completed, leadTimes),
				energy.perMachine(),
				total,
				generated == 0 ? 0 : total / generated,
				energy.hourly(),
				energy.latestMinutes(),
				Collections.unmodifiableMap(processed),
				Collections.unmodifiableMap(overheated));
	}

	/** MOD-6: not overheating, or in one of its two phases. */
	private enum Phase {
		NONE, OVERHEATED, RESTARTING
	}

	private static final class SimulatedPackage {

		private final int id;
		private final PackageColor colour;
		private final long createdAt;
		private Long completedAt;
		/** The number of transfers it has made, which is its place on the path. */
		private int pathPosition;

		private SimulatedPackage(int id, PackageColor colour, long createdAt) {
			this.id = id;
			this.colour = colour;
			this.createdAt = createdAt;
		}

		private PackageView view() {
			return new PackageView(id, colour, createdAt, completedAt, pathPosition);
		}
	}
}
