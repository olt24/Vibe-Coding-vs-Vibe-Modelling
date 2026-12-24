package gui;

import ftdt.ActivitySample;
import ftdt.Branch;
import ftdt.Colour;
import ftdt.ConveyorBeltTwin;
import ftdt.GripperPosition;
import ftdt.HighBayTwin;
import ftdt.MachineState;
import ftdt.MultiProcessingTwin;
import ftdt.SimPackage;
import ftdt.SimulatedSample;
import ftdt.SimulatedTwin;
import ftdt.SimulationService;
import ftdt.SortingLineTwin;
import ftdt.VacuumGripperTwin;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.function.Consumer;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesBuilder;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataBuilder;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataPointBuilder;
import umlp.jsweet.extension.annotation.Component;

/**
 * Monitoring page: one card per machine in process order with state, summary and recent
 * activity, and a details dialog. All lists are rebuilt on every call and never mutated in
 * place. Numbers and enum names are formatted by hand because transpiled enums and doubles do
 * not print like their Java counterparts.
 */
@Component
public class Monitoring extends MonitoringTOP {

  /** Machine names in process order (SRS Table 1.2). */
  private static final String[] PROCESS_ORDER = {
      "SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"};

  private static final String NO_DATA = "no data";

  /** Number of activity samples drawn per card. */
  private static final int CHART_POINTS = 60;

  /** Chart data per machine and the fingerprint it was built from (see getChartData). */
  private final Map<String, TimeSeriesData> chartCache = new HashMap<String, TimeSeriesData>();
  private final Map<String, String> chartKeys = new HashMap<String, String>();
  private final Map<String, Long> chartBuiltAt = new HashMap<String, Long>();

  /** Minimum time between two rebuilds of one chart, in ms (see getChartData). */
  private long chartRefreshMillis = 5000L;

  /**
   * The packages the schematic draws: all packages of the run while a run is active, an empty
   * fresh list otherwise (SRS MON-2).
   */
  public List<SimPackage> getSchematicPackages() {
    List<SimPackage> shown = new ArrayList<SimPackage>();
    SimulationService service = getSimulationService();
    Boolean active = service == null ? null : service.isRunActive();
    if (active != null && active && getSimPackages() != null) {
      for (SimPackage p : getSimPackages()) {
        shown.add(p);
      }
    }
    return shown;
  }

  // --------------------------------------------------------- live or simulation (MON-5)

  /** Whether a run is active; the page then shows the simulated twins instead of the live ones. */
  public Boolean isSimulationActive() {
    SimulationService service = getSimulationService();
    Boolean active = service == null ? null : service.isRunActive();
    return active != null && active;
  }

  /** "Source: Live" or "Source: Simulation \u2014 run 12". */
  public String getSourceLabel() {
    if (!isSimulationActive()) {
      return "Source: Live";
    }
    Long id = getSimulationService().getActiveRunId();
    return "Source: Simulation \u2014 run " + (id == null ? 0 : id);
  }

  /** The simulated twin of a machine while a run is active, otherwise null. */
  private SimulatedTwin simulatedTwin(String machine) {
    if (!isSimulationActive() || getSimulatedTwins() == null) {
      return null;
    }
    for (SimulatedTwin t : getSimulatedTwins()) {
      if (machine.equals(t.getMachineName())) {
        return t;
      }
    }
    return null;
  }

  public List<String> getMachineNames() {
    List<String> names = new ArrayList<String>();
    for (int i = 0; i < PROCESS_ORDER.length; i++) {
      names.add(PROCESS_ORDER[i]);
    }
    return names;
  }

  /** The state of a machine's live twin; IDLE if the twin is not (yet) there. */
  public MachineState getMachineState(String machine) {
    SimulatedTwin simulated = simulatedTwin(machine);
    if (simulated != null) {
      return simulated.getState();
    }
    SortingLineTwin sl = findSortingLine(machine);
    if (sl != null) {
      return sl.getState();
    }
    VacuumGripperTwin vg = findVacuumGripper(machine);
    if (vg != null) {
      return vg.getState();
    }
    ConveyorBeltTwin cb = findConveyorBelt(machine);
    if (cb != null) {
      return cb.getState();
    }
    MultiProcessingTwin mp = findMultiProcessing(machine);
    if (mp != null) {
      return mp.getState();
    }
    HighBayTwin hb = findHighBay(machine);
    if (hb != null) {
      return hb.getState();
    }
    return MachineState.IDLE;
  }

  // One helper per machine for the schematic: the GUI generator rejects the same helper called
  // with different literal arguments (it reads that as overloading).
  public MachineState getSortingLine01State() {
    return getMachineState("SortingLine01");
  }

  public MachineState getVacuumGripper02State() {
    return getMachineState("VacuumGripper02");
  }

  public MachineState getConveyorBelt01State() {
    return getMachineState("ConveyorBelt01");
  }

  public MachineState getVacuumGripper01State() {
    return getMachineState("VacuumGripper01");
  }

  public MachineState getMultiProcessing01State() {
    return getMachineState("MultiProcessing01");
  }

  public MachineState getHighBay01State() {
    return getMachineState("HighBay01");
  }

  // ------------------------------------------------------------- card text

  public String getStateText(String machine) {
    SimulatedTwin simulated = simulatedTwin(machine);
    if (simulated != null) {
      return "State: " + stateName(simulated.getState()) + " \u2014 " + simulated.getStateName();
    }
    return "State: " + stateOf(machine);
  }

  public String getSummaryText(String machine) {
    SimulatedTwin simulated = simulatedTwin(machine);
    if (simulated != null) {
      return "heat level " + simulated.getHeatLevel() + ", overload "
          + simulated.getOverloadPercent() + " %, overheating events "
          + simulated.getOverheatingCounter();
    }
    SortingLineTwin sl = findSortingLine(machine);
    if (sl != null) {
      return "conveyor " + onOff(sl.isConveyorRunning()) + ", colour "
          + colourName(sl.getColorPresent()) + ", branch " + branchName(sl.getEjectedToBranch());
    }
    VacuumGripperTwin vg = findVacuumGripper(machine);
    if (vg != null) {
      return "rotation " + oneDecimal(vg.getRotation()) + "°, height " + vg.getHeight()
          + " mm, forward " + vg.getForward() + " mm";
    }
    ConveyorBeltTwin cb = findConveyorBelt(machine);
    if (cb != null) {
      return "forward " + yesNo(cb.isForward()) + ", running " + yesNo(cb.isConveyorRunning());
    }
    MultiProcessingTwin mp = findMultiProcessing(machine);
    if (mp != null) {
      return "gripper " + positionName(mp.getGripperPosition()) + ", oven sensor "
          + yesNo(mp.isSensOven()) + ", compressor " + onOff(mp.isCompressorOn());
    }
    HighBayTwin hb = findHighBay(machine);
    if (hb != null) {
      String conveyor = "idle";
      if (hb.isConveyorForward()) {
        conveyor = "forward";
      } else if (hb.isConveyorBackward()) {
        conveyor = "backward";
      }
      return "horizontal " + hb.getHorizontal() + ", height " + hb.getHeight()
          + ", conveyor " + conveyor;
    }
    return NO_DATA;
  }

  // ---------------------------------------------------------------- chart

  /**
   * The newest {@link #CHART_POINTS} activity samples of the machine as one series: value 1 while
   * the machine was RUNNING, 0 otherwise, in creation order.
   *
   * <p>This method runs on every change-detection cycle, and the chart component redraws its whole
   * SVG, animated, whenever its input object changes. The backend adds and deletes one sample per
   * machine every second, so rebuilding at every change kept the browser busy (a measured 45 to 90
   * percent of one core for six charts, even with nothing else changing). The same object is
   * therefore returned while the samples are unchanged, and after a change a new one is built at
   * most once per {@link #chartRefreshMillis} (5 seconds, about 20 percent of a core).
   */
  public TimeSeriesData getChartData(String machine) {
    List<ChartSample> own = ownSamples(machine);
    String key = fingerprint(own);
    TimeSeriesData cached = chartCache.get(machine);
    if (cached != null) {
      if (key.equals(chartKeys.get(machine))) {
        return cached;
      }
      Long builtAt = chartBuiltAt.get(machine);
      if (builtAt != null && System.currentTimeMillis() - builtAt.longValue() < chartRefreshMillis) {
        return cached;
      }
    }
    TimeSeriesDataBuilder data = new TimeSeriesDataBuilder();
    TimeSeriesBuilder series = new TimeSeriesBuilder()
        .identifier(1L)
        .color(Optional.of("#00549F"))
        .name("running");
    for (int i = 0; i < own.size(); i++) {
      ChartSample s = own.get(i);
      series.addDatapoints(new TimeSeriesDataPointBuilder()
          .timestamp(s.timestamp())
          .value(s.running() ? 1.0 : 0.0));
    }
    data.addSeries(series);
    chartCache.put(machine, data);
    chartKeys.put(machine, key);
    chartBuiltAt.put(machine, Long.valueOf(System.currentTimeMillis()));
    return data;
  }

  /** Sets the minimum time between two rebuilds of a card's chart (0 rebuilds at every change). */
  public void setChartRefreshMillis(long millis) {
    this.chartRefreshMillis = millis;
  }

  /**
   * The newest {@link #CHART_POINTS} samples of one machine, oldest first (by id): the simulated
   * samples while a run is active, the live activity samples otherwise.
   */
  private List<ChartSample> ownSamples(String machine) {
    List<ChartSample> own = new ArrayList<ChartSample>();
    if (isSimulationActive()) {
      if (getSimulatedSamples() != null) {
        for (SimulatedSample s : getSimulatedSamples()) {
          if (machine.equals(s.getMachineName())) {
            own.add(new ChartSample(s.getGemId(), s.getTimestamp(), s.isRunning()));
          }
        }
      }
    } else if (getActivitySamples() != null) {
      for (ActivitySample s : getActivitySamples()) {
        if (machine.equals(s.getMachineName())) {
          own.add(new ChartSample(s.getGemId(), s.getTimestamp(), s.isRunning()));
        }
      }
    }
    // order by id (grows with creation); small lists, so a simple insertion sort
    for (int i = 1; i < own.size(); i++) {
      ChartSample current = own.get(i);
      int j = i - 1;
      while (j >= 0 && own.get(j).id() > current.id()) {
        own.set(j + 1, own.get(j));
        j--;
      }
      own.set(j + 1, current);
    }
    List<ChartSample> newest = new ArrayList<ChartSample>();
    int start = own.size() > CHART_POINTS ? own.size() - CHART_POINTS : 0;
    for (int i = start; i < own.size(); i++) {
      newest.add(own.get(i));
    }
    return newest;
  }

  /** Identifies the content of a sample list: the source, and ids and running flags in order. */
  private String fingerprint(List<ChartSample> samples) {
    StringBuilder key = new StringBuilder(isSimulationActive() ? "sim:" : "live:");
    for (int i = 0; i < samples.size(); i++) {
      ChartSample s = samples.get(i);
      key.append(s.id()).append(s.running() ? "r" : "i").append(';');
    }
    return key.toString();
  }

  // -------------------------------------------------------------- details

  /**
   * The details of the selected machine: its state and every attribute of SRS Table 3.1 for its
   * machine type, one "name: value" line each. Empty while no machine is selected.
   */
  public List<String> getDetailLines() {
    List<String> live = liveDetailLines();
    String machine = getSelectedMachine();
    SimulatedTwin simulated = machine == null ? null : simulatedTwin(machine);
    if (simulated == null) {
      return live;
    }
    // during a run: the live attributes labelled "live", then the simulated values (MON-3)
    List<String> lines = new ArrayList<String>();
    for (int i = 0; i < live.size(); i++) {
      lines.add("live \u00b7 " + live.get(i));
    }
    lines.add("simulation \u00b7 state: " + stateName(simulated.getState()));
    lines.add("simulation \u00b7 stateName: " + simulated.getStateName());
    lines.add("simulation \u00b7 overload: " + simulated.getOverloadPercent()
        + " % of the overheating threshold");
    lines.add("simulation \u00b7 overheatingCounter: " + simulated.getOverheatingCounter());
    return lines;
  }

  /** The live attributes of the selected machine (SRS Table 3.1), one line each. */
  private List<String> liveDetailLines() {
    List<String> lines = new ArrayList<String>();
    String machine = getSelectedMachine();
    if (machine == null || machine.length() == 0) {
      return lines;
    }
    SortingLineTwin sl = findSortingLine(machine);
    if (sl != null) {
      lines.add("state: " + stateName(sl.getState()));
      lines.add("conveyorRunning: " + bool(sl.isConveyorRunning()));
      lines.add("colorPresent: " + colourName(sl.getColorPresent()));
      lines.add("ejectedToBranch: " + branchName(sl.getEjectedToBranch()));
      return lines;
    }
    VacuumGripperTwin vg = findVacuumGripper(machine);
    if (vg != null) {
      lines.add("state: " + stateName(vg.getState()));
      lines.add("rotation: " + oneDecimal(vg.getRotation()));
      lines.add("height: " + vg.getHeight());
      lines.add("forward: " + vg.getForward());
      return lines;
    }
    ConveyorBeltTwin cb = findConveyorBelt(machine);
    if (cb != null) {
      lines.add("state: " + stateName(cb.getState()));
      lines.add("forward: " + bool(cb.isForward()));
      lines.add("conveyorRunning: " + bool(cb.isConveyorRunning()));
      return lines;
    }
    MultiProcessingTwin mp = findMultiProcessing(machine);
    if (mp != null) {
      lines.add("state: " + stateName(mp.getState()));
      lines.add("gripperPosition: " + positionName(mp.getGripperPosition()));
      lines.add("turntablePosVacuum: " + bool(mp.isTurntablePosVacuum()));
      lines.add("turntablePosBelt: " + bool(mp.isTurntablePosBelt()));
      lines.add("turntablePosSaw: " + bool(mp.isTurntablePosSaw()));
      lines.add("sensOven: " + bool(mp.isSensOven()));
      lines.add("ovenLight: " + bool(mp.isOvenLight()));
      lines.add("compressorOn: " + bool(mp.isCompressorOn()));
      return lines;
    }
    HighBayTwin hb = findHighBay(machine);
    if (hb != null) {
      lines.add("state: " + stateName(hb.getState()));
      lines.add("cantileverForward: " + bool(hb.isCantileverForward()));
      lines.add("cantileverBackward: " + bool(hb.isCantileverBackward()));
      lines.add("cantileverUp: " + bool(hb.isCantileverUp()));
      lines.add("cantileverDown: " + bool(hb.isCantileverDown()));
      lines.add("conveyorForward: " + bool(hb.isConveyorForward()));
      lines.add("conveyorBackward: " + bool(hb.isConveyorBackward()));
      lines.add("horizontal: " + hb.getHorizontal());
      lines.add("height: " + hb.getHeight());
      return lines;
    }
    lines.add(NO_DATA);
    return lines;
  }

  /** Click handler of a card: opens the details of that machine. */
  public Consumer<Void> openDetails(final String machine) {
    return new Consumer<Void>() {
      @Override
      public void accept(Void v) {
        setSelectedMachine(machine);
        setDetailsOpen(true);
      }
    };
  }

  // -------------------------------------------------------------- lookups

  private String stateOf(String machine) {
    SortingLineTwin sl = findSortingLine(machine);
    if (sl != null) {
      return stateName(sl.getState());
    }
    VacuumGripperTwin vg = findVacuumGripper(machine);
    if (vg != null) {
      return stateName(vg.getState());
    }
    ConveyorBeltTwin cb = findConveyorBelt(machine);
    if (cb != null) {
      return stateName(cb.getState());
    }
    MultiProcessingTwin mp = findMultiProcessing(machine);
    if (mp != null) {
      return stateName(mp.getState());
    }
    HighBayTwin hb = findHighBay(machine);
    if (hb != null) {
      return stateName(hb.getState());
    }
    return NO_DATA;
  }

  private SortingLineTwin findSortingLine(String machine) {
    if (getSortingLineTwins() != null) {
      for (SortingLineTwin t : getSortingLineTwins()) {
        if (machine.equals(t.getMachineName())) {
          return t;
        }
      }
    }
    return null;
  }

  private VacuumGripperTwin findVacuumGripper(String machine) {
    if (getVacuumGripperTwins() != null) {
      for (VacuumGripperTwin t : getVacuumGripperTwins()) {
        if (machine.equals(t.getMachineName())) {
          return t;
        }
      }
    }
    return null;
  }

  private ConveyorBeltTwin findConveyorBelt(String machine) {
    if (getConveyorBeltTwins() != null) {
      for (ConveyorBeltTwin t : getConveyorBeltTwins()) {
        if (machine.equals(t.getMachineName())) {
          return t;
        }
      }
    }
    return null;
  }

  private MultiProcessingTwin findMultiProcessing(String machine) {
    if (getMultiProcessingTwins() != null) {
      for (MultiProcessingTwin t : getMultiProcessingTwins()) {
        if (machine.equals(t.getMachineName())) {
          return t;
        }
      }
    }
    return null;
  }

  private HighBayTwin findHighBay(String machine) {
    if (getHighBayTwins() != null) {
      for (HighBayTwin t : getHighBayTwins()) {
        if (machine.equals(t.getMachineName())) {
          return t;
        }
      }
    }
    return null;
  }

  // ----------------------------------------------------------- formatting

  private String stateName(MachineState state) {
    if (state == MachineState.RUNNING) {
      return "RUNNING";
    }
    if (state == MachineState.OVERHEATED) {
      return "OVERHEATED";
    }
    return "IDLE";
  }

  private String colourName(Colour colour) {
    if (colour == Colour.RED) {
      return "RED";
    }
    if (colour == Colour.BLUE) {
      return "BLUE";
    }
    if (colour == Colour.WHITE) {
      return "WHITE";
    }
    return "NONE";
  }

  private String branchName(Branch branch) {
    if (branch == Branch.LEFT) {
      return "LEFT";
    }
    if (branch == Branch.MIDDLE) {
      return "MIDDLE";
    }
    if (branch == Branch.RIGHT) {
      return "RIGHT";
    }
    return "NONE";
  }

  private String positionName(GripperPosition position) {
    if (position == GripperPosition.OVEN) {
      return "OVEN";
    }
    if (position == GripperPosition.MOVING) {
      return "MOVING";
    }
    if (position == GripperPosition.TURNTABLE) {
      return "TURNTABLE";
    }
    return "NONE";
  }

  private String bool(Boolean value) {
    return value != null && value.booleanValue() ? "true" : "false";
  }

  private String yesNo(Boolean value) {
    return value != null && value.booleanValue() ? "yes" : "no";
  }

  private String onOff(Boolean value) {
    return value != null && value.booleanValue() ? "on" : "off";
  }

  /** A number with one decimal, formatted by hand so that Java and the transpiled code agree. */
  private String oneDecimal(Double value) {
    double v = value == null ? 0.0 : value.doubleValue();
    long tenths = Math.round(v * 10);
    String sign = tenths < 0 ? "-" : "";
    long abs = tenths < 0 ? -tenths : tenths;
    long whole = (long) Math.floor(abs / 10.0);
    long fraction = abs - whole * 10;
    return sign + whole + "." + fraction;
  }
}
