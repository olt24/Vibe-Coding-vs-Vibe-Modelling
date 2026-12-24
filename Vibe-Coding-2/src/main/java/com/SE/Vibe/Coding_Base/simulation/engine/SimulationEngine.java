package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.OptionalDouble;
import java.util.Random;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * The simulated line of SRS chapter 4, as a discrete-event model. It knows only
 * simulated time, in microseconds, and moves only when asked to, so what happens
 * does not depend on how fast or in what steps time is advanced. It is not safe
 * to use from several threads: one thread owns it.
 */
public class SimulationEngine {

	private static final long NEVER = Long.MAX_VALUE;
	private static final long MICROS_PER_HOUR = 3_600_000_000L;
	private static final int MACHINES = Machine.values().length;

	/** A package while it can still move. */
	private static final class Parcel {

		final int id;
		final PackageColor colour;
		final long createdMicros;
		Long completedMicros;
		int position;

		Parcel(int id, PackageColor colour, long createdMicros) {
			this.id = id;
			this.colour = colour;
			this.createdMicros = createdMicros;
		}

		PackageView view() {
			return new PackageView(id, colour, createdMicros, completedMicros, position);
		}
	}

	private static final long COOLING_INTERVAL_MICROS = ModelConstants.COOLING_INTERVAL_MS * 1_000L;

	private final SimulationParameters parameters;
	private final Random random;
	private final OverheatingListener listener;
	private final ModelState[] states = new ModelState[MACHINES];
	/** When the activity of each machine ends, or NEVER in a wait state. */
	private final long[] activityEnds = new long[MACHINES];
	private final Parcel[] held = new Parcel[MACHINES];
	private final int[] processedSteps = new int[MACHINES];
	private final int[] heatLevels = new int[MACHINES];
	private final int[] overheatingCounters = new int[MACHINES];
	private final ThermalPhase[] thermalPhases = new ThermalPhase[MACHINES];
	/** When the thermal phase of each machine ends, or NEVER when it has none. */
	private final long[] thermalPhaseEnds = new long[MACHINES];
	private final List<Parcel> parcels = new ArrayList<>();
	/** The packages created of each colour. */
	private final int[] colourCounts = new int[PackageColor.values().length];
	/** The lead times of the completed packages, added up. */
	private long completedLeadMicros;
	private final EnergyMeter energy = new EnergyMeter();

	private long now;
	private long nextCooling = COOLING_INTERVAL_MICROS;
	private int completedPackages;
	private boolean ended;

	/**
	 * Starts a simulation: what happens at time 0 has happened when this returns.
	 *
	 * @param random draws the colours of the packages, and nothing else
	 */
	public SimulationEngine(SimulationParameters parameters, Random random) {
		this(parameters, random, (machine, micros) -> {
		});
	}

	/**
	 * Starts a simulation that reports its overheating events.
	 *
	 * @param random   draws the colours of the packages, and nothing else
	 * @param listener told of each overheating event when it happens
	 */
	public SimulationEngine(SimulationParameters parameters, Random random, OverheatingListener listener) {
		this.parameters = parameters;
		this.random = random;
		this.listener = listener;
		for (Machine machine : Machine.values()) {
			states[machine.ordinal()] = ModelState.initial(machine);
		}
		Arrays.fill(activityEnds, NEVER);
		Arrays.fill(thermalPhases, ThermalPhase.NONE);
		Arrays.fill(thermalPhaseEnds, NEVER);
		runInstant();
	}

	/**
	 * Lets everything happen that comes before the given time, but not what is due
	 * at that time itself. At the configured duration the simulation ends, so
	 * nothing due then ever happens (PLAN.md I-11). A time already passed, or any
	 * time after the end, changes nothing.
	 */
	public void advanceTo(long micros) {
		long target = Math.min(micros, parameters.durationMicros());
		if (ended || target < now) {
			return;
		}
		for (long next = nextInstant(); next < target; next = nextInstant()) {
			passTime(next);
			runInstant();
		}
		passTime(target);
		ended = now == parameters.durationMicros();
	}

	/**
	 * Ends the simulation at a time, as when a user stops a run: what is due then or
	 * later does not happen, and nothing changes any more (MOD-10). A time already
	 * passed ends it at the time reached.
	 */
	public void endAt(long micros) {
		advanceTo(micros);
		ended = true;
	}

	/** @return the simulated time reached */
	public long nowMicros() {
		return now;
	}

	public boolean ended() {
		return ended;
	}

	public SimulationParameters parameters() {
		return parameters;
	}

	/** @return the six machines in process order */
	public List<MachineStatus> machines() {
		return Arrays.stream(Machine.values()).map(this::status).toList();
	}

	public MachineStatus status(Machine machine) {
		int i = machine.ordinal();
		return new MachineStatus(machine, states[i], thermalPhases[i], Optional.ofNullable(held[i]).map(Parcel::view),
				heatLevels[i], overheatingCounters[i]);
	}

	// For following progress. Unlike the results, none of these looks at every package, so
	// they cost the same at the end of a long run as at its start.

	/** @return the packages created so far */
	public int generatedPackages() {
		return parcels.size();
	}

	/** @return the packages completed so far */
	public int completedPackages() {
		return completedPackages;
	}

	/** @return the overheating events of all machines so far */
	public int overheatingEvents() {
		return Arrays.stream(overheatingCounters).sum();
	}

	/** @return the packages created of each colour */
	public Map<PackageColor, Integer> packagesPerColour() {
		Map<PackageColor, Integer> perColour = new EnumMap<>(PackageColor.class);
		for (PackageColor colour : PackageColor.values()) {
			perColour.put(colour, colourCounts[colour.ordinal()]);
		}
		return Collections.unmodifiableMap(perColour);
	}

	/** @return from creation to completion, over the completed packages; empty while there are none */
	public OptionalDouble averageLeadTimeSeconds() {
		return completedPackages == 0 ? OptionalDouble.empty()
				: OptionalDouble.of(completedLeadMicros / 1e6 / completedPackages);
	}

	/** @return N per hour of T, the configured duration (SRS Table 4.3) */
	public double realThroughputPerHour() {
		return parcels.size() * 60.0 / parameters.durationMinutes();
	}

	/** @return the packages created last, at most the given number of them, in the order of creation */
	public List<PackageView> latestPackages(int count) {
		return parcels.subList(Math.max(0, parcels.size() - count), parcels.size()).stream()
				.map(Parcel::view)
				.toList();
	}

	/** @return every package created so far, in the order of creation */
	public List<PackageView> packages() {
		return parcels.stream().map(Parcel::view).toList();
	}

	/** @return the results at the time reached */
	public RunResults results() {
		int generated = parcels.size();
		int minutes = parameters.durationMinutes();
		long expected = parameters.expectedPackages();

		Map<PackageColor, Integer> perColour = new EnumMap<>(PackageColor.class);
		for (PackageColor colour : PackageColor.values()) {
			perColour.put(colour, 0);
		}
		List<Integer> perHour = new ArrayList<>();
		int completed = 0;
		long leadMicros = 0;
		for (Parcel parcel : parcels) {
			perColour.merge(parcel.colour, 1, Integer::sum);
			int hour = (int) (parcel.createdMicros / MICROS_PER_HOUR);
			while (perHour.size() <= hour) {
				perHour.add(0);
			}
			perHour.set(hour, perHour.get(hour) + 1);
			if (parcel.completedMicros != null) {
				completed++;
				leadMicros += parcel.completedMicros - parcel.createdMicros;
			}
		}

		List<RunResults.MachineResult> machines = Arrays.stream(Machine.values())
				.map(machine -> new RunResults.MachineResult(machine, energy.machineWh(machine),
						processedSteps[machine.ordinal()], overheatingCounters[machine.ordinal()]))
				.toList();
		return new RunResults(expected, generated, completed, Collections.unmodifiableMap(perColour),
				expected * 60 / minutes, realThroughputPerHour(),
				minutes / Math.max(expected, 1), (double) minutes / Math.max(generated, 1),
				List.copyOf(perHour),
				completed == 0 ? OptionalDouble.empty() : OptionalDouble.of(leadMicros / 1e6 / completed),
				machines, energy.totalWh(), energy.totalWh() / Math.max(generated, 1),
				energy.perHourWh(), energy.perMinuteWh());
	}

	/** @return the earliest time, from now on, at which something is due */
	private long nextInstant() {
		long next = nextCooling;
		for (int i = 0; i < MACHINES; i++) {
			next = Math.min(next, Math.min(activityEnds[i], thermalPhaseEnds[i]));
		}
		// A package that is due while the sorting line is occupied needs no time of its
		// own: it is created in the instant at which a transfer empties the line.
		if (held[Machine.SORTING_LINE_01.ordinal()] == null && creationDue() >= now) {
			next = Math.min(next, creationDue());
		}
		return next;
	}

	private long creationDue() {
		return parcels.isEmpty() ? 0
				: parcels.get(parcels.size() - 1).createdMicros + parameters.generationIntervalMicros();
	}

	private void passTime(long to) {
		int[] watts = new int[MACHINES];
		for (int i = 0; i < MACHINES; i++) {
			watts[i] = power(i);
		}
		energy.add(now, to, watts);
		now = to;
	}

	private int power(int machine) {
		return switch (thermalPhases[machine]) {
			case OVERHEATED -> 0;
			case RESTARTING -> ModelConstants.RESTART_ENERGY_USAGE;
			case NONE -> states[machine].isActivity() ? ModelConstants.ACTIVE_ENERGY_USAGE
					: ModelConstants.IDLE_ENERGY_USAGE;
		};
	}

	/** Everything that happens at the time reached, in the order of PLAN.md I-11. */
	private void runInstant() {
		for (Machine machine : Machine.values()) {
			// A machine in a thermal phase has no activity under way.
			if (thermalPhaseEnds[machine.ordinal()] == now) {
				endThermalPhase(machine);
			} else if (activityEnds[machine.ordinal()] == now) {
				finishActivity(machine);
			}
		}
		if (now == nextCooling) {
			cool();
		}
		// Ends, because every "when" exit and every receipt starts an activity or a wait
		// that only time or another of these can end.
		boolean changed;
		do {
			changed = createPackage();
			for (TransferEdge edge : TransferEdge.values()) {
				changed |= transfer(edge);
			}
			for (Machine machine : Machine.values()) {
				changed |= takeWhenExit(machine);
			}
		} while (changed);
	}

	private void finishActivity(Machine machine) {
		int i = machine.ordinal();
		ModelState activity = states[i];
		ModelState next = ModelRules.afterActivity(activity, held[i] == null ? null : held[i].colour);
		if (ModelRules.completesPackage(activity)) {
			held[i].completedMicros = now;
			completedLeadMicros += now - held[i].createdMicros;
			held[i] = null;
			completedPackages++;
		}
		enter(machine, next);
	}

	private void cool() {
		for (int i = 0; i < MACHINES; i++) {
			heatLevels[i] = Math.max(0, heatLevels[i] - 1);
		}
		nextCooling += COOLING_INTERVAL_MICROS;
	}

	/**
	 * A package that arrived by transfer raises the heat level; above the threshold
	 * the machine overheats at once (MOD-5, MOD-6, PLAN.md I-9).
	 */
	private void heat(Machine machine) {
		int i = machine.ordinal();
		if (++heatLevels[i] <= ModelConstants.HEAT_THRESHOLD) {
			return;
		}
		heatLevels[i] = 0;
		overheatingCounters[i]++;
		startThermalPhase(machine, ThermalPhase.OVERHEATED, ModelConstants.OVERHEAT_TIMEOUT);
	}

	private void startThermalPhase(Machine machine, ThermalPhase phase, int milliseconds) {
		int i = machine.ordinal();
		thermalPhases[i] = phase;
		thermalPhaseEnds[i] = now
				+ ModelState.divided(milliseconds * 1_000L, parameters.multiplierTenths(machine));
	}

	private void endThermalPhase(Machine machine) {
		int i = machine.ordinal();
		if (thermalPhases[i] == ThermalPhase.OVERHEATED) {
			startThermalPhase(machine, ThermalPhase.RESTARTING, ModelConstants.RESTART_TIME);
			return;
		}
		thermalPhases[i] = ThermalPhase.NONE;
		thermalPhaseEnds[i] = NEVER;
		// The state taken up on receipt begins now, with its full duration.
		enter(machine, states[i]);
	}

	private boolean createPackage() {
		int sortingLine = Machine.SORTING_LINE_01.ordinal();
		if (held[sortingLine] != null || now < creationDue()) {
			return false;
		}
		PackageColor[] colours = PackageColor.values();
		Parcel parcel = new Parcel(parcels.size(), colours[random.nextInt(colours.length)], now);
		parcels.add(parcel);
		colourCounts[parcel.colour.ordinal()]++;
		// A new package is no transfer, so it brings no heat.
		receive(Machine.SORTING_LINE_01, parcel, false);
		return true;
	}

	private boolean transfer(TransferEdge edge) {
		int source = edge.source().ordinal();
		int target = edge.target().ordinal();
		if (!edge.leaves(states[source]) || held[source] == null
				|| !edge.arrives(states[target]) || held[target] != null) {
			return false;
		}
		Parcel parcel = held[source];
		held[source] = null;
		parcel.position++;
		receive(edge.target(), parcel, true);
		enter(edge.source(), ModelRules.onEject(states[source]).orElseThrow());
		return true;
	}

	private void receive(Machine machine, Parcel parcel, boolean byTransfer) {
		int i = machine.ordinal();
		ModelState next = ModelRules.onReceive(states[i])
				.orElseThrow(() -> new IllegalStateException(states[i] + " cannot receive a package"));
		held[i] = parcel;
		processedSteps[i]++;
		int events = overheatingCounters[i];
		if (byTransfer) {
			heat(machine);
		}
		enter(machine, next);
		if (overheatingCounters[i] > events) {
			listener.overheated(machine, now);
		}
	}

	private boolean takeWhenExit(Machine machine) {
		// While it overheats and restarts, a machine takes no exit.
		if (thermalPhases[machine.ordinal()] != ThermalPhase.NONE) {
			return false;
		}
		return ModelRules.whenExit(states[machine.ordinal()], other -> states[other.ordinal()])
				.map(next -> {
					enter(machine, next);
					return true;
				})
				.orElse(false);
	}

	private void enter(Machine machine, ModelState state) {
		int i = machine.ordinal();
		states[i] = state;
		// Others see the state at once; its time runs only outside a thermal phase.
		boolean timed = state.isActivity() && thermalPhases[i] == ThermalPhase.NONE;
		activityEnds[i] = timed ? now + state.durationMicros(parameters.multiplierTenths(machine)) : NEVER;
	}
}
