/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * The deterministic model of the production line (SRS Chapter 4, MOD-1 to MOD-4 and MOD-7 to
 * MOD-10): six state machines that pass packages along six transfer edges. Simulated time is a
 * {@code long} in milliseconds, so results do not depend on how fast the engine is driven.
 *
 * <p><b>Instants.</b> {@link #advanceTo(long)} processes the events strictly before the given
 * time and counts energy up to it; events at exactly that time are processed by the next call.
 * This is how a run of T minutes ends at T without creating or moving anything at T (MOD-10;
 * AC-2 needs exactly one generated package for T = 5 min and g = 5 min).
 *
 * <p>At one instant the engine first takes the due timers in process order, and then repeats
 * until nothing changes: package creation, the transfers E1 to E6 in order, and the "when" exits
 * machine by machine in process order.
 *
 * <p>Heat (MOD-5) and overheating (MOD-6): a package received by transfer adds 1 to a heat level,
 * every {@link SimConstants#COOLING_INTERVAL_MS} every level drops by 1, and a level above
 * {@link SimConstants#HEAT_THRESHOLD} makes the machine overheat. Cooling is processed first at
 * its instant. Not thread-safe: one thread drives and reads an engine.
 */
@jsweet.lang.Erased
public final class SimulationEngine {

  private static final long NO_TIMER = Long.MAX_VALUE;
  private static final double MS_PER_HOUR = 3_600_000.0;
  private static final long MINUTE_MS = 60_000L;

  private final int machineCount = MachineModel.machineCount();
  private final double[] multipliers;
  private final long creationIntervalMs;
  private final SharedRandom random;

  private final int[] state = new int[machineCount];
  private final long[] timerEnd = new long[machineCount];
  private final LinePackage[] held = new LinePackage[machineCount];
  private final double[] energyWattMs = new double[machineCount];
  private final int[] processedSteps = new int[machineCount];
  private final int[] heat = new int[machineCount];
  private final int[] overheatCount = new int[machineCount];
  /** 0 = normal, 1 = overheated (0 W), 2 = restart (RESTART_ENERGY_USAGE). */
  private final int[] phase = new int[machineCount];
  private final long[] phaseEnd = new long[machineCount];
  private final List<OverheatingEvent> events = new ArrayList<>();
  private final List<OverheatingEvent> eventsView = Collections.unmodifiableList(events);
  /** The cumulative total energy in Wh at every full simulated minute; index 0 is 0 Wh. */
  private double[] minuteTotals = new double[64];
  private int recordedMinutes;
  private final List<LinePackage> packages = new ArrayList<>();
  private final List<LinePackage> packagesView = Collections.unmodifiableList(packages);

  /** The instant being processed. */
  private long now;
  /** The last instant that was processed, -1 before the first. */
  private long lastInstant = -1;
  /** The time energy has been counted up to, and the time the engine was advanced to. */
  private long accountedUntil;
  private long nextCreationMs;
  private long nextCoolingMs = SimConstants.COOLING_INTERVAL_MS;
  private boolean finished;

  /**
   * Creates an engine in the initial state at simulated time 0.
   *
   * @param packageGenerationIntervalMinutes g, the interval between package creations in minutes
   * @param machinePowerMultipliers the six multipliers m in process order
   * @param random the generator for package colours
   */
  public SimulationEngine(double packageGenerationIntervalMinutes,
      List<Double> machinePowerMultipliers, SharedRandom random) {
    if (packageGenerationIntervalMinutes <= 0) {
      throw new IllegalArgumentException("The package generation interval must be positive");
    }
    if (machinePowerMultipliers == null || machinePowerMultipliers.size() != machineCount) {
      throw new IllegalArgumentException("Exactly " + machineCount + " multipliers are required");
    }
    if (random == null) {
      throw new IllegalArgumentException("A random generator is required");
    }
    this.multipliers = new double[machineCount];
    for (int i = 0; i < machineCount; i++) {
      Double multiplier = machinePowerMultipliers.get(i);
      if (multiplier == null || multiplier <= 0) {
        throw new IllegalArgumentException("Multiplier " + i + " must be positive");
      }
      multipliers[i] = multiplier;
    }
    this.creationIntervalMs = Math.round(packageGenerationIntervalMinutes * 60_000.0);
    this.random = random;
    for (int i = 0; i < machineCount; i++) {
      state[i] = MachineModel.machine(i).getInitialState();
      timerEnd[i] = NO_TIMER;
    }
  }

  // --- driving the engine ---------------------------------------------------------------------

  /**
   * Advances the simulation to the given time: processes every event strictly before it and
   * counts energy up to it. Does nothing once the run is finished.
   *
   * @throws IllegalArgumentException if the time lies before the time advanced to so far
   */
  public void advanceTo(long simMs) {
    if (finished) {
      return;
    }
    if (simMs < accountedUntil) {
      throw new IllegalArgumentException("Cannot advance back from " + accountedUntil + " to "
          + simMs);
    }
    while (true) {
      long next = nextEventTime();
      if (next >= simMs) {
        break;
      }
      accountEnergy(next);
      now = next;
      processInstant();
      lastInstant = next;
    }
    accountEnergy(simMs);
  }

  /** Ends the run: from now on nothing is created, moved or completed. */
  public void finish() {
    finished = true;
  }

  public boolean isFinished() {
    return finished;
  }

  /** The time the engine was advanced to, in simulated ms. */
  public long getTimeMs() {
    return accountedUntil;
  }

  private long nextEventTime() {
    long next = NO_TIMER;
    for (int i = 0; i < machineCount; i++) {
      if (timerEnd[i] < next) {
        next = timerEnd[i];
      }
    }
    for (int i = 0; i < machineCount; i++) {
      if (phase[i] > 0 && phaseEnd[i] < next) {
        next = phaseEnd[i];
      }
    }
    if (nextCoolingMs < next) {
      next = nextCoolingMs;
    }
    // a creation that is overdue (blocked) has no event of its own: a timer will free the line
    if (nextCreationMs > lastInstant && nextCreationMs < next) {
      next = nextCreationMs;
    }
    return next;
  }

  /**
   * Counts energy up to the given time, split at every full simulated minute, where the
   * cumulative total is recorded. Power times milliseconds are exact integers, so splitting
   * does not change any sum.
   */
  private void accountEnergy(long time) {
    while (accountedUntil < time) {
      long boundary = (accountedUntil / MINUTE_MS + 1) * MINUTE_MS;
      long upTo = Math.min(time, boundary);
      long span = upTo - accountedUntil;
      for (int i = 0; i < machineCount; i++) {
        energyWattMs[i] += power(i) * span;
      }
      accountedUntil = upTo;
      if (accountedUntil == boundary) {
        recordMinute();
      }
    }
  }

  private void recordMinute() {
    recordedMinutes++;
    if (recordedMinutes >= minuteTotals.length) {
      minuteTotals = java.util.Arrays.copyOf(minuteTotals, minuteTotals.length * 2);
    }
    minuteTotals[recordedMinutes] = getTotalEnergyWh();
  }

  /** Power of a machine in W: 0 when overheated, restart power while restarting. */
  private double power(int machine) {
    if (phase[machine] == 1) {
      return 0.0;
    }
    if (phase[machine] == 2) {
      return SimConstants.RESTART_ENERGY_USAGE;
    }
    return currentState(machine).isActivity() ? SimConstants.ACTIVE_ENERGY_USAGE
        : SimConstants.IDLE_ENERGY_USAGE;
  }

  private MachineModel.StateDef currentState(int machine) {
    return MachineModel.machine(machine).getStates().get(state[machine]);
  }

  // --- one instant ----------------------------------------------------------------------------

  private void processInstant() {
    // cooling comes first at its instant (MOD-5)
    while (now >= nextCoolingMs) {
      for (int i = 0; i < machineCount; i++) {
        if (heat[i] > 0) {
          heat[i]--;
        }
      }
      nextCoolingMs += SimConstants.COOLING_INTERVAL_MS;
    }
    for (int i = 0; i < machineCount; i++) {
      if (phase[i] > 0 && phaseEnd[i] <= now) {
        nextPhase(i);
      }
      if (timerEnd[i] <= now) {
        fireTimer(i);
      }
    }
    boolean changed;
    do {
      changed = tryCreate();
      for (MachineModel.Edge edge : MachineModel.edges()) {
        changed |= tryTransfer(edge);
      }
      for (int i = 0; i < machineCount; i++) {
        changed |= tryWhenExit(i);
      }
    } while (changed);
  }

  /** The end of the overheated phase starts the restart, the end of the restart thaws. */
  private void nextPhase(int machine) {
    if (phase[machine] == 1) {
      phase[machine] = 2;
      phaseEnd[machine] = now + Math.round(SimConstants.RESTART_TIME / multipliers[machine]);
      return;
    }
    phase[machine] = 0;
    MachineModel.StateDef def = currentState(machine);
    if (def.isActivity()) {
      timerEnd[machine] = now + durationMs(machine, def);
    }
  }

  private void enter(int machine, int newState) {
    state[machine] = newState;
    MachineModel.StateDef def = currentState(machine);
    timerEnd[machine] = def.isActivity() ? now + durationMs(machine, def) : NO_TIMER;
  }

  private long durationMs(int machine, MachineModel.StateDef def) {
    return Math.round(def.getDurationSeconds() * 1000.0 / multipliers[machine]);
  }

  private void fireTimer(int machine) {
    MachineModel.StateDef def = currentState(machine);
    LinePackage carried = held[machine];
    if (def.isCompletesPackage()) {
      if (carried == null) {
        throw new IllegalStateException(MachineModel.machine(machine).getName()
            + " finished storing without a package");
      }
      carried.complete(now);
      held[machine] = null;
    }
    int target = def.getNext();
    if (target < 0 && carried != null) {
      target = def.getColourNext(carried.getColour());
    }
    if (target < 0) {
      throw new IllegalStateException(MachineModel.machine(machine).getName() + " state "
          + def.getName() + " has no exit after its duration");
    }
    enter(machine, target);
  }

  private boolean tryCreate() {
    if (now < nextCreationMs || held[0] != null) {
      return false;
    }
    LinePackage created = new LinePackage(packages.size(), random.nextColour(), now);
    packages.add(created);
    nextCreationMs = now + creationIntervalMs;
    receive(0, created, false);
    return true;
  }

  private boolean tryTransfer(MachineModel.Edge edge) {
    int from = edge.getFrom();
    int to = edge.getTo();
    if (held[from] == null || held[to] != null || state[to] != edge.getToState()
        || !edge.sourceStateMatches(state[from])) {
      return false;
    }
    LinePackage moved = held[from];
    held[from] = null;
    moved.addTransfer();
    receive(to, moved, true);
    int eject = currentState(from).getOnEject();
    if (eject >= 0) {
      enter(from, eject);
    }
    return true;
  }

  /**
   * The machine takes the package and its on-receive exit. A package received by transfer adds
   * heat; if the level exceeds the threshold the machine overheats at this instant (MOD-6).
   */
  private void receive(int machine, LinePackage received, boolean byTransfer) {
    held[machine] = received;
    received.setHolder(machine);
    processedSteps[machine]++;
    if (byTransfer) {
      heat[machine]++;
    }
    int target = currentState(machine).getOnReceive();
    if (target < 0) {
      throw new IllegalStateException(MachineModel.machine(machine).getName() + " state "
          + currentState(machine).getName() + " cannot receive a package");
    }
    enter(machine, target);
    if (byTransfer && heat[machine] > SimConstants.HEAT_THRESHOLD) {
      overheatCount[machine]++;
      events.add(new OverheatingEvent(machine, MachineModel.machine(machine).getName(), now));
      heat[machine] = 0;
      phase[machine] = 1;
      phaseEnd[machine] = now + Math.round(SimConstants.OVERHEAT_TIMEOUT / multipliers[machine]);
      // the entered state's timer starts only after the pause
      timerEnd[machine] = NO_TIMER;
    }
  }

  private boolean tryWhenExit(int machine) {
    if (phase[machine] > 0) {
      return false;
    }
    for (MachineModel.WhenExit exit : currentState(machine).getWhenExits()) {
      if (exit.holds(state)) {
        enter(machine, exit.getTarget());
        return true;
      }
    }
    return false;
  }

  // --- read-only view -------------------------------------------------------------------------

  public int getMachineCount() {
    return machineCount;
  }

  public String getMachineName(int machine) {
    return MachineModel.machine(machine).getName();
  }

  /** The index of the machine's current state in its state table. */
  public int getStateIndex(int machine) {
    return state[machine];
  }

  /** The name of the machine's current state (SRS Table 4.2). */
  public String getStateName(int machine) {
    return currentState(machine).getName();
  }

  /** The state shown for the machine: RUNNING during an activity, IDLE in a wait state. */
  public SimMachineState getTwinState(int machine) {
    if (phase[machine] > 0) {
      return SimMachineState.OVERHEATED;
    }
    return currentState(machine).isActivity() ? SimMachineState.RUNNING : SimMachineState.IDLE;
  }

  /** The heat level of the machine (SRS MOD-5). */
  public int getHeatLevel(int machine) {
    return heat[machine];
  }

  /** How often the machine has overheated so far. */
  public int getOverheatingCount(int machine) {
    return overheatCount[machine];
  }

  /** Whether the machine is in its overheated or restart phase. */
  public boolean isOverheated(int machine) {
    return phase[machine] > 0;
  }

  /** All overheating events in the order in which they occurred; the list cannot be changed. */
  public List<OverheatingEvent> getOverheatingEvents() {
    return eventsView;
  }

  /** The package the machine holds, or null. */
  public LinePackage getHeldPackage(int machine) {
    return held[machine];
  }

  /** All packages created so far in the order of their ids; the list cannot be changed. */
  public List<LinePackage> getPackages() {
    return packagesView;
  }

  /** The energy of the machine in Wh, counted up to the time advanced to. */
  public double getEnergyWh(int machine) {
    return energyWattMs[machine] / MS_PER_HOUR;
  }

  /** The number of full simulated minutes the engine has accounted for so far. */
  public int getRecordedMinutes() {
    return recordedMinutes;
  }

  /**
   * The cumulative total energy of all machines in Wh at the end of the given full simulated
   * minute; minute 0 is 0 Wh.
   *
   * @throws IllegalArgumentException if the minute is negative or not recorded yet
   */
  public double getTotalEnergyWhAtMinute(int minute) {
    if (minute < 0 || minute > recordedMinutes) {
      throw new IllegalArgumentException("Minute " + minute + " is not recorded; recorded: 0 to "
          + recordedMinutes);
    }
    return minuteTotals[minute];
  }

  /** The total energy of all machines in Wh. */
  public double getTotalEnergyWh() {
    double total = 0;
    for (int i = 0; i < machineCount; i++) {
      total += getEnergyWh(i);
    }
    return total;
  }

  /** Receives by transfer, plus the creations for the first machine (SortingLine01). */
  public int getProcessedSteps(int machine) {
    return processedSteps[machine];
  }

  public int getGeneratedPackages() {
    return packages.size();
  }

  public int getCompletedPackages() {
    int completed = 0;
    for (LinePackage candidate : packages) {
      if (candidate.isCompleted()) {
        completed++;
      }
    }
    return completed;
  }

  /** The number of generated packages of the colour. */
  public int getPackagesOfColour(PackageColour colour) {
    int count = 0;
    for (LinePackage candidate : packages) {
      if (candidate.getColour() == colour) {
        count++;
      }
    }
    return count;
  }
}
