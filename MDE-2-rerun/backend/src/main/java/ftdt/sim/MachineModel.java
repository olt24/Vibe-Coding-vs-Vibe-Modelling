package ftdt.sim;

import jsweet.lang.Erased;

import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Predicate;

/**
 * The state machines of the line (SRS Table 4.2) and the edges between them (Table 4.1), written as
 * data. Durations are simulated seconds at a power multiplier of 1.
 */
@Erased
public final class MachineModel {

  /** What a "when" exit may look at: the states of the machines. */
  public interface Line {
    boolean isIn(String machine, String state);

    /** Whether the machine is in one of the three WaitingOutgoing states of the sorting line. */
    default boolean isWaitingOutgoingSorted(String machine) {
      return SORTED.stream().anyMatch(state -> isIn(machine, state));
    }
  }

  /** An exit that is taken as soon as its condition holds. */
  public record When(Predicate<Line> condition, String target) {
  }

  /**
   * A state of a machine. A state with a duration is an activity, one without is a wait state.
   *
   * @param onReceive    the target when a package arrives, or null
   * @param onEject      the target when the package leaves, or null to stay
   * @param next         the target when the activity ends, or null
   * @param nextByColour the activity ends in the WaitingOutgoing state of the package's colour
   * @param completes    the end of the activity completes the package (MOD-8)
   * @param whens        the "when" exits in the order in which they are tried
   */
  public record State(String name, double seconds, String onReceive, String onEject, String next,
                      boolean nextByColour, boolean completes, List<When> whens) {

    public boolean isActivity() {
      return seconds > 0;
    }
  }

  /** A way a package moves from one machine to the next. */
  public record Edge(String name, String from, List<String> fromStates, String to, String toState) {
  }

  private static final String SL = "SortingLine01";
  private static final String VG2 = "VacuumGripper02";
  private static final String CB = "ConveyorBelt01";
  private static final String VG1 = "VacuumGripper01";
  private static final String MP = "MultiProcessing01";
  private static final String HB = "HighBay01";

  private static final List<String> SORTED =
      List.of("WaitingOutgoingRed", "WaitingOutgoingBlue", "WaitingOutgoingWhite");

  /** The condition under which VacuumGripper02 leaves P1 and P4. */
  private static final Predicate<Line> PACKAGE_COMING =
      line -> line.isIn(CB, "WaitingIncoming") && line.isWaitingOutgoingSorted(SL);

  /** The six machines in process order. */
  public static final List<MachineModel> MACHINES = List.of(
      new MachineModel(SL,
          receiving("WaitingIncoming", "Running"),
          new State("Running", 5.28, null, null, null, true, false, List.of()),
          receiving("WaitingOutgoingRed", "Running"),
          receiving("WaitingOutgoingBlue", "Running"),
          receiving("WaitingOutgoingWhite", "Running")),
      new MachineModel(VG2,
          waiting("P1", when(PACKAGE_COMING, "P1toP2")),
          activity("P1toP2", 12, "P2"),
          receiving("P2", "P2toP3"),
          activity("P2toP3", 16, "P3"),
          ejecting("P3", "P3toP4"),
          activity("P3toP4", 2, "P4"),
          waiting("P4", when(PACKAGE_COMING, "P4toP2")),
          activity("P4toP2", 3, "P2")),
      new MachineModel(CB,
          receiving("WaitingIncoming", "WaitingGripper"),
          waiting("WaitingGripper", when(line -> line.isIn(VG2, "P4"), "Running")),
          activity("Running", 3.68, "WaitingOutgoing"),
          ejecting("WaitingOutgoing", "WaitingIncoming")),
      new MachineModel(VG1,
          waiting("Idle",
              when(line -> line.isIn(CB, "Running") && line.isIn(MP, "WaitingIncoming"), "IdleToConveyor")),
          activity("IdleToConveyor", 7, "Conveyor"),
          receiving("Conveyor", "ConveyorToMultiIncoming"),
          activity("ConveyorToMultiIncoming", 5, "MultiIncoming"),
          ejecting("MultiIncoming", "MultiIncomingToIdle2"),
          activity("MultiIncomingToIdle2", 5, "Idle2"),
          waiting("Idle2", when(line -> line.isIn(MP, "WaitingOutgoing"), "Idle2ToIdle3")),
          activity("Idle2ToIdle3", 3, "Idle3"),
          waiting("Idle3",
              when(line -> line.isIn(MP, "WaitingOutgoing") && line.isIn(HB, "WaitingForGripperToLoad"),
                  "Idle3ToMultiOutgoing"),
              when(line -> line.isIn(CB, "WaitingOutgoing") && line.isIn(MP, "WaitingIncoming"),
                  "Idle3ToConveyor"),
              when(line -> line.isIn(CB, "Running") && line.isIn(MP, "WaitingIncoming"),
                  "IdleToConveyor")),
          activity("Idle3ToMultiOutgoing", 15, "MultiOutgoing"),
          receiving("MultiOutgoing", "MultiOutgoingToHighbay"),
          activity("MultiOutgoingToHighbay", 6, "Highbay"),
          ejecting("Highbay", "HighbayToIdle3"),
          activity("HighbayToIdle3", 3, "Idle3"),
          activity("Idle3ToConveyor", 2, "Conveyor")),
      new MachineModel(MP,
          receiving("WaitingIncoming", "WaitingGripper"),
          waiting("WaitingGripper", when(line -> line.isIn(VG1, "Idle2"), "Running")),
          activity("Running", 33, "WaitingOutgoing"),
          ejecting("WaitingOutgoing", "WaitingIncoming")),
      new MachineModel(HB,
          waiting("NotReadyToReceive",
              when(line -> line.isIn(VG1, "Idle3") && line.isIn(MP, "WaitingOutgoing"), "GettingReadyToReceive")),
          activity("GettingReadyToReceive", 32, "WaitingForGripperToLoad"),
          receiving("WaitingForGripperToLoad", "StoringPacket"),
          new State("StoringPacket", 32, null, null, "NotReadyToReceive", false, true, List.of())));

  /** The transfer edges of Table 4.1 in the order E1 to E6. */
  public static final List<Edge> EDGES = List.of(
      new Edge("E1", SL, SORTED, VG2, "P2"),
      new Edge("E2", VG2, List.of("P3"), CB, "WaitingIncoming"),
      new Edge("E3", CB, List.of("WaitingOutgoing"), VG1, "Conveyor"),
      new Edge("E4", VG1, List.of("MultiIncoming"), MP, "WaitingIncoming"),
      new Edge("E5", MP, List.of("WaitingOutgoing"), VG1, "MultiOutgoing"),
      new Edge("E6", VG1, List.of("Highbay"), HB, "WaitingForGripperToLoad"));

  private final String machine;
  private final State initial;
  private final Map<String, State> states = new LinkedHashMap<>();

  private MachineModel(String machine, State... all) {
    this.machine = machine;
    this.initial = all[0];
    for (State state : all) {
      states.put(state.name(), state);
    }
  }

  public String machine() {
    return machine;
  }

  public State initial() {
    return initial;
  }

  /** The states in the order of Table 4.2. */
  public List<State> states() {
    return List.copyOf(states.values());
  }

  public State state(String name) {
    State state = states.get(name);
    if (state == null) {
      throw new IllegalArgumentException(machine + " has no state " + name);
    }
    return state;
  }

  private static When when(Predicate<Line> condition, String target) {
    return new When(condition, target);
  }

  private static State activity(String name, double seconds, String next) {
    return new State(name, seconds, null, null, next, false, false, List.of());
  }

  private static State waiting(String name, When... whens) {
    return new State(name, 0, null, null, null, false, false, Arrays.asList(whens));
  }

  private static State receiving(String name, String target) {
    return new State(name, 0, target, null, null, false, false, List.of());
  }

  private static State ejecting(String name, String target) {
    return new State(name, 0, null, target, null, false, false, List.of());
  }
}
