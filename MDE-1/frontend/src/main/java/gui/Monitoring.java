package gui;

import ftdt.ActivitySample;
import ftdt.Branch;
import ftdt.Colour;
import ftdt.ConveyorBeltTwin;
import ftdt.GripperPosition;
import ftdt.HighBayTwin;
import ftdt.MachineData;
import ftdt.MachineState;
import ftdt.MultiProcessingTwin;
import ftdt.SimPackage;
import ftdt.SimulatedActivitySample;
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
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesBuilder;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataBuilder;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataPointBuilder;
import umlp.jsweet.extension.annotation.Component;

/**
 * The monitoring page: one card per machine in process order (SRS Table 1.2) with state, a short
 * summary and a chart of the last 60 activity samples, and a dialog with every Table 3.1
 * attribute of the selected machine.
 *
 * <p>All helpers read the page parameters on every call, build fresh lists and never change the
 * bound lists, so a change of a twin or of the sample list shows up without a reload.
 */
@Component()
public class Monitoring extends MonitoringTOP {

  /** Machines in process order (SRS Table 1.2). */
  private static final String[] PROCESS_ORDER = {
      "SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"
  };

  static final int SAMPLE_LIMIT = 60;

  private static final String UNKNOWN = "unknown";

  /** The chart data last built per machine and the sample fingerprint it was built from. */
  private final Map<String, TimeSeriesData> charts = new HashMap<String, TimeSeriesData>();
  private final Map<String, String> chartKeys = new HashMap<String, String>();

  // --- page texts ------------------------------------------------------------------------

  /** Where the displayed data comes from; simulated twins add their own label later. */
  public String getSourceLabel() {
    return "Live";
  }

  @Override
  public List<String> getMachineNames() {
    List<String> names = new ArrayList<String>();
    for (int i = 0; i < PROCESS_ORDER.length; i++) {
      names.add(PROCESS_ORDER[i]);
    }
    return names;
  }

  /** Whether a run is active; the schematic shows packages only then. */
  @Override
  public Boolean isRunActiveFlag(ftdt.SimulationService service) {
    return service != null && service.isRunActive();
  }

  // --- events ----------------------------------------------------------------------------

  @Override
  public Consumer<Void> openDetails(String machine) {
    return v -> {
      setSelectedMachine(machine);
      setDialogOpen(true);
    };
  }

  // The schematic gets one state per machine; one helper each, because the .gui cannot call
  // the same helper several times with different literals.
  public MachineState sortingLine01State(List<SortingLineTwin> sorting, List<VacuumGripperTwin> grippers,
      List<ConveyorBeltTwin> belts, List<MultiProcessingTwin> multi,
      List<HighBayTwin> highBays) {
    return getMachineState("SortingLine01", sorting, grippers, belts, multi, highBays);
  }

  public MachineState vacuumGripper02State(List<SortingLineTwin> sorting, List<VacuumGripperTwin> grippers,
      List<ConveyorBeltTwin> belts, List<MultiProcessingTwin> multi,
      List<HighBayTwin> highBays) {
    return getMachineState("VacuumGripper02", sorting, grippers, belts, multi, highBays);
  }

  public MachineState conveyorBelt01State(List<SortingLineTwin> sorting, List<VacuumGripperTwin> grippers,
      List<ConveyorBeltTwin> belts, List<MultiProcessingTwin> multi,
      List<HighBayTwin> highBays) {
    return getMachineState("ConveyorBelt01", sorting, grippers, belts, multi, highBays);
  }

  public MachineState vacuumGripper01State(List<SortingLineTwin> sorting, List<VacuumGripperTwin> grippers,
      List<ConveyorBeltTwin> belts, List<MultiProcessingTwin> multi,
      List<HighBayTwin> highBays) {
    return getMachineState("VacuumGripper01", sorting, grippers, belts, multi, highBays);
  }

  public MachineState multiProcessing01State(List<SortingLineTwin> sorting, List<VacuumGripperTwin> grippers,
      List<ConveyorBeltTwin> belts, List<MultiProcessingTwin> multi,
      List<HighBayTwin> highBays) {
    return getMachineState("MultiProcessing01", sorting, grippers, belts, multi, highBays);
  }

  public MachineState highBay01State(List<SortingLineTwin> sorting, List<VacuumGripperTwin> grippers,
      List<ConveyorBeltTwin> belts, List<MultiProcessingTwin> multi,
      List<HighBayTwin> highBays) {
    return getMachineState("HighBay01", sorting, grippers, belts, multi, highBays);
  }

  /** The state of the machine's twin, or null if the twin is not (yet) available. */
  public MachineState getMachineState(String machine, List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays) {
    MachineData twin = findTwin(machine, sorting, grippers, belts, multi, highBays);
    return twin == null ? null : twin.getState();
  }

  // --- card texts ------------------------------------------------------------------------

  public String getStateText(String machine, List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays) {
    MachineData twin = findTwin(machine, sorting, grippers, belts, multi, highBays);
    return "State: " + stateOf(twin);
  }

  public String getSummary(String machine, List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays) {
    SortingLineTwin s = findSorting(machine, sorting);
    if (s != null) {
      return "conveyor " + onOff(s.isConveyorRunning()) + ", colour " + colourText(s.getColorPresent())
          + ", branch " + branchText(s.getEjectedToBranch());
    }
    VacuumGripperTwin g = findGripper(machine, grippers);
    if (g != null) {
      return "rotation " + oneDecimal(g.getRotation()) + " deg, height " + g.getHeight() + " mm";
    }
    ConveyorBeltTwin b = findBelt(machine, belts);
    if (b != null) {
      return "belt " + onOff(b.isConveyorRunning()) + ", forward " + onOff(b.isForward());
    }
    MultiProcessingTwin m = findMulti(machine, multi);
    if (m != null) {
      return "gripper at " + positionText(m.getGripperPosition()) + ", oven light " + onOff(m.isOvenLight());
    }
    HighBayTwin h = findHighBay(machine, highBays);
    if (h != null) {
      return "horizontal " + h.getHorizontal() + ", height " + h.getHeight();
    }
    return "no data";
  }

  // --- detail dialog ---------------------------------------------------------------------

  @Override
  public String getDialogTitle(String machine, List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays) {
    if (machine == null || machine.length() == 0) {
      return "Details";
    }
    return machine;
  }

  /** Machine name, state, timestamp and every Table 3.1 attribute of the type, one row each. */
  public List<String> getDetailRows(String machine, List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays) {
    List<String> rows = new ArrayList<String>();
    if (machine == null || machine.length() == 0) {
      return rows;
    }
    MachineData twin = findTwin(machine, sorting, grippers, belts, multi, highBays);
    rows.add("machineName: " + machine);
    rows.add("state: " + stateOf(twin));
    if (twin == null) {
      return rows;
    }
    rows.add("timestamp: " + (twin.getTimestamp() == null ? "-" : twin.getTimestamp().toString()));
    SortingLineTwin s = findSorting(machine, sorting);
    if (s != null) {
      rows.add("conveyorRunning: " + s.isConveyorRunning());
      rows.add("colorPresent: " + colourText(s.getColorPresent()));
      rows.add("ejectedToBranch: " + branchText(s.getEjectedToBranch()));
      return rows;
    }
    VacuumGripperTwin g = findGripper(machine, grippers);
    if (g != null) {
      rows.add("rotation: " + oneDecimal(g.getRotation()));
      rows.add("height: " + g.getHeight());
      rows.add("forward: " + g.getForward());
      return rows;
    }
    ConveyorBeltTwin b = findBelt(machine, belts);
    if (b != null) {
      rows.add("forward: " + b.isForward());
      rows.add("conveyorRunning: " + b.isConveyorRunning());
      return rows;
    }
    MultiProcessingTwin m = findMulti(machine, multi);
    if (m != null) {
      rows.add("gripperPosition: " + positionText(m.getGripperPosition()));
      rows.add("turntablePosVacuum: " + m.isTurntablePosVacuum());
      rows.add("turntablePosBelt: " + m.isTurntablePosBelt());
      rows.add("turntablePosSaw: " + m.isTurntablePosSaw());
      rows.add("sensOven: " + m.isSensOven());
      rows.add("ovenLight: " + m.isOvenLight());
      rows.add("compressorOn: " + m.isCompressorOn());
      return rows;
    }
    HighBayTwin h = findHighBay(machine, highBays);
    if (h != null) {
      rows.add("cantileverForward: " + h.isCantileverForward());
      rows.add("cantileverBackward: " + h.isCantileverBackward());
      rows.add("cantileverUp: " + h.isCantileverUp());
      rows.add("cantileverDown: " + h.isCantileverDown());
      rows.add("conveyorForward: " + h.isConveyorForward());
      rows.add("conveyorBackward: " + h.isConveyorBackward());
      rows.add("horizontal: " + h.getHorizontal());
      rows.add("height: " + h.getHeight());
    }
    return rows;
  }

  // --- chart -----------------------------------------------------------------------------

  /**
   * The newest 60 samples of the machine in creation order as a 0/1 series. Samples get
   * increasing ids when they are written, so the id gives the time order.
   */
  public TimeSeriesData getChartData(String machine, List<ActivitySample> samples) {
    // A new object makes the chart redraw, so the same object is returned as long as the 0/1
    // pattern of the machine is unchanged.
    String key = fingerprint(machine, samples);
    if (key.equals(chartKeys.get(machine)) && charts.get(machine) != null) {
      return charts.get(machine);
    }
    TimeSeriesData data = buildChartData(machine, samples);
    chartKeys.put(machine, key);
    charts.put(machine, data);
    return data;
  }

  /**
   * The 0/1 pattern of the machine's newest samples. Only a change of the pattern redraws the
   * chart: every machine gets a new sample each second, and redrawing six animated charts each
   * second keeps the browser busy while a machine that stays idle shows the same picture.
   */
  private String fingerprint(String machine, List<ActivitySample> samples) {
    List<ActivitySample> own = samplesOf(machine, samples);
    StringBuilder pattern = new StringBuilder();
    for (int i = 0; i < own.size(); i++) {
      pattern.append(own.get(i).isRunning() ? '1' : '0');
    }
    return pattern.toString();
  }

  private TimeSeriesData buildChartData(String machine, List<ActivitySample> samples) {
    List<ActivitySample> own = samplesOf(machine, samples);
    TimeSeriesDataBuilder data = new TimeSeriesDataBuilder();
    TimeSeriesBuilder series = new TimeSeriesBuilder()
        .identifier(seriesId(machine))
        .color(Optional.of("#00549F"))
        .name(machine == null ? "" : machine);
    for (int i = 0; i < own.size(); i++) {
      ActivitySample sample = own.get(i);
      series.addDatapoints(new TimeSeriesDataPointBuilder()
          .timestamp(sample.getTimestamp())
          .value(sample.isRunning() ? 1.0 : 0.0));
    }
    data.addSeries(series);
    return data;
  }

  /** The 0/1 values the chart shows for a machine, oldest first; the chart data is built from it. */
  List<ActivitySample> samplesOf(String machine, List<ActivitySample> samples) {
    List<ActivitySample> own = new ArrayList<ActivitySample>();
    if (machine == null || samples == null) {
      return own;
    }
    for (ActivitySample sample : samples) {
      if (sample != null && machine.equals(sample.getMachineName())
          && sample.getTimestamp() != null) {
        // insertion by id keeps the list in creation order
        int at = own.size();
        while (at > 0 && own.get(at - 1).getGemId() > sample.getGemId()) {
          at--;
        }
        own.add(at, sample);
      }
    }
    while (own.size() > SAMPLE_LIMIT) {
      own.remove(0);
    }
    return own;
  }

  private long seriesId(String machine) {
    for (int i = 0; i < PROCESS_ORDER.length; i++) {
      if (PROCESS_ORDER[i].equals(machine)) {
        return i + 1;
      }
    }
    return 0;
  }

  // --- lookup and formatting -------------------------------------------------------------

  private MachineData findTwin(String machine, List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays) {
    MachineData found = findSorting(machine, sorting);
    if (found == null) {
      found = findGripper(machine, grippers);
    }
    if (found == null) {
      found = findBelt(machine, belts);
    }
    if (found == null) {
      found = findMulti(machine, multi);
    }
    if (found == null) {
      found = findHighBay(machine, highBays);
    }
    return found;
  }

  private SortingLineTwin findSorting(String machine, List<SortingLineTwin> twins) {
    if (twins != null) {
      for (SortingLineTwin twin : twins) {
        if (twin != null && machine != null && machine.equals(twin.getMachineName())) {
          return twin;
        }
      }
    }
    return null;
  }

  private VacuumGripperTwin findGripper(String machine, List<VacuumGripperTwin> twins) {
    if (twins != null) {
      for (VacuumGripperTwin twin : twins) {
        if (twin != null && machine != null && machine.equals(twin.getMachineName())) {
          return twin;
        }
      }
    }
    return null;
  }

  private ConveyorBeltTwin findBelt(String machine, List<ConveyorBeltTwin> twins) {
    if (twins != null) {
      for (ConveyorBeltTwin twin : twins) {
        if (twin != null && machine != null && machine.equals(twin.getMachineName())) {
          return twin;
        }
      }
    }
    return null;
  }

  private MultiProcessingTwin findMulti(String machine, List<MultiProcessingTwin> twins) {
    if (twins != null) {
      for (MultiProcessingTwin twin : twins) {
        if (twin != null && machine != null && machine.equals(twin.getMachineName())) {
          return twin;
        }
      }
    }
    return null;
  }

  private HighBayTwin findHighBay(String machine, List<HighBayTwin> twins) {
    if (twins != null) {
      for (HighBayTwin twin : twins) {
        if (twin != null && machine != null && machine.equals(twin.getMachineName())) {
          return twin;
        }
      }
    }
    return null;
  }

  private String stateOf(MachineData twin) {
    if (twin == null || twin.getState() == null) {
      return UNKNOWN;
    }
    return twin.getState().name();
  }

  // Enum values are numbers in the browser unless name() is called, so each type has its own.
  private String colourText(Colour value) {
    return value == null ? UNKNOWN : value.name();
  }

  private String branchText(Branch value) {
    return value == null ? UNKNOWN : value.name();
  }

  private String positionText(GripperPosition value) {
    return value == null ? UNKNOWN : value.name();
  }

  private String onOff(boolean value) {
    return value ? "on" : "off";
  }

  /** One decimal place, the same text in Java and in the browser (no locale, no exponent). */
  String oneDecimal(double value) {
    long tenths = Math.round(Math.abs(value) * 10.0);
    String sign = value < 0 && tenths != 0 ? "-" : "";
    return sign + (tenths / 10) + "." + (tenths % 10);
  }


  // --- what the page shows: simulated twins during a run, live twins otherwise (MON-5) ----

  private final Map<String, TimeSeriesData> simulatedCharts = new HashMap<String, TimeSeriesData>();
  private final Map<String, String> simulatedChartKeys = new HashMap<String, String>();

  /** Whether a run is active, so that the simulated twins are shown. */
  private boolean simulating(SimulationService service) {
    return service != null && service.isRunActive();
  }

  /** The label of the data source: "Live", or the active run (MON-5). */
  @Override
  public String sourceInfo(SimulationService service) {
    if (simulating(service)) {
      return "Simulation \u2014 run " + service.getActiveRunId();
    }
    return getSourceLabel();
  }

  private SimulatedTwin findSimulated(String machine, List<SimulatedTwin> twins) {
    if (machine == null || twins == null) {
      return null;
    }
    for (int i = 0; i < twins.size(); i++) {
      SimulatedTwin twin = twins.get(i);
      if (twin != null && machine.equals(twin.getMachineName())) {
        return twin;
      }
    }
    return null;
  }

  /** The state for the schematic: the simulated twin's during a run, otherwise the live one. */
  public MachineState shownState(String machine, List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays, List<SimulatedTwin> simulated,
      SimulationService service) {
    if (simulating(service)) {
      SimulatedTwin twin = findSimulated(machine, simulated);
      if (twin != null) {
        return twin.getState();
      }
    }
    return getMachineState(machine, sorting, grippers, belts, multi, highBays);
  }

  @Override
  public MachineState sortingLine01Shown(List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays, List<SimulatedTwin> simulated,
      SimulationService service) {
    return shownState("SortingLine01", sorting, grippers, belts, multi, highBays, simulated, service);
  }

  @Override
  public MachineState vacuumGripper02Shown(List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays, List<SimulatedTwin> simulated,
      SimulationService service) {
    return shownState("VacuumGripper02", sorting, grippers, belts, multi, highBays, simulated, service);
  }

  @Override
  public MachineState conveyorBelt01Shown(List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays, List<SimulatedTwin> simulated,
      SimulationService service) {
    return shownState("ConveyorBelt01", sorting, grippers, belts, multi, highBays, simulated, service);
  }

  @Override
  public MachineState vacuumGripper01Shown(List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays, List<SimulatedTwin> simulated,
      SimulationService service) {
    return shownState("VacuumGripper01", sorting, grippers, belts, multi, highBays, simulated, service);
  }

  @Override
  public MachineState multiProcessing01Shown(List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays, List<SimulatedTwin> simulated,
      SimulationService service) {
    return shownState("MultiProcessing01", sorting, grippers, belts, multi, highBays, simulated, service);
  }

  @Override
  public MachineState highBay01Shown(List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays, List<SimulatedTwin> simulated,
      SimulationService service) {
    return shownState("HighBay01", sorting, grippers, belts, multi, highBays, simulated, service);
  }

  /** The card state: the simulated state with its Table 4.2 name during a run. */
  @Override
  public String cardStateInfo(String machine, List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays, List<SimulatedTwin> simulated,
      SimulationService service) {
    if (simulating(service)) {
      SimulatedTwin twin = findSimulated(machine, simulated);
      if (twin != null) {
        return "State: " + SimulatedTwinLogic.stateText(twin.getState().name(), twin.getStateName());
      }
    }
    return getStateText(machine, sorting, grippers, belts, multi, highBays);
  }

  /** The card summary: overload and counter of the simulated twin during a run. */
  @Override
  public String cardSummaryInfo(String machine, List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays, List<SimulatedTwin> simulated,
      SimulationService service) {
    if (simulating(service)) {
      SimulatedTwin twin = findSimulated(machine, simulated);
      if (twin != null) {
        return SimulatedTwinLogic.summaryText(twin.getOverloadPercent(),
            twin.getOverheatingCounter());
      }
    }
    return getSummary(machine, sorting, grippers, belts, multi, highBays);
  }

  /** The detail rows: during a run the live rows labelled "live" and the simulated ones. */
  @Override
  public List<String> detailRowsInfo(String machine, List<SortingLineTwin> sorting,
      List<VacuumGripperTwin> grippers, List<ConveyorBeltTwin> belts,
      List<MultiProcessingTwin> multi, List<HighBayTwin> highBays, List<SimulatedTwin> simulated,
      SimulationService service) {
    List<String> live = getDetailRows(machine, sorting, grippers, belts, multi, highBays);
    if (!simulating(service) || live.isEmpty()) {
      return live;
    }
    SimulatedTwin twin = findSimulated(machine, simulated);
    List<String> rows = new ArrayList<String>();
    for (int i = 0; i < live.size(); i++) {
      rows.add("live " + live.get(i));
    }
    if (twin != null) {
      rows.add("simulation state: " + twin.getState().name());
      rows.add("simulation stateName: " + twin.getStateName());
      rows.add("simulation overload: " + twin.getOverloadPercent() + " % of HEAT_THRESHOLD");
      rows.add("simulation overheatingCounter: " + twin.getOverheatingCounter());
    }
    return rows;
  }

  /** The chart data: the simulated samples during a run, otherwise the live ones. */
  @Override
  public TimeSeriesData chartInfo(String machine, List<ActivitySample> samples,
      List<SimulatedActivitySample> simulatedSamples, SimulationService service) {
    if (!simulating(service)) {
      return getChartData(machine, samples);
    }
    String key = SimulatedTwinLogic.pattern(machine, simulatedSamples);
    if (key.equals(simulatedChartKeys.get(machine)) && simulatedCharts.get(machine) != null) {
      return simulatedCharts.get(machine);
    }
    List<SimulatedActivitySample> own = SimulatedTwinLogic.newest(machine, simulatedSamples,
        SAMPLE_LIMIT);
    TimeSeriesDataBuilder data = new TimeSeriesDataBuilder();
    TimeSeriesBuilder series = new TimeSeriesBuilder()
        .identifier(seriesId(machine))
        .color(Optional.of("#00549F"))
        .name(machine == null ? "" : machine);
    for (int i = 0; i < own.size(); i++) {
      SimulatedActivitySample sample = own.get(i);
      series.addDatapoints(new TimeSeriesDataPointBuilder()
          .timestamp(sample.getTimestamp())
          .value(sample.isRunning() ? 1.0 : 0.0));
    }
    data.addSeries(series);
    simulatedChartKeys.put(machine, key);
    simulatedCharts.put(machine, data);
    return data;
  }

  /** The browser holds copies of the lists, so new samples replace them with fresh lists. */
  @Override
  public void notifyActivitySampleAdded(ActivitySample added) {
    List<ActivitySample> fresh = new ArrayList<ActivitySample>();
    List<ActivitySample> current = getActivitySamples();
    boolean known = false;
    for (int i = 0; current != null && i < current.size(); i++) {
      fresh.add(current.get(i));
      if (current.get(i).getGemId() == added.getGemId()) {
        known = true;
      }
    }
    if (!known) {
      fresh.add(added);
    }
    setActivitySamples(fresh);
  }

  @Override
  public void notifyActivitySampleDeleted(long gemId) {
    List<ActivitySample> fresh = new ArrayList<ActivitySample>();
    List<ActivitySample> current = getActivitySamples();
    for (int i = 0; current != null && i < current.size(); i++) {
      if (current.get(i).getGemId() != gemId) {
        fresh.add(current.get(i));
      }
    }
    setActivitySamples(fresh);
  }

  @Override
  public void notifySimulatedActivitySampleAdded(SimulatedActivitySample added) {
    setSimulatedSamples(SimulatedTwinLogic.withAdded(getSimulatedSamples(), added));
  }

  @Override
  public void notifySimulatedActivitySampleDeleted(long gemId) {
    setSimulatedSamples(SimulatedTwinLogic.without(getSimulatedSamples(), gemId));
  }

  /** The browser holds a copy of the list, so a new package replaces it with a fresh list. */
  @Override
  public void notifySimPackageAdded(SimPackage added) {
    setSimPackages(PackageTrackingLogic.withAdded(getSimPackages(), added));
  }

  @Override
  public void notifySimPackageDeleted(long gemId) {
    setSimPackages(PackageTrackingLogic.without(getSimPackages(), gemId));
  }
}
