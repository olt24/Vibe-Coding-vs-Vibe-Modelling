package ftdt.sim;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Discrete-event simulation of the production line (SRS chapter 4, MOD-1 to MOD-4 and MOD-7 to
 * MOD-10). Simulated time is a long in ms. {@link #advanceTo(long)} processes every event up to the
 * given time exactly, so the result does not depend on how the time is paced.
 *
 * <p>Order at one instant: due timers in process order; then, until nothing changes, package
 * creation, transfers E1 to E6 in order, and "when" exits machine by machine in process order.
 * Heat (MOD-5) and overheating (MOD-6) are included: cooling is processed first at its instants.
 */
@jsweet.lang.Erased
public final class SimulationEngine implements TwinSource {

  private static final int MACHINES = 6;
  private static final long NO_TIMER = Long.MAX_VALUE;
  private static final int SETTLE_GUARD = 10_000;
  private static final double MS_PER_HOUR = 3_600_000.0;

  private final long durationMs;
  private final long creationIntervalMs;
  private final double[] multipliers;
  private final SharedRandom random;

  private final MachineModel.State[] current = new MachineModel.State[MACHINES];
  private final Package[] held = new Package[MACHINES];
  private final long[] timerEnd = new long[MACHINES];
  private final double[] energyWattMs = new double[MACHINES];
  private final int[] processedSteps = new int[MACHINES];
  private final int[] heat = new int[MACHINES];
  private final int[] overheatingCounter = new int[MACHINES];
  /** 0 = normal, 1 = overheated at 0 W, 2 = restarting. */
  private final int[] phase = new int[MACHINES];
  private final long[] phaseEnd = new long[MACHINES];
  private final long[] restartMs = new long[MACHINES];
  private final List<OverheatingEvent> overheatingEvents = new ArrayList<>();
  private final long seriesIntervalMs;
  private final List<Double> seriesBoundaryWh = new ArrayList<>();
  private long nextSeriesBoundaryMs;
  private int completedCount;
  private long leadTimeSumMs;
  private final int[] colourCount = new int[PackageColour.values().length];
  private final List<Package> packages = new ArrayList<>();

  private long now;
  private long nextCreationMs;
  private boolean finished;

  /**
   * @param durationMs configured simulated duration T in ms; no package is created at or after it
   * @param creationIntervalMinutes g, simulated minutes between package creations
   * @param multipliers the six machine multipliers m in process order
   * @param random source of the package colours
   */
  public SimulationEngine(long durationMs, double creationIntervalMinutes,
      List<Double> multipliers, SharedRandom random) {
    if (multipliers == null || multipliers.size() != MACHINES) {
      throw new IllegalArgumentException("exactly six multipliers are needed");
    }
    if (creationIntervalMinutes <= 0) {
      throw new IllegalArgumentException("the creation interval must be positive");
    }
    this.durationMs = durationMs;
    this.creationIntervalMs = Math.round(creationIntervalMinutes * 60_000.0);
    this.multipliers = new double[MACHINES];
    for (int i = 0; i < MACHINES; i++) {
      double m = multipliers.get(i);
      if (m <= 0) {
        throw new IllegalArgumentException("multipliers must be positive");
      }
      this.multipliers[i] = m;
    }
    this.random = random;
    this.seriesIntervalMs = durationMs <= 300 * 60_000L ? 60_000L : 3_600_000L;
    this.nextSeriesBoundaryMs = seriesIntervalMs;
    for (int i = 0; i < MACHINES; i++) {
      MachineModel model = MachineModel.of(i);
      enter(i, model.state(model.initialState()), 0);
    }
    settle(0);
  }

  // ------------------------------------------------------------------ advancing

  /** Processes all events up to the simulated time (clamped to the duration). No effect after finish. */
  public void advanceTo(long simMs) {
    if (finished) {
      return;
    }
    long target = Math.min(simMs, durationMs);
    if (target <= now) {
      return;
    }
    while (true) {
      long next = nextEventTime();
      if (next > target) {
        break;
      }
      integrateTo(next);
      settle(next);
    }
    integrateTo(target);
  }

  /** Ends the run: from now on nothing is created, moved or integrated (MOD-10). */
  public void finish() {
    finished = true;
  }

  private long nextEventTime() {
    long next = NO_TIMER;
    for (int i = 0; i < MACHINES; i++) {
      if (timerEnd[i] < next) {
        next = timerEnd[i];
      }
    }
    for (int i = 0; i < MACHINES; i++) {
      if (phase[i] != 0 && phaseEnd[i] < next) {
        next = phaseEnd[i];
      }
    }
    long cooling = (now / SimConstants.COOLING_INTERVAL_MS + 1) * SimConstants.COOLING_INTERVAL_MS;
    if (cooling <= durationMs && cooling < next) {
      next = cooling;
    }
    if (nextCreationMs > now && nextCreationMs < durationMs && nextCreationMs < next) {
      next = nextCreationMs;
    }
    return next;
  }

  private void integrateTo(long time) {
    long span = time - now;
    if (span <= 0) {
      return;
    }
    double[] watts = new double[MACHINES];
    double totalWatt = 0;
    double totalBefore = 0;
    for (int i = 0; i < MACHINES; i++) {
      if (phase[i] == 1) {
        watts[i] = 0;
      } else if (phase[i] == 2) {
        watts[i] = SimConstants.RESTART_ENERGY_USAGE;
      } else {
        watts[i] = current[i].isTimed() ? SimConstants.ACTIVE_ENERGY_USAGE
            : SimConstants.IDLE_ENERGY_USAGE;
      }
      totalWatt += watts[i];
      totalBefore += energyWattMs[i];
    }
    // power is constant over the span, so a boundary inside it is interpolated exactly
    while (nextSeriesBoundaryMs <= time) {
      seriesBoundaryWh.add((totalBefore + totalWatt * (nextSeriesBoundaryMs - now)) / MS_PER_HOUR);
      nextSeriesBoundaryMs += seriesIntervalMs;
    }
    for (int i = 0; i < MACHINES; i++) {
      energyWattMs[i] += watts[i] * span;
    }
    now = time;
  }

  // ------------------------------------------------------------------ one instant

  private void settle(long t) {
    if (t > 0 && t % SimConstants.COOLING_INTERVAL_MS == 0) {
      for (int i = 0; i < MACHINES; i++) {
        if (heat[i] > 0) {
          heat[i]--;
        }
      }
    }
    for (int i = 0; i < MACHINES; i++) {
      if (phase[i] == 1 && phaseEnd[i] <= t) {
        phase[i] = 2;
        phaseEnd[i] += restartMs[i];
      }
      if (phase[i] == 2 && phaseEnd[i] <= t) {
        phase[i] = 0;
        if (current[i].isTimed()) {
          startTimer(i, t);
        }
      }
      if (timerEnd[i] <= t) {
        fireTimer(i, t);
      }
    }
    int guard = 0;
    boolean changed = true;
    while (changed) {
      if (++guard > SETTLE_GUARD) {
        throw new IllegalStateException("simulation does not settle at " + t + " ms");
      }
      changed = false;
      changed |= tryCreate(t);
      for (MachineModel.Edge edge : MachineModel.edges()) {
        changed |= tryTransfer(edge, t);
      }
      for (int i = 0; i < MACHINES; i++) {
        changed |= tryWhen(i, t);
      }
    }
  }

  private void fireTimer(int machine, long t) {
    MachineModel.State s = current[machine];
    timerEnd[machine] = NO_TIMER;
    if (s.completesPackage()) {
      Package p = held[machine];
      if (p != null) {
        p.complete(t);
        completedCount++;
        leadTimeSumMs += t - p.creationMs();
      }
      held[machine] = null;
    }
    String next = s.next();
    if (s.sortsByColour()) {
      next = "WaitingOutgoing" + colourSuffix(held[machine].colour());
    }
    enter(machine, MachineModel.of(machine).state(next), t);
  }

  private static String colourSuffix(PackageColour colour) {
    switch (colour) {
      case RED:
        return "Red";
      case BLUE:
        return "Blue";
      default:
        return "White";
    }
  }

  private boolean tryCreate(long t) {
    if (t < nextCreationMs || t >= durationMs || held[MachineModel.SORTING_LINE] != null) {
      return false;
    }
    Package p = new Package(packages.size(), random.nextColour(), t);
    packages.add(p);
    colourCount[p.colour().ordinal()]++;
    nextCreationMs = t + creationIntervalMs;
    receive(MachineModel.SORTING_LINE, p, t);
    return true;
  }

  private boolean tryTransfer(MachineModel.Edge edge, long t) {
    Package p = held[edge.from()];
    if (p == null || held[edge.to()] != null || phase[edge.from()] != 0
        || phase[edge.to()] != 0) {
      return false;
    }
    if (!edge.fromStates().contains(current[edge.from()].name())
        || !edge.toState().equals(current[edge.to()].name())) {
      return false;
    }
    held[edge.from()] = null;
    p.transferred();
    receive(edge.to(), p, t);
    processedSteps[edge.to()]++;
    heat[edge.to()]++;
    if (heat[edge.to()] > SimConstants.HEAT_THRESHOLD) {
      overheat(edge.to(), t);
    }
    String eject = current[edge.from()].onEject();
    if (eject != null) {
      enter(edge.from(), MachineModel.of(edge.from()).state(eject), t);
    }
    return true;
  }

  private void overheat(int machine, long t) {
    overheatingCounter[machine]++;
    overheatingEvents.add(new OverheatingEvent(machine, t));
    heat[machine] = 0;
    phase[machine] = 1;
    timerEnd[machine] = NO_TIMER;
    phaseEnd[machine] = t + Math.max(1L,
        Math.round(SimConstants.OVERHEAT_TIMEOUT / multipliers[machine]));
    restartMs[machine] = Math.max(1L, Math.round(SimConstants.RESTART_TIME / multipliers[machine]));
  }

  private void receive(int machine, Package p, long t) {
    held[machine] = p;
    String name = current[machine].onReceive();
    enter(machine, MachineModel.of(machine).state(name), t);
  }

  private boolean tryWhen(int machine, long t) {
    MachineModel.State s = current[machine];
    if (s.isTimed() || phase[machine] != 0) {
      return false;
    }
    for (MachineModel.When when : s.whens()) {
      boolean holds = true;
      for (MachineModel.Condition c : when.conditions()) {
        if (!c.holdsFor(current[c.machine()].name())) {
          holds = false;
          break;
        }
      }
      if (holds) {
        enter(machine, MachineModel.of(machine).state(when.target()), t);
        return true;
      }
    }
    return false;
  }

  private void enter(int machine, MachineModel.State state, long t) {
    current[machine] = state;
    if (state.isTimed() && phase[machine] == 0) {
      startTimer(machine, t);
    } else {
      timerEnd[machine] = NO_TIMER;
    }
  }

  private void startTimer(int machine, long t) {
    long length = Math.max(1L,
        Math.round(current[machine].durationSeconds() * 1000.0 / multipliers[machine]));
    timerEnd[machine] = t + length;
  }

  // ------------------------------------------------------------------ read-only accessors

  /** Simulated time reached in ms. */
  public long now() {
    return now;
  }

  public long durationMs() {
    return durationMs;
  }

  public boolean isFinished() {
    return finished;
  }

  /** Name of the machine's state in Table 4.2. */
  public String stateName(int machine) {
    return current[machine].name();
  }

  /** Twin state of the machine (MOD-9): RUNNING during an activity, IDLE in a wait state. */
  public TwinState twinState(int machine) {
    if (phase[machine] != 0) {
      return TwinState.OVERHEATED;
    }
    return current[machine].isTimed() ? TwinState.RUNNING : TwinState.IDLE;
  }

  /** The index of the machine that holds the package, or -1 if none does (not created or completed). */
  public int holderOf(Package p) {
    for (int i = 0; i < MACHINES; i++) {
      if (held[i] == p) {
        return i;
      }
    }
    return -1;
  }

  /** The package the machine holds, or null. */
  public Package heldPackage(int machine) {
    return held[machine];
  }

  /** All packages created so far, in creation order. */
  public List<Package> packages() {
    return Collections.unmodifiableList(packages);
  }

  public int generatedPackages() {
    return packages.size();
  }

  public int completedPackages() {
    return completedCount;
  }

  public int packagesOfColour(PackageColour colour) {
    return colourCount[colour.ordinal()];
  }

  /** Mean lead time of the completed packages in simulated seconds, 0 if none is completed. */
  public double averageLeadTimeSeconds() {
    return completedCount == 0 ? 0 : leadTimeSumMs / 1000.0 / completedCount;
  }

  /** Energy of the machine in Wh from time 0 to the simulated time reached. */
  public double energyWh(int machine) {
    return energyWattMs[machine] / MS_PER_HOUR;
  }

  public double totalEnergyWh() {
    double sum = 0;
    for (int i = 0; i < MACHINES; i++) {
      sum += energyWh(i);
    }
    return sum;
  }

  /** g in simulated ms as used for package creation. */
  public long creationIntervalMs() {
    return creationIntervalMs;
  }

  /** Length of one energy-series interval: 1 minute if T is at most 300 minutes, else 1 hour. */
  public long seriesIntervalMs() {
    return seriesIntervalMs;
  }

  /** Cumulative total energy in Wh at each series boundary reached so far. */
  public List<Double> seriesBoundaryWh() {
    return Collections.unmodifiableList(seriesBoundaryWh);
  }

  /** Heat level of the machine (MOD-5). */
  public int heatLevel(int machine) {
    return heat[machine];
  }

  /** Number of overheating events of the machine so far. */
  public int overheatingCounter(int machine) {
    return overheatingCounter[machine];
  }

  /** All overheating events so far in the order they happened. */
  public List<OverheatingEvent> overheatingEvents() {
    return Collections.unmodifiableList(overheatingEvents);
  }

  /** Packages received by transfer, plus packages created for SortingLine01. */
  public int processedSteps(int machine) {
    return processedSteps[machine] + (machine == MachineModel.SORTING_LINE ? packages.size() : 0);
  }
}
