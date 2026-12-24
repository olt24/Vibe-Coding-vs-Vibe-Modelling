package gui;

import ftdt.ActivitySample;
import ftdt.ConveyorBeltTwin;
import ftdt.HighBayTwin;
import ftdt.MachineData;
import ftdt.MachineState;
import ftdt.MultiProcessingTwin;
import ftdt.SimPackage;
import ftdt.SimulatedTwin;
import ftdt.SimulationService;
import ftdt.SortingLineTwin;
import ftdt.VacuumGripperTwin;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesBuilder;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataBuilder;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataPointBuilder;
import umlp.jsweet.extension.annotation.Component;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.function.Consumer;

@Component
public class Monitoring extends MonitoringTOP {

  /** Machine names in the process order of SRS Table 1.2. */
  private static final String[] PROCESS_ORDER = {
      "SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
      "MultiProcessing01", "HighBay01"
  };

  /** How many activity samples a chart shows. */
  private static final int CHART_SAMPLES = 60;

  /* The chart redraws whenever it is handed a new object, so each machine keeps its own until its
   * samples change. */
  private final Map<String, TimeSeriesData> chartData = new HashMap<>();
  private final Map<String, String> chartKeys = new HashMap<>();

  /** A fresh list of the live twins in process order. */
  @Override
  public List<MachineData> getLiveTwins(List<SortingLineTwin> sortingLines,
                                        List<VacuumGripperTwin> vacuumGrippers,
                                        List<ConveyorBeltTwin> conveyorBelts,
                                        List<MultiProcessingTwin> multiProcessings,
                                        List<HighBayTwin> highBays) {
    List<MachineData> all = new ArrayList<>();
    if (sortingLines != null) {
      for (SortingLineTwin twin : sortingLines) {
        all.add(twin);
      }
    }
    if (vacuumGrippers != null) {
      for (VacuumGripperTwin twin : vacuumGrippers) {
        all.add(twin);
      }
    }
    if (conveyorBelts != null) {
      for (ConveyorBeltTwin twin : conveyorBelts) {
        all.add(twin);
      }
    }
    if (multiProcessings != null) {
      for (MultiProcessingTwin twin : multiProcessings) {
        all.add(twin);
      }
    }
    if (highBays != null) {
      for (HighBayTwin twin : highBays) {
        all.add(twin);
      }
    }

    List<MachineData> ordered = new ArrayList<>();
    for (String machineName : PROCESS_ORDER) {
      for (MachineData twin : all) {
        if (machineName.equals(twin.getMachineName())) {
          ordered.add(twin);
        }
      }
    }
    return ordered;
  }

  /* The states of the line schematic. The GUI generator allows one helper name only with one kind of
   * arguments, so each machine has its own. */
  @Override
  public MachineState getSortingLine01State(List<SortingLineTwin> sortingLines, List<SimulatedTwin> simulatedTwins) {
    return findState("SortingLine01", getLiveTwins(sortingLines, null, null, null, null), simulatedTwins);
  }

  @Override
  public MachineState getVacuumGripper02State(List<VacuumGripperTwin> vacuumGrippers, List<SimulatedTwin> simulatedTwins) {
    return findState("VacuumGripper02", getLiveTwins(null, vacuumGrippers, null, null, null), simulatedTwins);
  }

  @Override
  public MachineState getConveyorBelt01State(List<ConveyorBeltTwin> conveyorBelts, List<SimulatedTwin> simulatedTwins) {
    return findState("ConveyorBelt01", getLiveTwins(null, null, conveyorBelts, null, null), simulatedTwins);
  }

  @Override
  public MachineState getVacuumGripper01State(List<VacuumGripperTwin> vacuumGrippers, List<SimulatedTwin> simulatedTwins) {
    return findState("VacuumGripper01", getLiveTwins(null, vacuumGrippers, null, null, null), simulatedTwins);
  }

  @Override
  public MachineState getMultiProcessing01State(List<MultiProcessingTwin> multiProcessings, List<SimulatedTwin> simulatedTwins) {
    return findState("MultiProcessing01", getLiveTwins(null, null, null, multiProcessings, null), simulatedTwins);
  }

  @Override
  public MachineState getHighBay01State(List<HighBayTwin> highBays, List<SimulatedTwin> simulatedTwins) {
    return findState("HighBay01", getLiveTwins(null, null, null, null, highBays), simulatedTwins);
  }

  /* The state to show for a machine: of its simulated twin during a run, else of its live twin; IDLE
   * as long as the twin is not there. Not generic: JSweet silently drops the loop of a method that
   * iterates a List of a type variable. */
  public MachineState findState(String machineName, List<MachineData> twins,
                                List<SimulatedTwin> simulatedTwins) {
    SimulatedTwin simulated = shownSimulation(machineName, simulatedTwins);
    if (simulated != null) {
      return simulatedStateOf(simulated);
    }
    for (MachineData twin : twins) {
      if (machineName.equals(twin.getMachineName())) {
        return stateOf(twin);
      }
    }
    return MachineState.IDLE;
  }

  /* A method of its own with the twin as parameter, so that the page observes the state it shows. */
  public MachineState stateOf(MachineData twin) {
    return twin.getState();
  }

  /** "Live", or the run whose simulated twins are shown (MON-5). */
  @Override
  public String getSourceText() {
    return sourceOf(SimulationServiceAccess.service());
  }

  public String sourceOf(SimulationService service) {
    return service.isRunActive() ? "Simulation — run " + service.getActiveRunId() : "Live";
  }

  /* The simulated twin to show for a machine, or null while the live twin is to be shown. */
  public SimulatedTwin shownSimulation(String machineName, List<SimulatedTwin> simulatedTwins) {
    if (simulatedTwins == null || !isRunActive(SimulationServiceAccess.service())) {
      return null;
    }
    for (SimulatedTwin candidate : simulatedTwins) {
      if (isSimulationOf(candidate, machineName)) {
        return candidate;
      }
    }
    return null;
  }

  public boolean isSimulationOf(SimulatedTwin candidate, String machineName) {
    return machineName.equals(candidate.getMachineName());
  }

  public MachineState simulatedStateOf(SimulatedTwin simulated) {
    return simulated.getState();
  }

  public String stateNameOf(SimulatedTwin simulated) {
    return simulated.getStateName();
  }

  /** The values of a simulated twin in the details (MON-3). */
  public List<String> simulationDetailsOf(SimulatedTwin simulated) {
    List<String> lines = new ArrayList<>();
    lines.add("state: " + simulated.getState().name());
    lines.add("stateName: " + simulated.getStateName());
    lines.add("overload: " + simulated.getOverloadPercent() + " % of HEAT_THRESHOLD");
    lines.add("overheatingCounter: " + simulated.getOverheatingCounter());
    return lines;
  }

  /** The packages to draw in the schematic: those in the line while a run is active (MON-2). */
  @Override
  public List<SimPackage> getLinePackages(List<SimPackage> simPackages) {
    List<SimPackage> line = new ArrayList<>();
    if (!isRunActive(SimulationServiceAccess.service())) {
      return line;
    }
    for (SimPackage candidate : Packages.newestFirst(simPackages)) {
      if (isInLine(candidate)) {
        line.add(0, candidate);
      }
    }
    return line;
  }

  /* Methods of their own with domain parameters, so that the page observes what it draws. */
  public boolean isRunActive(SimulationService service) {
    return service.isRunActive();
  }

  public boolean isInLine(SimPackage candidate) {
    return !candidate.isCompleted();
  }

  @Override
  public Consumer<Void> openDetails(String machineName) {
    return unused -> {
      setSelectedMachine(machineName);
      setDetailsOpen(true);
    };
  }

  @Override
  public String getStateText(MachineData twin, List<SimulatedTwin> simulatedTwins) {
    SimulatedTwin simulated = shownSimulation(twin.getMachineName(), simulatedTwins);
    return simulated != null ? simulatedStateOf(simulated).name() : stateOf(twin).name();
  }

  /** The most telling values of a machine in one line; during a run the name of its simulated state. */
  @Override
  public String getSummary(MachineData twin, List<SimulatedTwin> simulatedTwins) {
    SimulatedTwin simulated = shownSimulation(twin.getMachineName(), simulatedTwins);
    return simulated != null ? stateNameOf(simulated) : liveSummaryOf(twin);
  }

  public String liveSummaryOf(MachineData twin) {
    if (twin instanceof SortingLineTwin) {
      SortingLineTwin sorting = (SortingLineTwin) twin;
      return "conveyor " + onOff(sorting.isConveyorRunning())
          + " · colour " + sorting.getColorPresent().name()
          + " · branch " + sorting.getEjectedToBranch().name();
    }
    if (twin instanceof VacuumGripperTwin) {
      VacuumGripperTwin gripper = (VacuumGripperTwin) twin;
      return "rotation " + oneDecimal(gripper.getRotation()) + "°"
          + " · height " + gripper.getHeight() + " mm"
          + " · forward " + gripper.getForward() + " mm";
    }
    if (twin instanceof ConveyorBeltTwin) {
      ConveyorBeltTwin belt = (ConveyorBeltTwin) twin;
      return "forward " + onOff(belt.isForward()) + " · conveyor " + onOff(belt.isConveyorRunning());
    }
    if (twin instanceof MultiProcessingTwin) {
      MultiProcessingTwin processing = (MultiProcessingTwin) twin;
      List<String> active = new ArrayList<>();
      addIf(active, processing.isTurntablePosVacuum(), "turntable at vacuum");
      addIf(active, processing.isTurntablePosBelt(), "turntable at belt");
      addIf(active, processing.isTurntablePosSaw(), "turntable at saw");
      addIf(active, processing.isSensOven(), "oven sensor");
      addIf(active, processing.isOvenLight(), "oven light");
      addIf(active, processing.isCompressorOn(), "compressor");
      return "gripper " + processing.getGripperPosition().name() + " · " + listed(active);
    }
    if (twin instanceof HighBayTwin) {
      HighBayTwin highBay = (HighBayTwin) twin;
      List<String> active = new ArrayList<>();
      addIf(active, highBay.isCantileverForward(), "cantilever forward");
      addIf(active, highBay.isCantileverBackward(), "cantilever backward");
      addIf(active, highBay.isCantileverUp(), "cantilever up");
      addIf(active, highBay.isCantileverDown(), "cantilever down");
      addIf(active, highBay.isConveyorForward(), "conveyor forward");
      addIf(active, highBay.isConveyorBackward(), "conveyor backward");
      return "horizontal " + highBay.getHorizontal() + " · height " + highBay.getHeight() + " · " + listed(active);
    }
    return "";
  }

  /**
   * The state, timestamp and every attribute of SRS Table 3.1 of the selected machine; during a run
   * under the heading "live", followed by the values of its simulated twin under "simulation".
   */
  @Override
  public List<String> getDetailLines(String machineName,
                                     List<SortingLineTwin> sortingLines,
                                     List<VacuumGripperTwin> vacuumGrippers,
                                     List<ConveyorBeltTwin> conveyorBelts,
                                     List<MultiProcessingTwin> multiProcessings,
                                     List<HighBayTwin> highBays,
                                     List<SimulatedTwin> simulatedTwins) {
    List<String> lines = new ArrayList<>();
    for (MachineData twin : getLiveTwins(sortingLines, vacuumGrippers, conveyorBelts, multiProcessings, highBays)) {
      if (twin.getMachineName().equals(machineName)) {
        lines = detailsOf(twin);
      }
    }
    SimulatedTwin simulated = shownSimulation(machineName, simulatedTwins);
    if (simulated != null) {
      lines.add(0, "live");
      lines.add("simulation");
      for (String line : simulationDetailsOf(simulated)) {
        lines.add(line);
      }
    }
    return lines;
  }

  /* A method of its own with the twin as parameter, so that the page observes the twin it shows. */
  public List<String> detailsOf(MachineData twin) {
    List<String> lines = new ArrayList<>();
    lines.add("state: " + twin.getState().name());
    lines.add("timestamp: " + getTimestampText(twin));
    if (twin instanceof SortingLineTwin) {
      SortingLineTwin sorting = (SortingLineTwin) twin;
      lines.add("conveyorRunning: " + sorting.isConveyorRunning());
      lines.add("colorPresent: " + sorting.getColorPresent().name());
      lines.add("ejectedToBranch: " + sorting.getEjectedToBranch().name());
    } else if (twin instanceof VacuumGripperTwin) {
      VacuumGripperTwin gripper = (VacuumGripperTwin) twin;
      lines.add("rotation: " + oneDecimal(gripper.getRotation()) + "°");
      lines.add("height: " + gripper.getHeight() + " mm");
      lines.add("forward: " + gripper.getForward() + " mm");
    } else if (twin instanceof ConveyorBeltTwin) {
      ConveyorBeltTwin belt = (ConveyorBeltTwin) twin;
      lines.add("forward: " + belt.isForward());
      lines.add("conveyorRunning: " + belt.isConveyorRunning());
    } else if (twin instanceof MultiProcessingTwin) {
      MultiProcessingTwin processing = (MultiProcessingTwin) twin;
      lines.add("gripperPosition: " + processing.getGripperPosition().name());
      lines.add("turntablePosVacuum: " + processing.isTurntablePosVacuum());
      lines.add("turntablePosBelt: " + processing.isTurntablePosBelt());
      lines.add("turntablePosSaw: " + processing.isTurntablePosSaw());
      lines.add("sensOven: " + processing.isSensOven());
      lines.add("ovenLight: " + processing.isOvenLight());
      lines.add("compressorOn: " + processing.isCompressorOn());
    } else if (twin instanceof HighBayTwin) {
      HighBayTwin highBay = (HighBayTwin) twin;
      lines.add("cantileverForward: " + highBay.isCantileverForward());
      lines.add("cantileverBackward: " + highBay.isCantileverBackward());
      lines.add("cantileverUp: " + highBay.isCantileverUp());
      lines.add("cantileverDown: " + highBay.isCantileverDown());
      lines.add("conveyorForward: " + highBay.isConveyorForward());
      lines.add("conveyorBackward: " + highBay.isConveyorBackward());
      lines.add("horizontal: " + highBay.getHorizontal());
      lines.add("height: " + highBay.getHeight());
    }
    return lines;
  }

  /** The newest samples of a machine as a series of 1 (running) and 0. */
  @Override
  public TimeSeriesData computeActivityData(String machineName, List<ActivitySample> samples) {
    List<ActivitySample> recent = recentSamples(machineName, samples);
    String key = "none";
    if (!recent.isEmpty()) {
      key = recent.size() + ":" + recent.get(0).getGemId() + ":" + recent.get(recent.size() - 1).getGemId();
    }
    if (key.equals(chartKeys.get(machineName))) {
      return chartData.get(machineName);
    }

    TimeSeriesBuilder series = new TimeSeriesBuilder()
        .identifier(1L)
        .name("RUNNING")
        .color(Optional.of("#2e8b57"));
    for (ActivitySample sample : recent) {
      series.addDatapoints(new TimeSeriesDataPointBuilder()
          .timestamp(sample.getTimestamp())
          .value(sample.isRunning() ? 1.0 : 0.0));
    }
    TimeSeriesDataBuilder data = new TimeSeriesDataBuilder();
    data.addSeries(series);
    chartKeys.put(machineName, key);
    chartData.put(machineName, data);
    return data;
  }

  /** The newest samples of a machine, oldest first: simulated ones during a run, else live ones. */
  private List<ActivitySample> recentSamples(String machineName, List<ActivitySample> samples) {
    List<ActivitySample> own = new ArrayList<>();
    boolean simulated = isRunActive(SimulationServiceAccess.service());
    if (samples != null) {
      for (ActivitySample sample : samples) {
        // a sample that is still being loaded has no values yet
        if (machineName.equals(sample.getMachineName()) && sample.getTimestamp() != null
            && isSimulated(sample) == simulated) {
          int position = own.size();
          while (position > 0 && own.get(position - 1).getGemId() > sample.getGemId()) {
            position--;
          }
          own.add(position, sample);
        }
      }
    }
    List<ActivitySample> recent = new ArrayList<>();
    for (int i = Math.max(0, own.size() - CHART_SAMPLES); i < own.size(); i++) {
      recent.add(own.get(i));
    }
    return recent;
  }

  public boolean isSimulated(ActivitySample sample) {
    return sample.isSimulated();
  }

  /** The timestamp as yyyy-MM-dd HH:mm:ss. */
  public String getTimestampText(MachineData twin) {
    LocalDateTime time = twin.getTimestamp();
    if (time == null) {
      return "";
    }
    return formatDateTime(time);
  }

  /*
   * JSweet transpiles the LocalDateTime getters to the UTC getters of a JavaScript Date, while the
   * runtime reads server timestamps as local time. The browser therefore uses the replacement below,
   * which reads the local fields; the Java body is what runs in JVM tests.
   */
  @jsweet.lang.Replace("const date = new Date(<any>time); "
      + "const two = (value: number) => (value < 10 ? '0' : '') + value; "
      + "return date.getFullYear() + '-' + two(date.getMonth() + 1) + '-' + two(date.getDate()) + ' ' "
      + "+ two(date.getHours()) + ':' + two(date.getMinutes()) + ':' + two(date.getSeconds());")
  private String formatDateTime(LocalDateTime time) {
    return time.getYear() + "-" + twoDigits(time.getMonthValue()) + "-" + twoDigits(time.getDayOfMonth())
        + " " + twoDigits(time.getHour()) + ":" + twoDigits(time.getMinute()) + ":" + twoDigits(time.getSecond());
  }

  private String twoDigits(int value) {
    return value < 10 ? "0" + value : "" + value;
  }

  /** A non-negative number with one decimal, the same in Java and in the browser. */
  private String oneDecimal(double value) {
    int tenths = (int) Math.round(value * 10);
    int whole = tenths / 10;
    return whole + "." + (tenths - whole * 10);
  }

  private String onOff(boolean value) {
    return value ? "on" : "off";
  }

  private void addIf(List<String> list, boolean condition, String text) {
    if (condition) {
      list.add(text);
    }
  }

  private String listed(List<String> active) {
    if (active.isEmpty()) {
      return "nothing active";
    }
    String text = active.get(0);
    for (int i = 1; i < active.size(); i++) {
      text = text + ", " + active.get(i);
    }
    return text;
  }
}
