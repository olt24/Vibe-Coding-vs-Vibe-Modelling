package gui;

import ftdt.FtdtManager;
import ftdt.Goal;
import ftdt.MachineResult;
import ftdt.OptimizationRequest;
import ftdt.OptimizationService;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.Suggestion;
import mc.fenix.charts.gembarcharttypes.GemBarChartData;
import mc.fenix.charts.gemlinecharttypes.GemLineChartData;
import umlp.guiutil.Router;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.function.Consumer;

@Component
public class RunView extends RunViewTOP {

  /** Machine names in the process order of SRS Table 1.2. */
  private static final String[] PROCESS_ORDER = {
      "SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
      "MultiProcessing01", "HighBay01"
  };

  private static final int MINUTE_CHART_LIMIT = 300;

  /** The request of the suggestions on screen, 0 if there is none. */
  private long requestId = 0;
  private List<Suggestion> suggestions = new ArrayList<>();
  /** What was not kept fixed in that request. */
  private List<String> freeParameters = new ArrayList<>();
  /** Counts what makes an answer still on its way out of date. */
  private int askings = 0;
  private boolean left = false;

  private final Map<String, GemBarChartData> barData = new HashMap<>();
  private final Map<String, String> barKeys = new HashMap<>();
  private GemLineChartData lineData;
  private String lineKey = "";

  /*
   * The generated loading of the run of the address fails for an ID without a run, so the page asks
   * whether there is one (ANA-3). A run loaded this way also reports its changes.
   */
  @Override
  public void initRun() {
    // the suggestions on screen belong to the run shown before
    forgetSuggestions();
    setSearched(false);
    SimulationRun found = null;
    if (gui_RunView_run_RoutingId != null) {
      long wanted = gui_RunView_run_RoutingId;
      Optional<SimulationRun> loaded = FtdtManager.simulationRunOpt(wanted);
      if (loaded.isPresent()) {
        found = loaded.get();
      }
    }
    setRunInternal(found);
    setSearched(true);
    // the generated method, which this one replaces, goes on to give the other variables their
    // values; they are not given again when the page shows another run
    initSearched();
  }

  @Override
  public Boolean isMissing(SimulationRun run, Boolean searched) {
    return searched && run == null;
  }

  @Override
  public Boolean isFound(SimulationRun run) {
    return run != null;
  }

  @Override
  public Boolean isStillRunning(SimulationRun run) {
    return runningOf(run);
  }

  @Override
  public Boolean isFinished(SimulationRun run) {
    return !runningOf(run);
  }

  /* A method of its own with the run as parameter, so that the page observes its end. */
  public boolean runningOf(SimulationRun run) {
    return run.isRunning();
  }

  @Override
  public String getTitle(SimulationRun run) {
    return run.getName();
  }

  /** The run's parameters of SRS Table 3.2. */
  @Override
  public List<String> getParameterLines(SimulationRun run) {
    // a list is read once at the start even while its part of the page is hidden
    if (run == null) {
      return new ArrayList<>();
    }
    return parameterLinesOf(run.getParams());
  }

  public List<String> parameterLinesOf(SimulationParameters parameters) {
    int minutes = durationMinutesOf(parameters);
    List<String> lines = new ArrayList<>();
    lines.add("Simulated duration T: " + minutes + " min");
    lines.add("speedMultiplier s: " + parameters.getSpeedMultiplier());
    lines.add("packageGenerationInterval g: " + RunTexts.oneDecimal(parameters.getPackageGenerationInterval()) + " min");
    int machine = 0;
    for (Double multiplier : parameters.getMachinePowerMultipliersList()) {
      lines.add("m " + PROCESS_ORDER[machine] + ": " + RunTexts.oneDecimal(multiplier));
      machine++;
    }
    return lines;
  }

  /** The stored results of SRS Table 4.3, and the energy per package computed from them. */
  @Override
  public List<String> getResultLines(SimulationRun run) {
    List<String> lines = new ArrayList<>();
    if (run == null) {
      return lines;
    }
    lines.add("expectedPackages: " + run.getExpectedPackages());
    lines.add("generatedPackages: " + run.getGeneratedPackages());
    lines.add("estimatedThroughput: " + run.getEstimatedThroughput() + " packages/h");
    lines.add("realThroughput: " + RunTexts.twoDecimals(run.getRealThroughput()) + " packages/h");
    lines.add("estimatedTimePerPackage: " + run.getEstimatedTimePerPackage() + " min");
    lines.add("realTimePerPackage: " + RunTexts.twoDecimals(run.getRealTimePerPackage()) + " min");
    String perHour = "";
    int hour = 0;
    for (Integer packages : run.getPackagesPerHourList()) {
      perHour = perHour + (hour == 0 ? "" : ", ") + "h" + hour + ": " + packages;
      hour++;
    }
    lines.add("packagesPerHour: " + (hour == 0 ? "-" : perHour));
    lines.add("totalEnergy: " + RunTexts.twoDecimals(run.getTotalEnergy()) + " Wh");
    double perPackage = run.getGeneratedPackages() == 0 ? 0 : run.getTotalEnergy() / run.getGeneratedPackages();
    lines.add("energyPerPackage: " + RunTexts.twoDecimals(perPackage) + " Wh");
    return lines;
  }

  /** The results of the machines in process order. */
  @Override
  public List<MachineResult> getMachineRows(SimulationRun run) {
    List<MachineResult> rows = new ArrayList<>();
    if (run == null) {
      return rows;
    }
    for (String machineName : PROCESS_ORDER) {
      for (MachineResult candidate : run.getResultsList()) {
        if (isResultOf(candidate, machineName)) {
          rows.add(candidate);
        }
      }
    }
    return rows;
  }

  public boolean isResultOf(MachineResult candidate, String machineName) {
    return machineName.equals(candidate.getMachineName());
  }

  @Override
  public String getMachineName(MachineResult machine) {
    return machine.getMachineName();
  }

  @Override
  public String getEnergyText(MachineResult machine) {
    return RunTexts.twoDecimals(machine.getEnergy());
  }

  /** The machine's share of the energy of all six, in percent (ANA-5). */
  @Override
  public String getShareText(SimulationRun run, MachineResult machine) {
    double sum = 0;
    for (MachineResult result : run.getResultsList()) {
      sum += energyOf(result);
    }
    return RunTexts.twoDecimals(sum == 0 ? 0 : energyOf(machine) / sum * 100);
  }

  @Override
  public String getPerPackageText(SimulationRun run, MachineResult machine) {
    int packages = generatedOf(run);
    return RunTexts.twoDecimals(packages == 0 ? 0 : energyOf(machine) / packages);
  }

  /** The machine or machines with the most overheating events, none if there were none (ANA-5). */
  @Override
  public String getMostOverheatedText(SimulationRun run) {
    int most = 0;
    String names = "";
    for (MachineResult result : getMachineRows(run)) {
      int events = overheatingsOf(result);
      if (events > most) {
        most = events;
        names = result.getMachineName();
      } else if (events == most && most > 0) {
        names = names + ", " + result.getMachineName();
      }
    }
    return most == 0 ? "No machine overheated." : "Most overheating events: " + names + " (" + most + ")";
  }

  @Override
  public GemBarChartData getOverheatingData(SimulationRun run) {
    List<Double> values = new ArrayList<>();
    for (MachineResult result : getMachineRows(run)) {
      values.add((double) overheatingsOf(result));
    }
    return barsOf("overheating", run, "overheating events", machineLabels(), values);
  }

  @Override
  public GemBarChartData getPerHourData(SimulationRun run) {
    List<String> labels = new ArrayList<>();
    List<Double> values = new ArrayList<>();
    for (Integer packages : run.getPackagesPerHourList()) {
      labels.add("h" + values.size());
      values.add((double) packages);
    }
    return barsOf("perHour", run, "packages", labels, values);
  }

  @Override
  public GemBarChartData getThroughputData(SimulationRun run) {
    int estimated = run.getEstimatedThroughput();
    double real = run.getRealThroughput();
    List<String> labels = new ArrayList<>();
    labels.add("estimated " + estimated);
    labels.add("real " + RunTexts.twoDecimals(real));
    return barsOf("throughput", run, "packages/h", labels, pair(estimated, real));
  }

  @Override
  public GemBarChartData getPackageTimeData(SimulationRun run) {
    int estimated = run.getEstimatedTimePerPackage();
    double real = run.getRealTimePerPackage();
    List<String> labels = new ArrayList<>();
    labels.add("estimated " + estimated + " min");
    labels.add("real " + RunTexts.twoDecimals(real) + " min");
    return barsOf("packageTime", run, "min", labels, pair(estimated, real));
  }

  @Override
  public GemBarChartData getEnergyMachineData(SimulationRun run) {
    List<Double> values = new ArrayList<>();
    for (MachineResult result : getMachineRows(run)) {
      values.add(energyOf(result));
    }
    return barsOf("energyMachine", run, "Wh", machineLabels(), values);
  }

  /* Per simulated minute for runs of at most 300 min, per hour for longer ones (interpretation 8). */
  @Override
  public GemLineChartData getEnergyTimeData(SimulationRun run) {
    boolean byMinute = durationMinutesOf(run.getParams()) <= MINUTE_CHART_LIMIT;
    int size = byMinute ? run.getEnergySeriesMinutesList().size() : run.getEnergySeriesList().size();
    // the series of a finished run does not change, and may be long: read it once
    String key = run.getGemId() + ":" + byMinute + ":" + size;
    if (!key.equals(lineKey)) {
      List<String> labels = new ArrayList<>();
      List<Double> values = new ArrayList<>();
      for (Double energy : byMinute ? run.getEnergySeriesMinutesList() : run.getEnergySeriesList()) {
        labels.add(values.size() + (byMinute ? " min" : " h"));
        values.add(energy);
      }
      lineData = RunCharts.line(byMinute ? "total energy per minute (Wh)" : "total energy per hour (Wh)", labels, values);
      lineKey = key;
    }
    return lineData;
  }

  /* Suggestions (OPT-1, OPT-2, OPT-4, OPT-5). */

  /** Asks for suggestions with what is ticked to be kept fixed. */
  @Override
  public Consumer<Void> requestSuggestions() {
    return unused -> {
      SimulationRun run = getRun();
      if (run == null) {
        return;
      }
      forgetSuggestions();
      int asked = askings;
      // what is fixed now is what the table of these suggestions leaves out
      List<String> free = new ArrayList<>();
    if (!isFixG()) {
      free.add("g");
    }
    if (!isFixSortingLine01()) {
      free.add("SortingLine01");
    }
    if (!isFixVacuumGripper02()) {
      free.add("VacuumGripper02");
    }
    if (!isFixConveyorBelt01()) {
      free.add("ConveyorBelt01");
    }
    if (!isFixVacuumGripper01()) {
      free.add("VacuumGripper01");
    }
    if (!isFixMultiProcessing01()) {
      free.add("MultiProcessing01");
    }
    if (!isFixHighBay01()) {
      free.add("HighBay01");
    }
      long id = OptimizationService.executeRequestSuggestions(run.getGemId(), isFixG(), isFixSortingLine01(), isFixVacuumGripper02(), isFixConveyorBelt01(), isFixVacuumGripper01(), isFixMultiProcessing01(), isFixHighBay01()).get();
      if (id <= 0) {
        return;
      }
      if (left || asked != askings) {
        // nobody waits for this one any more
        OptimizationService.executeDiscardRequest(id);
        return;
      }
      requestId = id;
      List<Suggestion> loaded = new ArrayList<>();
      Optional<OptimizationRequest> request = FtdtManager.optimizationRequestOpt(id);
      if (request.isPresent()) {
        for (Suggestion suggestion : request.get().getSuggestionsList()) {
          loaded.add(suggestion);
        }
      }
      suggestions = loaded;
      freeParameters = free;
      setSuggestionLoads(getSuggestionLoads() + 1);
    };
  }

  /** Discards the request of this view, and any that is still on its way. */
  private void forgetSuggestions() {
    askings++;
    if (requestId > 0) {
      OptimizationService.executeDiscardRequest(requestId);
      requestId = 0;
      suggestions = new ArrayList<>();
      freeParameters = new ArrayList<>();
      setSuggestionLoads(getSuggestionLoads() + 1);
    }
  }

  @Override
  public void destroy() {
    left = true;
    forgetSuggestions();
    super.destroy();
  }

  @Override
  public Boolean hasSuggestions(Integer suggestionLoads) {
    return suggestions.size() > 0;
  }

  @Override
  public Boolean hasFreeParameters(Integer suggestionLoads) {
    return freeParameters.size() > 0;
  }

  @Override
  public Boolean isEverythingFixed(Integer suggestionLoads) {
    return freeParameters.size() == 0;
  }

  @Override
  public List<String> getFreeParameters(Integer suggestionLoads) {
    return freeParameters;
  }

  /* Choosing a goal only changes which suggestion is shown (OPT-4). */
  @Override
  public Consumer<Void> showMostPackages() {
    return unused -> setShownGoal(0);
  }

  @Override
  public Consumer<Void> showLeastEnergy() {
    return unused -> setShownGoal(1);
  }

  @Override
  public Consumer<Void> showLeastEnergyPerPackage() {
    return unused -> setShownGoal(2);
  }

  @Override
  public String getGoalText(Integer shownGoal) {
    if (shownGoal == 1) {
      return "Suggestion for the least energy per hour";
    }
    return shownGoal == 2 ? "Suggestion for the least energy per package" : "Suggestion for the most packages per hour";
  }

  /** The run's value of g or of a machine's multiplier. */
  @Override
  public String getCurrentText(SimulationRun run, String free) {
    return RunTexts.oneDecimal(currentOf(run, free));
  }

  public double currentOf(SimulationRun run, String parameter) {
    if (parameter.equals("g")) {
      return run.getVectorG();
    }
    if (parameter.equals("SortingLine01")) {
      return run.getVectorMSortingLine01();
    }
    if (parameter.equals("VacuumGripper02")) {
      return run.getVectorMVacuumGripper02();
    }
    if (parameter.equals("ConveyorBelt01")) {
      return run.getVectorMConveyorBelt01();
    }
    if (parameter.equals("VacuumGripper01")) {
      return run.getVectorMVacuumGripper01();
    }
    if (parameter.equals("MultiProcessing01")) {
      return run.getVectorMMultiProcessing01();
    }
    return run.getVectorMHighBay01();
  }

  @Override
  public String getSuggestedText(Integer shownGoal, Integer suggestionLoads, String free) {
    Suggestion shown = suggestionFor(shownGoal);
    return shown == null ? "" : RunTexts.oneDecimal(suggestedOf(shown, free));
  }

  public double suggestedOf(Suggestion suggestion, String parameter) {
    if (parameter.equals("g")) {
      return suggestion.getPackageGenerationInterval();
    }
    List<Double> multipliers = multipliersOf(suggestion);
    for (int machine = 0; machine < PROCESS_ORDER.length; machine++) {
      if (PROCESS_ORDER[machine].equals(parameter)) {
        return multipliers.get(machine);
      }
    }
    return 0;
  }

  private List<Double> multipliersOf(Suggestion suggestion) {
    List<Double> multipliers = new ArrayList<>();
    for (Double multiplier : suggestion.getMachinePowerMultipliersList()) {
      multipliers.add(multiplier);
    }
    return multipliers;
  }

  private Suggestion suggestionFor(int shownGoal) {
    Goal goal = shownGoal == 1 ? Goal.MIN_ENERGY_PER_HOUR
        : shownGoal == 2 ? Goal.MIN_ENERGY_PER_PACKAGE : Goal.MAX_PACKAGES_PER_HOUR;
    for (Suggestion candidate : suggestions) {
      if (candidate.getGoal() == goal) {
        return candidate;
      }
    }
    return null;
  }

  /** Opens the simulation page with the shown suggestion filled in (OPT-5). */
  @Override
  public Consumer<Void> useValues() {
    return unused -> {
      Suggestion shown = suggestionFor(getShownGoal());
      if (shown == null) {
        return;
      }
      List<String> entries = new ArrayList<>();
      entries.add("" + shown.getSimulationDays());
      entries.add("" + shown.getSimulationHours());
      entries.add("" + shown.getSimulationMinutes());
      entries.add("" + shown.getSpeedMultiplier());
      entries.add(RunTexts.oneDecimal(shown.getPackageGenerationInterval()));
      for (Double multiplier : multipliersOf(shown)) {
        entries.add(RunTexts.oneDecimal(multiplier));
      }
      SuggestionPrefill.offer(entries);
      Router.navigate("gui", "Simulation");
    };
  }

  /* A chart is drawn anew for every new object, so each keeps its own until its values change. */
  private GemBarChartData barsOf(String chart, SimulationRun run, String series, List<String> labels,
                                 List<Double> values) {
    String key = "" + run.getGemId();
    for (int i = 0; i < values.size(); i++) {
      key = key + ":" + labels.get(i) + "=" + values.get(i);
    }
    if (!key.equals(barKeys.get(chart))) {
      barKeys.put(chart, key);
      barData.put(chart, RunCharts.bars(series, labels, values));
    }
    return barData.get(chart);
  }

  private List<String> machineLabels() {
    List<String> labels = new ArrayList<>();
    for (String machineName : PROCESS_ORDER) {
      labels.add(machineName);
    }
    return labels;
  }

  private List<Double> pair(double first, double second) {
    List<Double> values = new ArrayList<>();
    values.add(first);
    values.add(second);
    return values;
  }

  /* Methods of their own with domain parameters, so that the page observes what it shows. */
  public double energyOf(MachineResult machine) {
    return machine.getEnergy();
  }

  public int overheatingsOf(MachineResult machine) {
    return machine.getOverheatingCounter();
  }

  public int generatedOf(SimulationRun run) {
    return run.getGeneratedPackages();
  }

  public int durationMinutesOf(SimulationParameters parameters) {
    return parameters.getSimulationDays() * 1440 + parameters.getSimulationHours() * 60
        + parameters.getSimulationMinutes();
  }

  @Override
  public String getOverheatingText(MachineResult machine) {
    return "" + machine.getOverheatingCounter();
  }

  @Override
  public String getStepsText(MachineResult machine) {
    return "" + machine.getProcessedSteps();
  }
}
