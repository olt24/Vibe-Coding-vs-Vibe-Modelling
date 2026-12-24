package ftdt.sim;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * The six state machines of SRS Table 4.2 and the transfer edges of Table 4.1 as data. Machine
 * indices are the process order of Table 1.2 ({@link SimConstants#MACHINES}).
 */
@jsweet.lang.Erased
public final class MachineModel {

  public static final int SORTING_LINE = 0;
  public static final int VACUUM_GRIPPER_02 = 1;
  public static final int CONVEYOR_BELT = 2;
  public static final int VACUUM_GRIPPER_01 = 3;
  public static final int MULTI_PROCESSING = 4;
  public static final int HIGH_BAY = 5;

  /** "Machine is in one of these states" (or in a state starting with the given prefix). */
  public static final class Condition {
    private final int machine;
    private final List<String> states;
    private final boolean prefix;

    Condition(int machine, boolean prefix, String... states) {
      this.machine = machine;
      this.prefix = prefix;
      this.states = Collections.unmodifiableList(Arrays.asList(states));
    }

    public int machine() {
      return machine;
    }

    public boolean holdsFor(String stateName) {
      for (String s : states) {
        if (prefix ? stateName.startsWith(s) : stateName.equals(s)) {
          return true;
        }
      }
      return false;
    }
  }

  /** A "when" exit: all conditions must hold, then the machine enters the target state. */
  public static final class When {
    private final List<Condition> conditions;
    private final String target;

    When(String target, Condition... conditions) {
      this.target = target;
      this.conditions = Collections.unmodifiableList(Arrays.asList(conditions));
    }

    public List<Condition> conditions() {
      return conditions;
    }

    public String target() {
      return target;
    }
  }

  /** One state of a machine. */
  public static final class State {
    private final String name;
    private double durationSeconds = -1;
    private String next;
    private boolean sortsByColour;
    private boolean completesPackage;
    private String onReceive;
    private String onEject;
    private final List<When> whens = new ArrayList<>();

    State(String name) {
      this.name = name;
    }

    public String name() {
      return name;
    }

    /** True for an activity (a state with a duration). */
    public boolean isTimed() {
      return durationSeconds > 0;
    }

    /** Duration in simulated seconds at m = 1, or -1 for a wait state. */
    public double durationSeconds() {
      return durationSeconds;
    }

    /** State entered when the activity ends (null for wait states and for the sorting exit). */
    public String next() {
      return next;
    }

    public boolean sortsByColour() {
      return sortsByColour;
    }

    public boolean completesPackage() {
      return completesPackage;
    }

    /** State entered when a package is received, or null. */
    public String onReceive() {
      return onReceive;
    }

    /** State entered when the package is ejected, or null if the state stays. */
    public String onEject() {
      return onEject;
    }

    public List<When> whens() {
      return Collections.unmodifiableList(whens);
    }
  }

  /** A transfer edge of Table 4.1. */
  public static final class Edge {
    private final String name;
    private final int from;
    private final List<String> fromStates;
    private final int to;
    private final String toState;

    Edge(String name, int from, int to, String toState, String... fromStates) {
      this.name = name;
      this.from = from;
      this.to = to;
      this.toState = toState;
      this.fromStates = Collections.unmodifiableList(Arrays.asList(fromStates));
    }

    public String name() {
      return name;
    }

    public int from() {
      return from;
    }

    public int to() {
      return to;
    }

    public List<String> fromStates() {
      return fromStates;
    }

    public String toState() {
      return toState;
    }
  }

  private final String machineName;
  private final Map<String, State> states = new LinkedHashMap<>();
  private String initial;

  private MachineModel(String machineName) {
    this.machineName = machineName;
  }

  public String machineName() {
    return machineName;
  }

  public String initialState() {
    return initial;
  }

  public State state(String name) {
    State s = states.get(name);
    if (s == null) {
      throw new IllegalArgumentException("unknown state " + name + " of " + machineName);
    }
    return s;
  }

  /** All states in the order of Table 4.2. */
  public List<State> states() {
    return Collections.unmodifiableList(new ArrayList<>(states.values()));
  }

  // ------------------------------------------------------------------ builder helpers

  private State add(String name) {
    State s = new State(name);
    states.put(name, s);
    return s;
  }

  private State initial(String name) {
    initial = name;
    return add(name);
  }

  private MachineModel waitState(String name, String onReceive, String onEject) {
    State s = add(name);
    s.onReceive = onReceive;
    s.onEject = onEject;
    return this;
  }

  private MachineModel timed(String name, double seconds, String next) {
    State s = add(name);
    s.durationSeconds = seconds;
    s.next = next;
    return this;
  }

  private static Condition in(int machine, String... states) {
    return new Condition(machine, false, states);
  }

  private static Condition inPrefix(int machine, String prefix) {
    return new Condition(machine, true, prefix);
  }

  // ------------------------------------------------------------------ the tables

  private static final List<MachineModel> MODELS;
  private static final List<Edge> EDGES;

  static {
    List<MachineModel> models = new ArrayList<>();

    MachineModel sorting = new MachineModel("SortingLine01");
    sorting.initial("WaitingIncoming").onReceive = "Running";
    State running = sorting.add("Running");
    running.durationSeconds = 5.28;
    running.sortsByColour = true;
    sorting.waitState("WaitingOutgoingRed", "Running", null);
    sorting.waitState("WaitingOutgoingBlue", "Running", null);
    sorting.waitState("WaitingOutgoingWhite", "Running", null);
    models.add(sorting);

    MachineModel vg02 = new MachineModel("VacuumGripper02");
    When p1 = new When("P1toP2", in(CONVEYOR_BELT, "WaitingIncoming"),
        inPrefix(SORTING_LINE, "WaitingOutgoing"));
    vg02.initial("P1").whens.add(p1);
    vg02.timed("P1toP2", 12, "P2");
    vg02.waitState("P2", "P2toP3", null);
    vg02.timed("P2toP3", 16, "P3");
    vg02.waitState("P3", null, "P3toP4");
    vg02.timed("P3toP4", 2, "P4");
    vg02.add("P4").whens.add(new When("P4toP2", in(CONVEYOR_BELT, "WaitingIncoming"),
        inPrefix(SORTING_LINE, "WaitingOutgoing")));
    vg02.timed("P4toP2", 3, "P2");
    models.add(vg02);

    MachineModel belt = new MachineModel("ConveyorBelt01");
    belt.initial("WaitingIncoming").onReceive = "WaitingGripper";
    belt.add("WaitingGripper").whens.add(new When("Running", in(VACUUM_GRIPPER_02, "P4")));
    belt.timed("Running", 3.68, "WaitingOutgoing");
    belt.waitState("WaitingOutgoing", null, "WaitingIncoming");
    models.add(belt);

    MachineModel vg01 = new MachineModel("VacuumGripper01");
    vg01.initial("Idle").whens.add(new When("IdleToConveyor", in(CONVEYOR_BELT, "Running"),
        in(MULTI_PROCESSING, "WaitingIncoming")));
    vg01.timed("IdleToConveyor", 7, "Conveyor");
    vg01.waitState("Conveyor", "ConveyorToMultiIncoming", null);
    vg01.timed("ConveyorToMultiIncoming", 5, "MultiIncoming");
    vg01.waitState("MultiIncoming", null, "MultiIncomingToIdle2");
    vg01.timed("MultiIncomingToIdle2", 5, "Idle2");
    vg01.add("Idle2").whens.add(new When("Idle2ToIdle3",
        in(MULTI_PROCESSING, "WaitingOutgoing")));
    vg01.timed("Idle2ToIdle3", 3, "Idle3");
    State idle3 = vg01.add("Idle3");
    idle3.whens.add(new When("Idle3ToMultiOutgoing", in(MULTI_PROCESSING, "WaitingOutgoing"),
        in(HIGH_BAY, "WaitingForGripperToLoad")));
    idle3.whens.add(new When("Idle3ToConveyor", in(CONVEYOR_BELT, "WaitingOutgoing"),
        in(MULTI_PROCESSING, "WaitingIncoming")));
    idle3.whens.add(new When("IdleToConveyor", in(CONVEYOR_BELT, "Running"),
        in(MULTI_PROCESSING, "WaitingIncoming")));
    vg01.timed("Idle3ToMultiOutgoing", 15, "MultiOutgoing");
    vg01.waitState("MultiOutgoing", "MultiOutgoingToHighbay", null);
    vg01.timed("MultiOutgoingToHighbay", 6, "Highbay");
    vg01.waitState("Highbay", null, "HighbayToIdle3");
    vg01.timed("HighbayToIdle3", 3, "Idle3");
    vg01.timed("Idle3ToConveyor", 2, "Conveyor");
    models.add(vg01);

    MachineModel multi = new MachineModel("MultiProcessing01");
    multi.initial("WaitingIncoming").onReceive = "WaitingGripper";
    multi.add("WaitingGripper").whens.add(new When("Running", in(VACUUM_GRIPPER_01, "Idle2")));
    multi.timed("Running", 33, "WaitingOutgoing");
    multi.waitState("WaitingOutgoing", null, "WaitingIncoming");
    models.add(multi);

    MachineModel highBay = new MachineModel("HighBay01");
    highBay.initial("NotReadyToReceive").whens.add(new When("GettingReadyToReceive",
        in(VACUUM_GRIPPER_01, "Idle3"), in(MULTI_PROCESSING, "WaitingOutgoing")));
    highBay.timed("GettingReadyToReceive", 32, "WaitingForGripperToLoad");
    highBay.waitState("WaitingForGripperToLoad", "StoringPacket", null);
    highBay.timed("StoringPacket", 32, "NotReadyToReceive");
    highBay.state("StoringPacket").completesPackage = true;
    models.add(highBay);

    MODELS = Collections.unmodifiableList(models);

    List<Edge> edges = new ArrayList<>();
    edges.add(new Edge("E1", SORTING_LINE, VACUUM_GRIPPER_02, "P2",
        "WaitingOutgoingRed", "WaitingOutgoingBlue", "WaitingOutgoingWhite"));
    edges.add(new Edge("E2", VACUUM_GRIPPER_02, CONVEYOR_BELT, "WaitingIncoming", "P3"));
    edges.add(new Edge("E3", CONVEYOR_BELT, VACUUM_GRIPPER_01, "Conveyor", "WaitingOutgoing"));
    edges.add(new Edge("E4", VACUUM_GRIPPER_01, MULTI_PROCESSING, "WaitingIncoming",
        "MultiIncoming"));
    edges.add(new Edge("E5", MULTI_PROCESSING, VACUUM_GRIPPER_01, "MultiOutgoing",
        "WaitingOutgoing"));
    edges.add(new Edge("E6", VACUUM_GRIPPER_01, HIGH_BAY, "WaitingForGripperToLoad", "Highbay"));
    EDGES = Collections.unmodifiableList(edges);
  }

  /** The six machine models in process order. */
  public static List<MachineModel> all() {
    return MODELS;
  }

  public static MachineModel of(int machine) {
    return MODELS.get(machine);
  }

  /** The transfer edges E1 to E6 of Table 4.1 in order. */
  public static List<Edge> edges() {
    return EDGES;
  }
}
