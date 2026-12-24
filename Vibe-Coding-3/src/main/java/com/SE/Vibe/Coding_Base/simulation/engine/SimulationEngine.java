package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.ModelConstants.ACTIVE_ENERGY_USAGE;
import static com.SE.Vibe.Coding_Base.simulation.engine.ModelConstants.COOLING_INTERVAL_MS;
import static com.SE.Vibe.Coding_Base.simulation.engine.ModelConstants.HEAT_THRESHOLD;
import static com.SE.Vibe.Coding_Base.simulation.engine.ModelConstants.IDLE_ENERGY_USAGE;
import static com.SE.Vibe.Coding_Base.simulation.engine.ModelConstants.OVERHEAT_TIMEOUT;
import static com.SE.Vibe.Coding_Base.simulation.engine.ModelConstants.RESTART_ENERGY_USAGE;
import static com.SE.Vibe.Coding_Base.simulation.engine.ModelConstants.RESTART_TIME;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Deque;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.OptionalDouble;
import java.util.Random;
import java.util.function.Consumer;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;

/**
 * The simulated line of SRS chapter 4: six state machines that pass packages along six edges (Tables
 * 4.1 and 4.2) under the rules MOD-1 to MOD-10.
 *
 * <p>A machine that overheats (MOD-6) enters the state its received package leads to at once, so that
 * the others see it there, but is in a phase of its own for a while: first overheated, then
 * restarting. The phase decides its power and what it shows, and until both have ended its activity
 * does not run and it takes no "when" exit.
 *
 * <p>An engine knows only simulated time, in microseconds from the start of its run. How fast that time
 * passes is the caller's business. Its only chance is the colour of each package, so equal parameters
 * give equal results however the time is advanced.
 *
 * <p>Time moves with {@link #advanceTo(long)}, which runs every event due <em>before</em> the new time;
 * an event due exactly then runs when time moves past it. Only the events at time 0 run at once, when
 * the engine is created. So nothing happens at the time a run ends, whether that is T or the time it is
 * stopped.
 *
 * <p>Events at one instant (PLAN.md I-11): first the activities and overheating phases that end then,
 * in process order; then cooling; then, until nothing changes any more, package creation, the transfers
 * E1 to E6 and the "when" exits in process order.
 *
 * <p>Not safe for use by several threads at once: one thread owns an engine.
 */
public final class SimulationEngine {

	public static final long MICROS_PER_SECOND = 1_000_000;

	private static final long MICROS_PER_MINUTE = 60 * MICROS_PER_SECOND;
	private static final long MICROS_PER_HOUR = 60 * MICROS_PER_MINUTE;
	/** A tenth of a minute, the unit of g. */
	private static final long MICROS_PER_TENTH_MINUTE = MICROS_PER_MINUTE / 10;
	private static final long MICROS_PER_MILLI = 1_000;
	private static final long COOLING_INTERVAL_MICROS = COOLING_INTERVAL_MS * MICROS_PER_MILLI;
	private static final long NEVER = Long.MAX_VALUE;
	private static final Machine[] MACHINES = Machine.values();

	/** A state change, reported to tests: some states are left in the instant they are entered. */
	record StateChange(long atMicros, ModelState from, ModelState to) {
	}

	/** What a machine is doing apart from its state in Table 4.2. */
	private enum Phase {
		NORMAL, OVERHEATED, RESTARTING
	}

	private record Overheating(Machine machine, long atMicros) {
	}

	/** A package while the engine owns it. */
	private static final class Parcel {

		private final int id;
		private final PackageColor colour;
		private final long createdAt;
		private Long completedAt;
		private int pathPosition;

		Parcel(int id, PackageColor colour, long createdAt) {
			this.id = id;
			this.colour = colour;
			this.createdAt = createdAt;
		}

		SimulatedPackage view() {
			return new SimulatedPackage(id, colour, createdAt, completedAt, pathPosition);
		}
	}

	private final SimulationParameters parameters;
	private final Random random;
	private final OverheatingListener listener;
	private final Consumer<StateChange> trace;
	private final long endMicros;

	// By machine ordinal.
	private final ModelState[] states = new ModelState[MACHINES.length];
	private final Parcel[] held = new Parcel[MACHINES.length];
	private final Phase[] phases = new Phase[MACHINES.length];
	/**
	 * When what a machine is busy with ends, its phase or, in the normal phase, its activity;
	 * {@link #NEVER} for a normal wait state.
	 */
	private final long[] timerEnds = new long[MACHINES.length];
	private final int[] heatLevels = new int[MACHINES.length];
	private final int[] overheatingCounters = new int[MACHINES.length];
	private final int[] watts = new int[MACHINES.length];
	private final int[] processedSteps = new int[MACHINES.length];

	private final List<Parcel> parcels = new ArrayList<>();
	private final EnergyMeter energy = new EnergyMeter();

	// Kept as the run goes, so that reading the results does not walk through all packages.
	private final List<Integer> packagesPerHour = new ArrayList<>();
	private final int[] packagesPerColour = new int[PackageColor.values().length];
	private int completed;
	private long leadTimeSum;
	/** Events not yet reported. */
	private final Deque<Overheating> unreported = new ArrayDeque<>();
	private long nextCoolingAt = COOLING_INTERVAL_MICROS;

	private long now;
	private boolean ended;

	/** A new run at time 0, with the events of that instant done. */
	public SimulationEngine(SimulationParameters parameters, Random random) {
		this(parameters, random, (machine, atMicros) -> { });
	}

	/** The same, telling the listener of each overheating event. */
	public SimulationEngine(SimulationParameters parameters, Random random, OverheatingListener listener) {
		this(parameters, random, listener, change -> { });
	}

	SimulationEngine(SimulationParameters parameters, Random random, OverheatingListener listener,
			Consumer<StateChange> trace) {
		this.parameters = Objects.requireNonNull(parameters);
		this.random = Objects.requireNonNull(random);
		this.listener = Objects.requireNonNull(listener);
		this.trace = trace;
		this.endMicros = parameters.durationMinutes() * MICROS_PER_MINUTE;
		for (Machine machine : MACHINES) {
			states[machine.ordinal()] = ModelState.initial(machine);
			phases[machine.ordinal()] = Phase.NORMAL;
			timerEnds[machine.ordinal()] = NEVER;
			watts[machine.ordinal()] = IDLE_ENERGY_USAGE;
		}
		settle();
	}

	// ---- Time ----

	/**
	 * Brings the run to the given time, at most T, running every event due before it. Reaching T ends
	 * the run. An ended run stays as it is.
	 *
	 * @throws IllegalArgumentException if the time lies before the current one
	 */
	public void advanceTo(long micros) {
		if (ended) {
			return;
		}
		if (micros < now) {
			throw new IllegalArgumentException("Time cannot go back from " + now + " to " + micros);
		}
		long target = Math.min(micros, endMicros);
		long next;
		while ((next = nextEventAt()) < target) {
			passTimeTo(next);
			endDueTimers();
			coolIfDue();
			settle();
			report();
		}
		passTimeTo(target);
		ended = target == endMicros;
	}

	/**
	 * Ends the run at the given time, or at T if that comes first. Events due at the end time do not
	 * happen (SRS MOD-10). An ended run stays as it is.
	 *
	 * @throws IllegalArgumentException if the time lies before the current one
	 */
	public void endAt(long micros) {
		if (ended) {
			return;
		}
		advanceTo(micros);
		ended = true;
	}

	public long timeMicros() {
		return now;
	}

	/** T, the time at which the run ends by itself. */
	public long durationMicros() {
		return endMicros;
	}

	public boolean ended() {
		return ended;
	}

	private void passTimeTo(long micros) {
		energy.add(now, micros, watts);
		now = micros;
	}

	/**
	 * The earliest time at which something happens by itself: an activity or a phase ends, the machines
	 * cool, or a package is due.
	 */
	private long nextEventAt() {
		long next = Math.min(Arrays.stream(timerEnds).min().orElseThrow(), nextCoolingAt);
		// While the sorting line holds a package, a due one waits for the transfer that empties it.
		long due = nextPackageDue();
		if (held[Machine.SORTING_LINE_01.ordinal()] == null && due >= now) {
			next = Math.min(next, due);
		}
		return next;
	}

	// ---- Events ----

	private void endDueTimers() {
		for (Machine machine : MACHINES) {
			int index = machine.ordinal();
			if (timerEnds[index] == now) {
				switch (phases[index]) {
					case OVERHEATED -> changePhase(machine, Phase.RESTARTING);
					// The state entered on receipt goes on, and its timer starts only now.
					case RESTARTING -> changePhase(machine, Phase.NORMAL);
					case NORMAL -> finishActivity(machine);
				}
			}
		}
	}

	/** SRS MOD-5. */
	private void coolIfDue() {
		if (now == nextCoolingAt) {
			for (int index = 0; index < heatLevels.length; index++) {
				heatLevels[index] = Math.max(0, heatLevels[index] - 1);
			}
			nextCoolingAt += COOLING_INTERVAL_MICROS;
		}
	}

	private void report() {
		Overheating event;
		while ((event = unreported.poll()) != null) {
			listener.overheated(event.machine(), event.atMicros());
		}
	}

	/** Everything that follows at once from the current states. */
	private void settle() {
		boolean changed;
		do {
			changed = createPackageIfDue();
			for (TransferEdge edge : TransferEdge.values()) {
				changed |= transferIfPossible(edge);
			}
			for (Machine machine : MACHINES) {
				changed |= takeWhenExit(machine);
			}
		}
		while (changed);
	}

	/** The next package is due g after the actual creation of the last one (SRS MOD-2). */
	private long nextPackageDue() {
		return parcels.isEmpty() ? 0
				: parcels.get(parcels.size() - 1).createdAt
						+ parameters.packageIntervalTenths() * MICROS_PER_TENTH_MINUTE;
	}

	private boolean createPackageIfDue() {
		if (held[Machine.SORTING_LINE_01.ordinal()] != null || now < nextPackageDue()) {
			return false;
		}
		PackageColor colour = PackageColor.values()[random.nextInt(PackageColor.values().length)];
		Parcel parcel = new Parcel(parcels.size(), colour, now);
		parcels.add(parcel);
		count(parcel);
		receive(Machine.SORTING_LINE_01, parcel);
		return true;
	}

	private void count(Parcel created) {
		packagesPerColour[created.colour.ordinal()]++;
		int hour = (int) (created.createdAt / MICROS_PER_HOUR);
		while (packagesPerHour.size() <= hour) {
			packagesPerHour.add(0);
		}
		packagesPerHour.set(hour, packagesPerHour.get(hour) + 1);
	}

	/** SRS MOD-3: the move takes no time; first the target reacts, then the source. */
	private boolean transferIfPossible(TransferEdge edge) {
		int source = edge.source().ordinal();
		int target = edge.target().ordinal();
		if (held[source] == null || !edge.sourceStates().contains(states[source]) || held[target] != null
				|| states[target] != edge.targetState()) {
			return false;
		}
		Parcel parcel = held[source];
		held[source] = null;
		parcel.pathPosition = edge.pathPosition();
		// Before the target enters its state, which is then already subject to the phase.
		heatUp(edge.target());
		receive(edge.target(), parcel);
		ModelState afterEject = onEject(states[source]);
		if (afterEject != states[source]) {
			enter(afterEject);
		}
		return true;
	}

	/**
	 * SRS MOD-5 and MOD-6, for a receipt by transfer only. A heat level raised above the threshold is
	 * detected at once (PLAN.md I-9): the event is counted and the overheated phase begins.
	 */
	private void heatUp(Machine machine) {
		int index = machine.ordinal();
		heatLevels[index]++;
		if (heatLevels[index] > HEAT_THRESHOLD) {
			heatLevels[index] = 0;
			overheatingCounters[index]++;
			phases[index] = Phase.OVERHEATED;
			unreported.add(new Overheating(machine, now));
		}
	}

	private void receive(Machine machine, Parcel parcel) {
		held[machine.ordinal()] = parcel;
		processedSteps[machine.ordinal()]++;
		enter(onReceive(states[machine.ordinal()]));
	}

	private void enter(ModelState next) {
		Machine machine = next.machine();
		int index = machine.ordinal();
		trace.accept(new StateChange(now, states[index], next));
		states[index] = next;
		startWhatIsDue(machine);
	}

	private void changePhase(Machine machine, Phase next) {
		phases[machine.ordinal()] = next;
		startWhatIsDue(machine);
	}

	/** Sets the power and the timer that the machine's phase and state call for (SRS MOD-6 and MOD-7). */
	private void startWhatIsDue(Machine machine) {
		int index = machine.ordinal();
		ModelState state = states[index];
		switch (phases[index]) {
			case OVERHEATED -> {
				watts[index] = 0;
				timerEnds[index] = after(OVERHEAT_TIMEOUT, machine);
			}
			case RESTARTING -> {
				watts[index] = RESTART_ENERGY_USAGE;
				timerEnds[index] = after(RESTART_TIME, machine);
			}
			case NORMAL -> {
				watts[index] = state.isActivity() ? ACTIVE_ENERGY_USAGE : IDLE_ENERGY_USAGE;
				timerEnds[index] = state.isActivity() ? after(state.durationMillis(), machine) : NEVER;
			}
		}
	}

	/** The time a duration from now ends: it is divided by the machine's multiplier (SRS MOD-4). */
	private long after(int millis, Machine machine) {
		return now + Math.round(millis * (double) MICROS_PER_MILLI / parameters.multiplier(machine));
	}

	// ---- The exits of SRS Table 4.2 ----

	private static ModelState onReceive(ModelState state) {
		return switch (state) {
			case SL_WAITING_INCOMING, SL_WAITING_OUTGOING_RED, SL_WAITING_OUTGOING_BLUE,
					SL_WAITING_OUTGOING_WHITE -> ModelState.SL_RUNNING;
			case VG2_P2 -> ModelState.VG2_P2_TO_P3;
			case CB_WAITING_INCOMING -> ModelState.CB_WAITING_GRIPPER;
			case VG1_CONVEYOR -> ModelState.VG1_CONVEYOR_TO_MULTI_INCOMING;
			case VG1_MULTI_OUTGOING -> ModelState.VG1_MULTI_OUTGOING_TO_HIGHBAY;
			case MP_WAITING_INCOMING -> ModelState.MP_WAITING_GRIPPER;
			case HB_WAITING_FOR_GRIPPER_TO_LOAD -> ModelState.HB_STORING_PACKET;
			default -> throw new IllegalStateException(state + " receives nothing");
		};
	}

	private static ModelState onEject(ModelState state) {
		return switch (state) {
			// The sorting line stays as it is until it receives the next package.
			case SL_WAITING_OUTGOING_RED, SL_WAITING_OUTGOING_BLUE, SL_WAITING_OUTGOING_WHITE -> state;
			case VG2_P3 -> ModelState.VG2_P3_TO_P4;
			case CB_WAITING_OUTGOING -> ModelState.CB_WAITING_INCOMING;
			case VG1_MULTI_INCOMING -> ModelState.VG1_MULTI_INCOMING_TO_IDLE2;
			case VG1_HIGHBAY -> ModelState.VG1_HIGHBAY_TO_IDLE3;
			case MP_WAITING_OUTGOING -> ModelState.MP_WAITING_INCOMING;
			default -> throw new IllegalStateException(state + " ejects nothing");
		};
	}

	/** The exit at the end of an activity. */
	private void finishActivity(Machine machine) {
		ModelState state = states[machine.ordinal()];
		enter(switch (state) {
			case SL_RUNNING -> waitingOutgoing(held[machine.ordinal()].colour);
			case VG2_P1_TO_P2, VG2_P4_TO_P2 -> ModelState.VG2_P2;
			case VG2_P2_TO_P3 -> ModelState.VG2_P3;
			case VG2_P3_TO_P4 -> ModelState.VG2_P4;
			case CB_RUNNING -> ModelState.CB_WAITING_OUTGOING;
			case VG1_IDLE_TO_CONVEYOR, VG1_IDLE3_TO_CONVEYOR -> ModelState.VG1_CONVEYOR;
			case VG1_CONVEYOR_TO_MULTI_INCOMING -> ModelState.VG1_MULTI_INCOMING;
			case VG1_MULTI_INCOMING_TO_IDLE2 -> ModelState.VG1_IDLE2;
			case VG1_IDLE2_TO_IDLE3, VG1_HIGHBAY_TO_IDLE3 -> ModelState.VG1_IDLE3;
			case VG1_IDLE3_TO_MULTI_OUTGOING -> ModelState.VG1_MULTI_OUTGOING;
			case VG1_MULTI_OUTGOING_TO_HIGHBAY -> ModelState.VG1_HIGHBAY;
			case MP_RUNNING -> ModelState.MP_WAITING_OUTGOING;
			case HB_GETTING_READY_TO_RECEIVE -> ModelState.HB_WAITING_FOR_GRIPPER_TO_LOAD;
			case HB_STORING_PACKET -> {
				complete(machine);
				yield ModelState.HB_NOT_READY_TO_RECEIVE;
			}
			default -> throw new IllegalStateException(state + " is not an activity");
		});
	}

	private static ModelState waitingOutgoing(PackageColor colour) {
		return switch (colour) {
			case RED -> ModelState.SL_WAITING_OUTGOING_RED;
			case BLUE -> ModelState.SL_WAITING_OUTGOING_BLUE;
			case WHITE -> ModelState.SL_WAITING_OUTGOING_WHITE;
		};
	}

	/** SRS MOD-8: the package leaves the line. */
	private void complete(Machine machine) {
		Parcel parcel = held[machine.ordinal()];
		held[machine.ordinal()] = null;
		parcel.completedAt = now;
		completed++;
		leadTimeSum += now - parcel.createdAt;
	}

	private boolean takeWhenExit(Machine machine) {
		// An overheating machine waits until it has restarted.
		if (phases[machine.ordinal()] != Phase.NORMAL) {
			return false;
		}
		ModelState next = whenExit(states[machine.ordinal()]);
		if (next == null) {
			return false;
		}
		enter(next);
		return true;
	}

	/**
	 * The state a "when" exit leads to now, or null. The conditions are about the states of other
	 * machines, whether or not those hold a package.
	 */
	private ModelState whenExit(ModelState state) {
		return switch (state) {
			case VG2_P1 -> sortingLineAndConveyorReady() ? ModelState.VG2_P1_TO_P2 : null;
			case VG2_P4 -> sortingLineAndConveyorReady() ? ModelState.VG2_P4_TO_P2 : null;
			case CB_WAITING_GRIPPER -> is(ModelState.VG2_P4) ? ModelState.CB_RUNNING : null;
			case VG1_IDLE -> is(ModelState.CB_RUNNING) && is(ModelState.MP_WAITING_INCOMING)
					? ModelState.VG1_IDLE_TO_CONVEYOR : null;
			case VG1_IDLE2 -> is(ModelState.MP_WAITING_OUTGOING) ? ModelState.VG1_IDLE2_TO_IDLE3 : null;
			case VG1_IDLE3 -> idle3Exit();
			case MP_WAITING_GRIPPER -> is(ModelState.VG1_IDLE2) ? ModelState.MP_RUNNING : null;
			case HB_NOT_READY_TO_RECEIVE -> is(ModelState.VG1_IDLE3) && is(ModelState.MP_WAITING_OUTGOING)
					? ModelState.HB_GETTING_READY_TO_RECEIVE : null;
			default -> null;
		};
	}

	/** The exits (a), (b) and (c) of {@code Idle3}, in that order: the first that holds wins. */
	private ModelState idle3Exit() {
		if (is(ModelState.MP_WAITING_OUTGOING) && is(ModelState.HB_WAITING_FOR_GRIPPER_TO_LOAD)) {
			return ModelState.VG1_IDLE3_TO_MULTI_OUTGOING;
		}
		if (is(ModelState.CB_WAITING_OUTGOING) && is(ModelState.MP_WAITING_INCOMING)) {
			return ModelState.VG1_IDLE3_TO_CONVEYOR;
		}
		if (is(ModelState.CB_RUNNING) && is(ModelState.MP_WAITING_INCOMING)) {
			return ModelState.VG1_IDLE_TO_CONVEYOR;
		}
		return null;
	}

	private boolean sortingLineAndConveyorReady() {
		return is(ModelState.CB_WAITING_INCOMING)
				&& states[Machine.SORTING_LINE_01.ordinal()].isSortingLineWaitingOutgoing();
	}

	/** Whether the machine that the given state belongs to is in it. */
	private boolean is(ModelState state) {
		return states[state.machine().ordinal()] == state;
	}

	// ---- For tests ----

	/**
	 * Sets a machine's heat level. Only for tests: heat 21 takes a long run to arise by itself, in which
	 * exact times can no longer be worked out by hand.
	 */
	void presetHeat(Machine machine, int level) {
		heatLevels[machine.ordinal()] = level;
	}

	// ---- What can be seen ----

	public MachineStatus machine(Machine machine) {
		int index = machine.ordinal();
		ModelState state = states[index];
		Parcel parcel = held[index];
		MachineState shown;
		if (phases[index] != Phase.NORMAL) {
			shown = MachineState.OVERHEATED;
		}
		else {
			shown = state.isActivity() ? MachineState.RUNNING : MachineState.IDLE;
		}
		return new MachineStatus(machine, shown, state.tableName(), parcel == null ? null : parcel.view(),
				heatLevels[index], overheatingCounters[index]);
	}

	/** All six machines in process order. */
	public List<MachineStatus> machines() {
		return Arrays.stream(MACHINES).map(this::machine).toList();
	}

	/** Every package created so far, in the order of creation. */
	public List<SimulatedPackage> packages() {
		return latestPackages(parcels.size());
	}

	/** The latest packages, at most the given number of them, in the order of creation. */
	public List<SimulatedPackage> latestPackages(int atMost) {
		return parcels.subList(Math.max(0, parcels.size() - atMost), parcels.size()).stream()
				.map(Parcel::view).toList();
	}

	/** The results of SRS Table 4.3 as they are now. */
	public RunResults results() {
		long duration = parameters.durationMinutes();
		long interval = parameters.packageIntervalTenths();
		// The ceiling of T / g in whole numbers, g being interval / 10.
		long expected = (10 * duration + interval - 1) / interval;
		int generated = parcels.size();
		double totalWh = energy.totalWh();

		Map<PackageColor, Integer> perColour = new EnumMap<>(PackageColor.class);
		for (PackageColor colour : PackageColor.values()) {
			perColour.put(colour, packagesPerColour[colour.ordinal()]);
		}
		Map<Machine, Double> perMachine = new EnumMap<>(Machine.class);
		Map<Machine, Integer> overheating = new EnumMap<>(Machine.class);
		Map<Machine, Integer> steps = new EnumMap<>(Machine.class);
		for (Machine machine : MACHINES) {
			perMachine.put(machine, energy.machineWh(machine));
			overheating.put(machine, overheatingCounters[machine.ordinal()]);
			steps.put(machine, processedSteps[machine.ordinal()]);
		}

		return new RunResults(
				expected,
				generated,
				completed,
				expected * 60 / duration,
				generated * 60.0 / duration,
				duration / Math.max(expected, 1),
				(double) duration / Math.max(generated, 1),
				List.copyOf(packagesPerHour),
				Collections.unmodifiableMap(perColour),
				completed == 0 ? OptionalDouble.empty()
						: OptionalDouble.of((double) leadTimeSum / completed / MICROS_PER_SECOND),
				Collections.unmodifiableMap(perMachine),
				totalWh,
				generated == 0 ? 0 : totalWh / generated,
				energy.perHourWh(),
				energy.perMinuteWh(),
				Collections.unmodifiableMap(overheating),
				Collections.unmodifiableMap(steps));
	}
}
