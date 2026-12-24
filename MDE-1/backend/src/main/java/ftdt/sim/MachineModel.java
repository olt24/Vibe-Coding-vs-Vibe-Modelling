/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * The six state machines of SRS Table 4.2 and the six transfer edges of SRS Table 4.1 as data, in
 * process order (SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01,
 * MultiProcessing01, HighBay01). Durations are in simulated seconds at multiplier 1; a state
 * without a duration is a wait state. The tables are built once and never change.
 */
@jsweet.lang.Erased
public final class MachineModel {

  /** "Machine X is in one of these states", a condition of a "when" exit. */
  public static final class Condition {
    private final int machine;
    private final int[] states;

    private Condition(int machine, int[] states) {
      this.machine = machine;
      this.states = states;
    }

    public int getMachine() {
      return machine;
    }

    /** Whether the machine is in one of the states, given the current state of every machine. */
    public boolean holds(int[] currentStates) {
      for (int state : states) {
        if (currentStates[machine] == state) {
          return true;
        }
      }
      return false;
    }
  }

  /** A "when" exit: all conditions hold, then the machine goes to the target state. */
  public static final class WhenExit {
    private final List<Condition> conditions;
    private final int target;

    private WhenExit(List<Condition> conditions, int target) {
      this.conditions = Collections.unmodifiableList(conditions);
      this.target = target;
    }

    public List<Condition> getConditions() {
      return conditions;
    }

    public int getTarget() {
      return target;
    }

    public boolean holds(int[] currentStates) {
      for (Condition condition : conditions) {
        if (!condition.holds(currentStates)) {
          return false;
        }
      }
      return true;
    }
  }

  /** One state of a machine. Targets are indices into the same machine, -1 means none. */
  public static final class StateDef {
    private final String name;
    private final double durationSeconds;
    private final int onReceive;
    private final int onEject;
    private final int next;
    private final int[] colourNext;
    private final boolean completesPackage;
    private final List<WhenExit> whenExits;

    private StateDef(String name, double durationSeconds, int onReceive, int onEject, int next,
        int[] colourNext, boolean completesPackage, List<WhenExit> whenExits) {
      this.name = name;
      this.durationSeconds = durationSeconds;
      this.onReceive = onReceive;
      this.onEject = onEject;
      this.next = next;
      this.colourNext = colourNext;
      this.completesPackage = completesPackage;
      this.whenExits = Collections.unmodifiableList(whenExits);
    }

    public String getName() {
      return name;
    }

    /** The duration in simulated seconds at multiplier 1; 0 for a wait state. */
    public double getDurationSeconds() {
      return durationSeconds;
    }

    /** An activity has a duration, a wait state does not. */
    public boolean isActivity() {
      return durationSeconds > 0;
    }

    /** The state entered when the machine receives a package, or -1. */
    public int getOnReceive() {
      return onReceive;
    }

    /** The state entered when the machine ejects its package, or -1 (the state stays). */
    public int getOnEject() {
      return onEject;
    }

    /** The state entered when the duration is over, or -1. */
    public int getNext() {
      return next;
    }

    /** The state entered after the duration for a package of this colour, or -1. */
    public int getColourNext(PackageColour colour) {
      return colourNext == null ? -1 : colourNext[colour.ordinal()];
    }

    /** Whether the exit after the duration completes the package (MOD-8). */
    public boolean isCompletesPackage() {
      return completesPackage;
    }

    /** The "when" exits in the order in which they are tried. */
    public List<WhenExit> getWhenExits() {
      return whenExits;
    }
  }

  /** One machine with its states. */
  public static final class Machine {
    private final String name;
    private final List<StateDef> states;
    private final Map<String, Integer> indices;
    private final int initial;

    private Machine(String name, List<StateDef> states, int initial) {
      this.name = name;
      this.states = Collections.unmodifiableList(states);
      this.initial = initial;
      this.indices = new HashMap<>();
      for (int i = 0; i < states.size(); i++) {
        indices.put(states.get(i).getName(), i);
      }
    }

    public String getName() {
      return name;
    }

    public List<StateDef> getStates() {
      return states;
    }

    public int getInitialState() {
      return initial;
    }

    /** The index of the state with this name; throws if there is none. */
    public int indexOf(String stateName) {
      Integer index = indices.get(stateName);
      if (index == null) {
        throw new IllegalArgumentException(name + " has no state " + stateName);
      }
      return index;
    }
  }

  /** A transfer edge of Table 4.1. */
  public static final class Edge {
    private final String id;
    private final int from;
    private final int[] fromStates;
    private final int to;
    private final int toState;

    private Edge(String id, int from, int[] fromStates, int to, int toState) {
      this.id = id;
      this.from = from;
      this.fromStates = fromStates;
      this.to = to;
      this.toState = toState;
    }

    public String getId() {
      return id;
    }

    public int getFrom() {
      return from;
    }

    public int getTo() {
      return to;
    }

    public int getToState() {
      return toState;
    }

    /** Whether the source machine is in one of the source states of this edge. */
    public boolean sourceStateMatches(int state) {
      for (int candidate : fromStates) {
        if (candidate == state) {
          return true;
        }
      }
      return false;
    }
  }

  private static final List<String> NAMES = Collections.unmodifiableList(Arrays.asList(
      "SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"));

  private static final List<Machine> MACHINES;
  private static final List<Edge> EDGES;

  private MachineModel() {
  }

  /** The machine names in process order. */
  public static List<String> machineNames() {
    return NAMES;
  }

  public static int machineCount() {
    return NAMES.size();
  }

  public static Machine machine(int index) {
    return MACHINES.get(index);
  }

  /** The transfer edges E1 to E6 in this order. */
  public static List<Edge> edges() {
    return EDGES;
  }

  // --- construction from the tables ---------------------------------------------------------

  /** A state as written down before the names are resolved. */
  private static final class Raw {
    final String name;
    final double duration;
    boolean initial;
    String onReceive;
    String onEject;
    String next;
    String[] colourNext;
    boolean completes;
    final List<String[][]> whens = new ArrayList<>();
    final List<String> whenTargets = new ArrayList<>();

    Raw(String name, double duration) {
      this.name = name;
      this.duration = duration;
    }
  }

  /** Writes the states of one machine. */
  private static final class MachineSpec {
    final String name;
    final List<Raw> raws = new ArrayList<>();

    MachineSpec(String name) {
      this.name = name;
    }

    Raw wait(String state) {
      Raw raw = new Raw(state, 0);
      raws.add(raw);
      return raw;
    }

    Raw activity(String state, double seconds) {
      Raw raw = new Raw(state, seconds);
      raws.add(raw);
      return raw;
    }
  }

  private static Raw initial(Raw raw) {
    raw.initial = true;
    return raw;
  }

  /** Adds a "when" exit: conditions as {machine, state, state...} groups, then the target. */
  private static Raw when(Raw raw, String target, String[]... conditions) {
    raw.whens.add(conditions);
    raw.whenTargets.add(target);
    return raw;
  }

  private static String[] in(String machine, String... states) {
    String[] condition = new String[states.length + 1];
    condition[0] = machine;
    System.arraycopy(states, 0, condition, 1, states.length);
    return condition;
  }

  static {
    List<MachineSpec> specs = new ArrayList<>();

    MachineSpec sorting = new MachineSpec("SortingLine01");
    initial(sorting.wait("WaitingIncoming")).onReceive = "Running";
    Raw running = sorting.activity("Running", 5.28);
    running.colourNext = new String[] {"WaitingOutgoingRed", "WaitingOutgoingBlue",
        "WaitingOutgoingWhite"};
    sorting.wait("WaitingOutgoingRed").onReceive = "Running";
    sorting.wait("WaitingOutgoingBlue").onReceive = "Running";
    sorting.wait("WaitingOutgoingWhite").onReceive = "Running";
    specs.add(sorting);

    String[] sortingOutgoing = {"WaitingOutgoingRed", "WaitingOutgoingBlue",
        "WaitingOutgoingWhite"};
    String[] sortingOutgoingCondition = in("SortingLine01", sortingOutgoing);

    MachineSpec gripper2 = new MachineSpec("VacuumGripper02");
    when(initial(gripper2.wait("P1")), "P1toP2", in("ConveyorBelt01", "WaitingIncoming"),
        sortingOutgoingCondition);
    gripper2.activity("P1toP2", 12).next = "P2";
    gripper2.wait("P2").onReceive = "P2toP3";
    gripper2.activity("P2toP3", 16).next = "P3";
    gripper2.wait("P3").onEject = "P3toP4";
    gripper2.activity("P3toP4", 2).next = "P4";
    when(gripper2.wait("P4"), "P4toP2", in("ConveyorBelt01", "WaitingIncoming"),
        sortingOutgoingCondition);
    gripper2.activity("P4toP2", 3).next = "P2";
    specs.add(gripper2);

    MachineSpec belt = new MachineSpec("ConveyorBelt01");
    initial(belt.wait("WaitingIncoming")).onReceive = "WaitingGripper";
    when(belt.wait("WaitingGripper"), "Running", in("VacuumGripper02", "P4"));
    belt.activity("Running", 3.68).next = "WaitingOutgoing";
    belt.wait("WaitingOutgoing").onEject = "WaitingIncoming";
    specs.add(belt);

    MachineSpec gripper1 = new MachineSpec("VacuumGripper01");
    when(initial(gripper1.wait("Idle")), "IdleToConveyor", in("ConveyorBelt01", "Running"),
        in("MultiProcessing01", "WaitingIncoming"));
    gripper1.activity("IdleToConveyor", 7).next = "Conveyor";
    gripper1.wait("Conveyor").onReceive = "ConveyorToMultiIncoming";
    gripper1.activity("ConveyorToMultiIncoming", 5).next = "MultiIncoming";
    gripper1.wait("MultiIncoming").onEject = "MultiIncomingToIdle2";
    gripper1.activity("MultiIncomingToIdle2", 5).next = "Idle2";
    when(gripper1.wait("Idle2"), "Idle2ToIdle3", in("MultiProcessing01", "WaitingOutgoing"));
    gripper1.activity("Idle2ToIdle3", 3).next = "Idle3";
    Raw idle3 = gripper1.wait("Idle3");
    when(idle3, "Idle3ToMultiOutgoing", in("MultiProcessing01", "WaitingOutgoing"),
        in("HighBay01", "WaitingForGripperToLoad"));
    when(idle3, "Idle3ToConveyor", in("ConveyorBelt01", "WaitingOutgoing"),
        in("MultiProcessing01", "WaitingIncoming"));
    when(idle3, "IdleToConveyor", in("ConveyorBelt01", "Running"),
        in("MultiProcessing01", "WaitingIncoming"));
    gripper1.activity("Idle3ToMultiOutgoing", 15).next = "MultiOutgoing";
    gripper1.wait("MultiOutgoing").onReceive = "MultiOutgoingToHighbay";
    gripper1.activity("MultiOutgoingToHighbay", 6).next = "Highbay";
    gripper1.wait("Highbay").onEject = "HighbayToIdle3";
    gripper1.activity("HighbayToIdle3", 3).next = "Idle3";
    gripper1.activity("Idle3ToConveyor", 2).next = "Conveyor";
    specs.add(gripper1);

    MachineSpec multi = new MachineSpec("MultiProcessing01");
    initial(multi.wait("WaitingIncoming")).onReceive = "WaitingGripper";
    when(multi.wait("WaitingGripper"), "Running", in("VacuumGripper01", "Idle2"));
    multi.activity("Running", 33).next = "WaitingOutgoing";
    multi.wait("WaitingOutgoing").onEject = "WaitingIncoming";
    specs.add(multi);

    MachineSpec highBay = new MachineSpec("HighBay01");
    when(initial(highBay.wait("NotReadyToReceive")), "GettingReadyToReceive",
        in("VacuumGripper01", "Idle3"), in("MultiProcessing01", "WaitingOutgoing"));
    highBay.activity("GettingReadyToReceive", 32).next = "WaitingForGripperToLoad";
    highBay.wait("WaitingForGripperToLoad").onReceive = "StoringPacket";
    Raw storing = highBay.activity("StoringPacket", 32);
    storing.completes = true;
    storing.next = "NotReadyToReceive";
    specs.add(highBay);

    // pass 1: the names of the states of every machine, so that conditions can be resolved
    Map<String, Map<String, Integer>> stateIndex = new HashMap<>();
    for (MachineSpec spec : specs) {
      Map<String, Integer> indices = new HashMap<>();
      for (int i = 0; i < spec.raws.size(); i++) {
        indices.put(spec.raws.get(i).name, i);
      }
      stateIndex.put(spec.name, indices);
    }

    // pass 2: resolve targets and conditions
    List<Machine> machines = new ArrayList<>();
    for (int m = 0; m < specs.size(); m++) {
      MachineSpec spec = specs.get(m);
      if (!spec.name.equals(NAMES.get(m))) {
        throw new IllegalStateException("Machines must be in process order: " + spec.name);
      }
      Map<String, Integer> own = stateIndex.get(spec.name);
      List<StateDef> defs = new ArrayList<>();
      int initialState = -1;
      for (int i = 0; i < spec.raws.size(); i++) {
        Raw raw = spec.raws.get(i);
        if (raw.initial) {
          initialState = i;
        }
        int[] colourNext = null;
        if (raw.colourNext != null) {
          colourNext = new int[raw.colourNext.length];
          for (int c = 0; c < colourNext.length; c++) {
            colourNext[c] = lookup(own, spec.name, raw.colourNext[c]);
          }
        }
        List<WhenExit> whens = new ArrayList<>();
        for (int w = 0; w < raw.whens.size(); w++) {
          List<Condition> conditions = new ArrayList<>();
          for (String[] group : raw.whens.get(w)) {
            int machine = NAMES.indexOf(group[0]);
            if (machine < 0) {
              throw new IllegalStateException("Unknown machine " + group[0]);
            }
            int[] states = new int[group.length - 1];
            for (int s = 1; s < group.length; s++) {
              states[s - 1] = lookup(stateIndex.get(group[0]), group[0], group[s]);
            }
            conditions.add(new Condition(machine, states));
          }
          whens.add(new WhenExit(conditions, lookup(own, spec.name, raw.whenTargets.get(w))));
        }
        defs.add(new StateDef(raw.name, raw.duration,
            raw.onReceive == null ? -1 : lookup(own, spec.name, raw.onReceive),
            raw.onEject == null ? -1 : lookup(own, spec.name, raw.onEject),
            raw.next == null ? -1 : lookup(own, spec.name, raw.next),
            colourNext, raw.completes, whens));
      }
      if (initialState < 0) {
        throw new IllegalStateException(spec.name + " has no initial state");
      }
      machines.add(new Machine(spec.name, defs, initialState));
    }
    MACHINES = Collections.unmodifiableList(machines);

    // Table 4.1
    List<Edge> edges = new ArrayList<>();
    edges.add(edge("E1", "SortingLine01", new String[] {"WaitingOutgoingRed",
        "WaitingOutgoingBlue", "WaitingOutgoingWhite"}, "VacuumGripper02", "P2"));
    edges.add(edge("E2", "VacuumGripper02", new String[] {"P3"}, "ConveyorBelt01",
        "WaitingIncoming"));
    edges.add(edge("E3", "ConveyorBelt01", new String[] {"WaitingOutgoing"}, "VacuumGripper01",
        "Conveyor"));
    edges.add(edge("E4", "VacuumGripper01", new String[] {"MultiIncoming"}, "MultiProcessing01",
        "WaitingIncoming"));
    edges.add(edge("E5", "MultiProcessing01", new String[] {"WaitingOutgoing"},
        "VacuumGripper01", "MultiOutgoing"));
    edges.add(edge("E6", "VacuumGripper01", new String[] {"Highbay"}, "HighBay01",
        "WaitingForGripperToLoad"));
    EDGES = Collections.unmodifiableList(edges);
  }

  private static int lookup(Map<String, Integer> indices, String machine, String state) {
    Integer index = indices.get(state);
    if (index == null) {
      throw new IllegalStateException(machine + " has no state " + state);
    }
    return index;
  }

  private static Edge edge(String id, String from, String[] fromStates, String to,
      String toState) {
    int fromMachine = NAMES.indexOf(from);
    int toMachine = NAMES.indexOf(to);
    int[] sources = new int[fromStates.length];
    for (int i = 0; i < sources.length; i++) {
      sources[i] = MACHINES.get(fromMachine).indexOf(fromStates[i]);
    }
    return new Edge(id, fromMachine, sources, toMachine, MACHINES.get(toMachine).indexOf(toState));
  }
}
