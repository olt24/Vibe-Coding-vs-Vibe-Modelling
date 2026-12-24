package ftdt.sim;

import ftdt.Colour;
import ftdt.MachineState;
import ftdt.ingest.MachineCatalog;
import jsweet.lang.Erased;

import java.util.ArrayList;
import java.util.Collections;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;

/**
 * Simulates one run of the line (SRS Chapter 4). The caller advances simulated time, so the results
 * do not depend on how fast that happens. Time is in milliseconds since the start of the run.
 *
 * <p>At one instant, first the heat levels cool if it is time to, then the activities and the phases
 * of overheating that are due end, in process order. Then, until nothing changes: a package is created
 * if due, packages move along the edges E1 to E6 in this order, and "when" exits are taken machine by
 * machine in process order.
 *
 * <p>A machine that overheats (MOD-6) is already in the state it entered with the package; only that
 * state's timer or "when" exits wait until the overheating is over.
 *
 * <p>The run ends at its duration: nothing happens at that instant or later (MOD-10).
 *
 * <p>Not safe for use by several threads at once.
 */
@Erased
public final class SimulationEngine {

  private static final long NEVER = Long.MAX_VALUE;
  private static final double MILLIS_PER_HOUR = 3_600_000.0;
  private static final List<Colour> COLOURS = List.of(Colour.RED, Colour.BLUE, Colour.WHITE);

  /** What keeps a machine from working after it overheated. */
  private enum Phase {
    NONE,
    OVERHEATED,
    RESTARTING
  }

  /** One machine during the run. */
  private static final class Machine {
    private final MachineModel model;
    private final double multiplier;
    private MachineModel.State state;
    private long activityEnd = NEVER;
    private Package held;
    private int processedSteps;
    private int heat;
    private int overheatings;
    private Phase phase = Phase.NONE;
    private long phaseEnd = NEVER;
    /** Energy in watt milliseconds up to {@code since}. */
    private double energy;
    private long since;

    private Machine(MachineModel model, double multiplier) {
      this.model = model;
      this.multiplier = multiplier;
      this.state = model.initial();
    }

    private double power() {
      return switch (phase) {
        case OVERHEATED -> 0;
        case RESTARTING -> SimConstants.RESTART_ENERGY_USAGE;
        case NONE -> state.isActivity() ? SimConstants.ACTIVE_ENERGY_USAGE : SimConstants.IDLE_ENERGY_USAGE;
      };
    }
  }

  private final long duration;
  private final long creationInterval;
  private final SharedRandom random;
  /** By name, in process order. */
  private final Map<String, Machine> machines = new LinkedHashMap<>();
  private final Machine sortingLine;
  private final List<Package> packages = new ArrayList<>();
  private final List<OverheatingEvent> overheatingEvents = new ArrayList<>();
  private final EnergyHistory history = new EnergyHistory();

  private long nextCooling = SimConstants.COOLING_INTERVAL_MS;
  private long now;
  private long nextCreation;
  private boolean started;
  private boolean ended;

  /**
   * @param durationMs      the simulated duration T
   * @param intervalMinutes the package generation interval g in simulated minutes
   * @param multipliers     the power multiplier of each machine, in process order
   */
  public SimulationEngine(long durationMs, double intervalMinutes, List<Double> multipliers, SharedRandom random) {
    if (durationMs <= 0 || !(intervalMinutes > 0)) {
      throw new IllegalArgumentException(
          "Duration and interval must be positive: " + durationMs + ", " + intervalMinutes);
    }
    List<String> names = MachineCatalog.machineNames();
    if (multipliers.size() != names.size() || multipliers.stream().anyMatch(m -> m == null || !(m > 0))) {
      throw new IllegalArgumentException("One positive multiplier per machine is needed: " + multipliers);
    }
    this.duration = durationMs;
    this.creationInterval = Math.max(1, Math.round(intervalMinutes * 60_000));
    this.random = Objects.requireNonNull(random, "random");
    for (MachineModel model : MachineModel.MACHINES) {
      machines.put(model.machine(), new Machine(model, multipliers.get(names.indexOf(model.machine()))));
    }
    this.sortingLine = machines.get("SortingLine01");
  }

  /**
   * Advances the run to the given simulated time, processing everything that happens up to and
   * including it, but nothing at or after the end of the run. Does nothing once the run has ended.
   *
   * @throws IllegalArgumentException if the time lies in the past
   */
  public void advanceTo(long simMs) {
    if (ended) {
      return;
    }
    if (simMs < now) {
      throw new IllegalArgumentException("Simulated time cannot go back from " + now + " to " + simMs);
    }
    for (long next = nextEvent(); next <= simMs && next < duration; next = nextEvent()) {
      // powers only change at events, so the marks up to the next one are exact
      markEnergy(next);
      now = next;
      started = true;
      processInstant();
    }
    long reached = Math.min(simMs, duration);
    markEnergy(reached);
    now = reached;
    ended = now == duration;
  }

  /** Ends the run at the current time (MOD-10). */
  public void finish() {
    ended = true;
  }

  /** Notes the total energy at every full minute up to the given time. */
  private void markEnergy(long time) {
    while (history.nextMark() <= time) {
      history.mark(totalEnergyWhAt(history.nextMark()));
    }
  }

  private double totalEnergyWhAt(long time) {
    double total = 0;
    for (Machine machine : machines.values()) {
      total += energyAt(machine, time);
    }
    return total / MILLIS_PER_HOUR;
  }

  /** In watt milliseconds, for a time not before the machine's last change of power. */
  private static double energyAt(Machine machine, long time) {
    return machine.energy + machine.power() * (time - machine.since);
  }

  private long nextEvent() {
    if (!started) {
      return 0;
    }
    // a creation that is overdue waits for the sorting line, not for a time
    long next = Math.min(nextCooling, nextCreation > now ? nextCreation : NEVER);
    for (Machine machine : machines.values()) {
      next = Math.min(next, Math.min(machine.activityEnd, machine.phaseEnd));
    }
    return next;
  }

  private void processInstant() {
    if (now == nextCooling) {
      cool();
    }
    for (Machine machine : machines.values()) {
      if (machine.phaseEnd == now) {
        endPhase(machine);
      } else if (machine.activityEnd == now) {
        endActivity(machine);
      }
    }
    boolean changed = true;
    while (changed) {
      changed = createPackage();
      for (MachineModel.Edge edge : MachineModel.EDGES) {
        changed |= transfer(edge);
      }
      for (Machine machine : machines.values()) {
        changed |= takeWhenExit(machine);
      }
    }
  }

  private void endActivity(Machine machine) {
    MachineModel.State finished = machine.state;
    String next = finished.next();
    if (finished.nextByColour()) {
      String colour = machine.held.colour().name();
      next = "WaitingOutgoing" + colour.charAt(0) + colour.substring(1).toLowerCase(Locale.ROOT);
    }
    if (finished.completes()) {
      machine.held.completed(now);
      machine.held = null;
    }
    enter(machine, next);
  }

  private boolean createPackage() {
    if (now < nextCreation || sortingLine.held != null) {
      return false;
    }
    Package created = new Package(packages.size(), COLOURS.get(random.nextInt(COLOURS.size())), now);
    packages.add(created);
    nextCreation = now + creationInterval;
    receive(sortingLine, created);
    return true;
  }

  private boolean transfer(MachineModel.Edge edge) {
    Machine source = machines.get(edge.from());
    Machine target = machines.get(edge.to());
    if (source.held == null || !edge.fromStates().contains(source.state.name())
        || target.held != null || !target.state.name().equals(edge.toState())) {
      return false;
    }
    Package moved = source.held;
    source.held = null;
    moved.transferred();
    receive(target, moved);
    heat(target);
    if (source.state.onEject() != null) {
      enter(source, source.state.onEject());
    }
    return true;
  }

  private void receive(Machine machine, Package arriving) {
    machine.held = arriving;
    machine.processedSteps++;
    enter(machine, machine.state.onReceive());
  }

  /** A package received by transfer heats the machine up (MOD-5). */
  private void heat(Machine machine) {
    machine.heat++;
    if (machine.heat > SimConstants.HEAT_THRESHOLD) {
      machine.heat = 0;
      machine.overheatings++;
      overheatingEvents.add(new OverheatingEvent(machine.model.machine(), now));
      startPhase(machine, Phase.OVERHEATED, SimConstants.OVERHEAT_TIMEOUT);
      // the timer of the state just entered starts after the overheating
      machine.activityEnd = NEVER;
    }
  }

  private void cool() {
    for (Machine machine : machines.values()) {
      machine.heat = Math.max(0, machine.heat - 1);
    }
    nextCooling += SimConstants.COOLING_INTERVAL_MS;
  }

  private void startPhase(Machine machine, Phase phase, long durationAtNormalSpeed) {
    accrue(machine);
    machine.phase = phase;
    machine.phaseEnd = now + Math.max(1, Math.round(durationAtNormalSpeed / machine.multiplier));
  }

  private void endPhase(Machine machine) {
    if (machine.phase == Phase.OVERHEATED) {
      startPhase(machine, Phase.RESTARTING, SimConstants.RESTART_TIME);
      return;
    }
    accrue(machine);
    machine.phase = Phase.NONE;
    machine.phaseEnd = NEVER;
    startTimer(machine);
  }

  private boolean takeWhenExit(Machine machine) {
    if (machine.phase != Phase.NONE) {
      return false;
    }
    for (MachineModel.When exit : machine.state.whens()) {
      if (exit.condition().test((name, state) -> machines.get(name).state.name().equals(state))) {
        enter(machine, exit.target());
        return true;
      }
    }
    return false;
  }

  /** Adds the energy used since the last change of the machine's power. */
  private void accrue(Machine machine) {
    machine.energy += machine.power() * (now - machine.since);
    machine.since = now;
  }

  private void enter(Machine machine, String state) {
    accrue(machine);
    machine.state = machine.model.state(state);
    startTimer(machine);
  }

  private void startTimer(Machine machine) {
    machine.activityEnd = machine.state.isActivity()
        ? now + Math.max(1, Math.round(machine.state.seconds() * 1000 / machine.multiplier))
        : NEVER;
  }

  private Machine machine(String name) {
    Machine machine = machines.get(name);
    if (machine == null) {
      throw new IllegalArgumentException("There is no machine " + name);
    }
    return machine;
  }

  /** The current simulated time. */
  public long now() {
    return now;
  }

  public long duration() {
    return duration;
  }

  /** The package generation interval g in simulated milliseconds. */
  public long creationInterval() {
    return creationInterval;
  }

  public boolean isEnded() {
    return ended;
  }

  /** The name of the state of Table 4.2 the machine is in. */
  public String stateName(String machine) {
    return machine(machine).state.name();
  }

  /** The state a simulated twin of the machine shows (MOD-9). */
  public MachineState state(String machine) {
    Machine m = machine(machine);
    if (m.phase != Phase.NONE) {
      return MachineState.OVERHEATED;
    }
    return m.state.isActivity() ? MachineState.RUNNING : MachineState.IDLE;
  }

  /** How many packages have heated the machine and not yet cooled off. */
  public int heatLevel(String machine) {
    return machine(machine).heat;
  }

  /** How often the machine has overheated. */
  public int overheatingCounter(String machine) {
    return machine(machine).overheatings;
  }

  /** All overheating events so far, in the order in which they happened. */
  public List<OverheatingEvent> overheatingEvents() {
    return Collections.unmodifiableList(overheatingEvents);
  }

  public Optional<Package> packageAt(String machine) {
    return Optional.ofNullable(machine(machine).held);
  }

  /** All packages created so far, by ID. */
  public List<Package> packages() {
    return Collections.unmodifiableList(packages);
  }

  public int completedPackages() {
    return (int) packages.stream().filter(Package::isCompleted).count();
  }

  /** The number of created packages of each of the three colours. */
  public Map<Colour, Integer> packagesPerColour() {
    Map<Colour, Integer> counts = new EnumMap<>(Colour.class);
    COLOURS.forEach(colour -> counts.put(colour, 0));
    packages.forEach(p -> counts.merge(p.colour(), 1, Integer::sum));
    return counts;
  }

  /** The energy the machine has used up to the current time, in Wh. */
  public double energyWh(String machine) {
    return energyAt(machine(machine), now) / MILLIS_PER_HOUR;
  }

  public double totalEnergyWh() {
    return totalEnergyWhAt(now);
  }

  /** The energy of each simulated hour up to now in Wh, a partial last hour included. */
  public List<Double> energySeriesPerHour() {
    return history.perHour(now, totalEnergyWh());
  }

  /** The energy of each of the most recent 300 simulated minutes in Wh, a partial last one included. */
  public List<Double> energySeriesPerRecentMinute() {
    return history.perMinute(now, totalEnergyWh());
  }

  /** How many packages the machine has received, by transfer or by creation. */
  public int processedSteps(String machine) {
    return machine(machine).processedSteps;
  }
}
