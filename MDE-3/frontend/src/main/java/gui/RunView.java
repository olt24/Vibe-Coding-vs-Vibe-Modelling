package gui;

import ftdt.FtdtManager;
import ftdt.Goal;
import ftdt.MachineResult;
import ftdt.OptimizationRequest;
import ftdt.OptimizationService;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.Suggestion;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.function.Consumer;
import mc.fenix.charts.gembarcharttypes.GemBarChartData;
import mc.fenix.charts.gembarcharttypes.GemBarChartDataBuilder;
import mc.fenix.charts.gemlinecharttypes.GemLineChartData;
import mc.fenix.charts.gemlinecharttypes.GemLineChartDataBuilder;
import mc.fenix.charts.gemlinecharttypes.GemLineChartEntry;
import mc.fenix.charts.gemlinecharttypes.GemLineChartEntryBuilder;
import umlp.jsweet.extension.annotation.Component;

/**
 * The results page of one run (SRS ANA-3). The generated initialisation of the run page
 * parameter would fail while the page starts if the id of the route does not exist; this class
 * replaces it, loads the run with the optional lookup and remembers whether it was found. The
 * parameter object and the six machine results are loaded once, asynchronously, into fields; the
 * figures are then read from these objects, so they stay current if the run is still running.
 */
@Component
public class RunView extends RunViewTOP {

  private boolean runFound;
  private SimulationParameters parameters;
  private List<MachineResult> machineResults = new ArrayList<MachineResult>();

  // ---------------------------------------------------------------- loading

  /** Replaces the generated initialisation of the run: an unknown id is not an error. */
  @Override
  @jsweet.lang.Async
  protected void initRun() {
    runFound = false;
    if (_runSetExternally) {
      loadChildren(getRun());
      runFound = true;
      initKeepG();
      return;
    }
    Integer id = gui_RunView_run_RoutingId;
    if (id != null) {
      Optional<SimulationRun> found = FtdtManager.simulationRunOpt(id);
      if (found.isPresent()) {
        SimulationRun run = found.get();
        setRunInternal(run);
        loadChildren(run);
        runFound = true;
        initKeepG();
        return;
      }
    }
    // the generated code also sets an empty run when there is no id; the guard hides it
    setRunInternal(FtdtManager.simulationRunBuilder());
    initKeepG();
  }

  /** Loads the parameters and the six machine results of a run, results in process order. */
  @jsweet.lang.Async
  private void loadChildren(SimulationRun run) {
    parameters = run.getParams();
    List<MachineResult> loaded = new ArrayList<MachineResult>();
    List<MachineResult> results = run.getResultsList();
    for (int i = 0; i < results.size(); i++) {
      MachineResult candidate = results.get(i);
      int at = 0;
      while (at < loaded.size() && RunFormat.machineIndex(loaded.get(at).getMachineName())
          <= RunFormat.machineIndex(candidate.getMachineName())) {
        at++;
      }
      loaded.add(at, candidate);
    }
    machineResults = loaded;
    buildCharts(run);
  }

  // ---------------------------------------------------------------- charts (SRS ANA-4, ANA-5)

  private static final String BLUE = "#00549f";
  private static final String GREEN = "#57ab27";
  private static final String RED = "#cc071e";

  private GemBarChartData overheatingData = new GemBarChartDataBuilder();
  private GemBarChartData packagesPerHourData = new GemBarChartDataBuilder();
  private GemBarChartData throughputData = new GemBarChartDataBuilder();
  private GemBarChartData timePerPackageData = new GemBarChartDataBuilder();
  private GemBarChartData machineEnergyData = new GemBarChartDataBuilder();
  private GemLineChartData energyData = new GemLineChartDataBuilder();
  private List<String> machineNames = new ArrayList<String>();
  private List<List<String>> tableRows = new ArrayList<List<String>>();
  private String mostOverheatingText = "";
  private String energyTitle = "";

  /**
   * Builds the chart data and the table texts once from the loaded results; the getters return
   * the same objects afterwards, because the chart components redraw at every new data object.
   */
  private void buildCharts(SimulationRun run) {
    List<String> names = new ArrayList<String>();
    List<Double> energies = new ArrayList<Double>();
    List<Integer> counters = new ArrayList<Integer>();
    for (int i = 0; i < machineResults.size(); i++) {
      MachineResult r = machineResults.get(i);
      names.add(r.getMachineName());
      energies.add(r.getEnergy());
      counters.add(r.getOverheatingCounter());
    }
    machineNames = names;
    overheatingData = RunChartData.barChart("Overheating events", names, RunChartData.doubles(counters), RED);
    machineEnergyData = RunChartData.barChart("Energy (Wh)", names, energies, BLUE);

    List<Integer> perHour = new ArrayList<Integer>();
    List<Integer> storedPerHour = run.getPackagesPerHourList();
    for (int i = 0; i < storedPerHour.size(); i++) {
      perHour.add(storedPerHour.get(i));
    }
    packagesPerHourData = RunChartData.barChart("Packages", RunCharts.hourLabels(perHour.size()),
        RunChartData.doubles(perHour), GREEN);

    List<String> pair = new ArrayList<String>();
    pair.add("Estimated");
    pair.add("Real");
    List<Double> throughput = new ArrayList<Double>();
    throughput.add((double) run.getEstimatedThroughput());
    throughput.add(run.getRealThroughput());
    throughputData = RunChartData.barChart("Packages per hour", pair, throughput, BLUE);
    List<Double> time = new ArrayList<Double>();
    time.add((double) run.getEstimatedTimePerPackage());
    time.add(run.getRealTimePerPackage());
    timePerPackageData = RunChartData.barChart("Minutes per package", pair, time, BLUE);

    long minutes = 0;
    if (parameters != null) {
      minutes = (long) parameters.getSimulationDays() * 1440L
          + (long) parameters.getSimulationHours() * 60L + parameters.getSimulationMinutes();
    }
    List<Double> series = new ArrayList<Double>();
    List<Double> storedSeries = run.getEnergySeriesList();
    for (int i = 0; i < storedSeries.size(); i++) {
      series.add(storedSeries.get(i));
    }
    GemLineChartEntryBuilder line = new GemLineChartEntryBuilder()
        .label("Energy (Wh)")
        .data(series)
        .borderColor(BLUE)
        .backgroundColor(BLUE)
        .pointBackgroundColor(BLUE);
    List<GemLineChartEntry> lines = new ArrayList<GemLineChartEntry>();
    lines.add(line);
    energyData = new GemLineChartDataBuilder().entries(lines)
        .labels(RunCharts.energyLabels(series.size()));
    energyTitle = RunCharts.energyTitle(minutes);

    List<Double> shares = RunCharts.shares(energies);
    List<List<String>> rows = new ArrayList<List<String>>();
    for (int i = 0; i < names.size(); i++) {
      rows.add(RunCharts.tableRow(names.get(i), energies.get(i), shares.get(i),
          RunCharts.energyPerPackage(energies.get(i), run.getGeneratedPackages()),
          counters.get(i)));
    }
    tableRows = rows;
    mostOverheatingText = RunCharts.mostOverheatingText(names, counters);
  }

  public GemBarChartData computeOverheatingData() {
    return overheatingData;
  }

  public GemBarChartData computePackagesPerHourData() {
    return packagesPerHourData;
  }

  public GemBarChartData computeThroughputData() {
    return throughputData;
  }

  public GemBarChartData computeTimePerPackageData() {
    return timePerPackageData;
  }

  public GemBarChartData computeMachineEnergyData() {
    return machineEnergyData;
  }

  public GemLineChartData computeEnergyData() {
    return energyData;
  }

  public String getEnergyChartTitle() {
    return energyTitle;
  }

  // ---------------------------------------------------------------- machine table

  public List<String> getTableHeaderCells() {
    return RunCharts.tableHeader();
  }

  /** The machine names in process order, one table row each. */
  public List<String> getTableMachines() {
    return machineNames;
  }

  /** The text of one cell: column 0 machine, 1 energy, 2 share, 3 energy per package, 4 events. */
  public String getTableCell(String machine, Integer column) {
    for (int i = 0; i < machineNames.size(); i++) {
      if (machineNames.get(i).equals(machine)) {
        return tableRows.get(i).get(column);
      }
    }
    return "";
  }

  public String getMostOverheatingText() {
    return mostOverheatingText;
  }

  // ---------------------------------------------------------------- suggestions (SRS OPT-1 to OPT-5)

  /** The request of this page (0 if none), the flags it was made with and its suggestions. */
  private long requestId = 0L;
  private boolean requested = false;
  private boolean requestFailed = false;
  private boolean handedOver = false;
  private boolean shownFixG = false;
  private boolean[] shownFixM = new boolean[6];
  private List<Suggestion> suggestions = new ArrayList<Suggestion>();
  private int goalIndex = 0;
  private List<List<String>> suggestionRows = new ArrayList<List<String>>();
  private String lastRoute = "";
  private int stateCounter = 0;

  /** Click handler of "Suggest parameters". */
  public Consumer<Void> requestSuggestions() {
    return v -> {
      runRequest();
    };
  }

  /**
   * Replaces the request of this page by a new one: the old request is discarded, the command is
   * sent with the checked flags and the new request of this run is read with its suggestions.
   */
  @jsweet.lang.Async
  public void runRequest() {
    if (!runFound) {
      return;
    }
    discardCurrent();
    boolean fixG = SuggestionRules.isTrue(isKeepG());
    boolean[] fixM = new boolean[] {SuggestionRules.isTrue(isKeepSortingLine01()),
        SuggestionRules.isTrue(isKeepVacuumGripper02()),
        SuggestionRules.isTrue(isKeepConveyorBelt01()),
        SuggestionRules.isTrue(isKeepVacuumGripper01()),
        SuggestionRules.isTrue(isKeepMultiProcessing01()),
        SuggestionRules.isTrue(isKeepHighBay01())};
    long runId = getRun().getGemId();
    requested = true;
    requestFailed = false;
    touchSuggestions();
    OptimizationService service = getOptimizationService();
    long before = service == null ? 0L : service.getLastRequestId();
    OptimizationService.executeRequestSuggestions(runId, fixG, fixM[0], fixM[1], fixM[2],
        fixM[3], fixM[4], fixM[5]);
    loadRequest(runId, fixG, fixM, before);
  }

  /**
   * Waits a moment: a request created by the command can reach the list of the client a little
   * after the command has answered. Native TypeScript in the browser, nothing on the JVM, where
   * everything has happened when the command returns.
   */
  @jsweet.lang.Async
  @jsweet.lang.Replace("await new Promise<void>(resolve => setTimeout(resolve, millis));")
  public void pause(int millis) {
  }

  /**
   * Finds the request that the command created and loads its three suggestions in goal order.
   * The singleton names the newest request; a list of requests that the client loaded before
   * would not show it, so no list is used. The value changes a moment after the command has
   * answered, so the page waits for it to differ from the value before the command.
   */
  @jsweet.lang.Async
  private void loadRequest(long runId, boolean fixG, boolean[] fixM, long before) {
    OptimizationRequest found = null;
    OptimizationService service = getOptimizationService();
    for (int attempt = 0; attempt < 20 && found == null && service != null; attempt++) {
      if (attempt > 0) {
        pause(250);
      }
      long id = service.getLastRequestId();
      if (id != before && id != 0L) {
        Optional<OptimizationRequest> candidate = FtdtManager.optimizationRequestOpt(id);
        if (candidate.isPresent() && candidate.get().getRunId() == runId) {
          found = candidate.get();
        }
      }
    }
    if (found == null) {
      requestFailed = true;
      touchSuggestions();
      return;
    }
    List<Suggestion> own = new ArrayList<Suggestion>();
    List<Suggestion> stored = found.getSuggestionsList();
    for (int i = 0; i < stored.size(); i++) {
      own.add(stored.get(i));
    }
    Goal[] order = new Goal[] {Goal.MAX_PACKAGES_PER_HOUR, Goal.MIN_ENERGY_PER_HOUR,
        Goal.MIN_ENERGY_PER_PACKAGE};
    List<Suggestion> ordered = new ArrayList<Suggestion>();
    for (int g = 0; g < order.length; g++) {
      for (int i = 0; i < own.size(); i++) {
        if (own.get(i).getGoal() == order[g]) {
          ordered.add(own.get(i));
        }
      }
    }
    requestId = found.getGemId();
    if (ordered.size() != SuggestionRules.goalCount()) {
      requestFailed = true;
      touchSuggestions();
      return;
    }
    shownFixG = fixG;
    shownFixM = fixM;
    goalIndex = 0;
    suggestions = ordered;
    rebuildSuggestionRows();
  }

  /** Deletes the request of this page, if any, and forgets its suggestions. */
  @jsweet.lang.Async
  private void discardCurrent() {
    long id = requestId;
    requestId = 0L;
    suggestions = new ArrayList<Suggestion>();
    suggestionRows = new ArrayList<List<String>>();
    goalIndex = 0;
    touchSuggestions();
    if (id != 0L) {
      OptimizationService.executeDiscardRequest(id);
    }
  }

  /** The page deletes its request when it is left, unless the values were handed over. */
  @Override
  public void destroy() {
    if (requestId != 0L && !handedOver) {
      discardCurrent();
    }
    super.destroy();
  }

  /** The rows of the shown goal, from the values loaded with the suggestion. */
  private void rebuildSuggestionRows() {
    if (suggestions.size() == 0 || parameters == null) {
      suggestionRows = new ArrayList<List<String>>();
      touchSuggestions();
      return;
    }
    Suggestion s = suggestions.get(goalIndex);
    suggestionRows = SuggestionRules.rows(shownFixG, shownFixM,
        parameters.getPackageGenerationInterval(), parameters.getMachinePowerMultipliersList(),
        s.getPackageGenerationInterval(), s.getMachinePowerMultipliersList());
    touchSuggestions();
  }

  /**
   * Tells the page that the state of the suggestions changed. The fields of this class are not
   * observed by the generated page, but the page parameter suggestionState is: the getters below
   * read it, and a new value makes the page ask them again.
   */
  private void touchSuggestions() {
    stateCounter = stateCounter + 1;
    setSuggestionState(String.valueOf(stateCounter));
  }

  /** Switches the shown suggestion; nothing is computed or stored. */
  private void showGoal(int index) {
    if (index >= 0 && index < suggestions.size()) {
      goalIndex = index;
      rebuildSuggestionRows();
    }
  }

  public Consumer<Void> chooseGoal0() {
    return v -> {
      showGoal(0);
    };
  }

  public Consumer<Void> chooseGoal1() {
    return v -> {
      showGoal(1);
    };
  }

  public Consumer<Void> chooseGoal2() {
    return v -> {
      showGoal(2);
    };
  }

  public Boolean hasSuggestions() {
    getSuggestionState();
    return suggestions.size() == SuggestionRules.goalCount();
  }

  public String getSuggestStatusText() {
    getSuggestionState();
    if (requestFailed) {
      return "The suggestions could not be created.";
    }
    if (hasSuggestions()) {
      return "Suggestions for this run:";
    }
    return requested ? "Waiting for the suggestions ..." : "No suggestions yet.";
  }

  public String getGoalText() {
    getSuggestionState();
    return "Goal: " + SuggestionRules.goalLabel(goalIndex);
  }

  public int getSelectedGoal() {
    return goalIndex;
  }

  public List<String> getSuggestionHeadCells() {
    return SuggestionRules.header();
  }

  /** The names of the parameters in the table, one row each. */
  public List<String> getSuggestionParameters() {
    getSuggestionState();
    List<String> names = new ArrayList<String>();
    for (int i = 0; i < suggestionRows.size(); i++) {
      names.add(suggestionRows.get(i).get(0));
    }
    return names;
  }

  /** The text of one cell: column 0 name, 1 current value, 2 suggested value. */
  public String getSuggestionCell(String name, Integer column) {
    getSuggestionState();
    for (int i = 0; i < suggestionRows.size(); i++) {
      if (suggestionRows.get(i).get(0).equals(name)) {
        return suggestionRows.get(i).get(column);
      }
    }
    return "";
  }

  /** The suggestion that is shown, or null. */
  public Suggestion findShownSuggestion() {
    return suggestions.size() == 0 ? null : suggestions.get(goalIndex);
  }

  /** Click handler of "Use these values": opens the Simulation page with the shown suggestion. */
  public Consumer<Void> useValues() {
    return v -> {
      Suggestion s = findShownSuggestion();
      if (s != null) {
        handedOver = true;
        navigateTo("/gui/SimulationFromSuggestion/" + s.getGemId());
      }
    };
  }

  /**
   * Navigates to a route of the app. The generated page has an Angular router that Java code
   * cannot reach, so the browser version is native TypeScript; on the JVM the route is only kept.
   */
  @jsweet.lang.Replace("this._router.navigate([route]);")
  public void navigateTo(String route) {
    lastRoute = route;
  }

  /** The route navigated to last (for the JVM tests). */
  public String getLastRoute() {
    return lastRoute;
  }

  /** The ID of the request of this page, 0 if none (for the JVM tests). */
  public long getRequestId() {
    return requestId;
  }

  // ---------------------------------------------------------------- state

  public Boolean isRunFound() {
    return runFound;
  }

  public Boolean isStillRunning() {
    Boolean running = runFound ? getRun().isRunning() : null;
    return running != null && running;
  }

  public String getTitleText() {
    return runFound ? getRun().getName() : "Run";
  }

  public String getStartText() {
    return "Started: " + RunFormat.startText(getRun().getTimeCreated());
  }

  public String getDurationText() {
    Long ms = getRun().getDuration();
    return "Real duration: " + RunFormat.durationText(ms == null ? 0 : ms);
  }

  // ---------------------------------------------------------------- figures

  public List<String> getParameterLines() {
    if (!runFound || parameters == null) {
      return new ArrayList<String>();
    }
    long minutes = (long) parameters.getSimulationDays() * 1440L
        + (long) parameters.getSimulationHours() * 60L + parameters.getSimulationMinutes();
    return RunFormat.parameterLines(minutes, parameters.getSpeedMultiplier(),
        parameters.getPackageGenerationInterval(), parameters.getMachinePowerMultipliersList());
  }

  public List<String> getResultLines() {
    if (!runFound) {
      return new ArrayList<String>();
    }
    SimulationRun run = getRun();
    return RunFormat.resultLines(run.getExpectedPackages(), run.getGeneratedPackages(),
        run.getEstimatedThroughput(), run.getRealThroughput(), run.getEstimatedTimePerPackage(),
        run.getRealTimePerPackage(), run.getPackagesPerHourList(), run.getTotalEnergy());
  }

  /** One line per machine in process order: energy, overheating counter, processed steps. */
  public List<String> getMachineLines() {
    List<String> lines = new ArrayList<String>();
    for (int i = 0; i < machineResults.size(); i++) {
      MachineResult r = machineResults.get(i);
      lines.add(RunFormat.machineLine(r.getMachineName(), r.getEnergy(),
          r.getOverheatingCounter(), r.getProcessedSteps()));
    }
    return lines;
  }

  public String getNoteText() {
    return RunFormat.unavailableNote();
  }
}
