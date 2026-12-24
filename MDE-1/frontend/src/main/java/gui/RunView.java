package gui;

import ftdt.MachineResult;
import ftdt.OptimizationRequest;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.Suggestion;
import ftdt.commands.DiscardRequest;
import ftdt.commands.RequestSuggestions;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.function.Consumer;
import umlp.backendrte.command.CommandManager;
import umlp.guiutil.Router;
import mc.fenix.charts.gembarcharttypes.GemBarChartData;
import mc.fenix.charts.gembarcharttypes.GemBarChartDataBuilder;
import mc.fenix.charts.gembarcharttypes.GemBarChartEntryBuilder;
import mc.fenix.charts.gemlinecharttypes.GemLineChartData;
import mc.fenix.charts.gemlinecharttypes.GemLineChartDataBuilder;
import mc.fenix.charts.gemlinecharttypes.GemLineChartEntryBuilder;
import umlp.jsweet.extension.annotation.Component;

/**
 * The view of one run (SRS ANA-3): its parameters and the stored results of Table 4.3. Completed
 * packages, packages per colour and the lead time are not stored for finished runs and are not
 * shown. For an unknown run it shows "Run not found".
 */
@Component()
public class RunView extends RunViewTOP {

  /** Machines in process order (SRS Table 1.2). */
  private static final String[] PROCESS_ORDER = {
      "SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"
  };

  @Override
  public Boolean isRunPresent(SimulationRun run) {
    return run != null;
  }

  @Override
  public Boolean isRunMissing(SimulationRun run) {
    return run == null;
  }

  @Override
  public String viewTitleInfo(SimulationRun run) {
    return run == null ? "Run" : run.getName();
  }

  @Override
  public String runningInfo(SimulationRun run) {
    if (run != null && run.isRunning()) {
      return "This run is still running; the results are not complete yet.";
    }
    return "";
  }

  /** T, s, g and the six multipliers by machine name. */
  @Override
  public List<String> parameterRows(SimulationRun run) {
    List<String> rows = new ArrayList<String>();
    if (run == null) {
      return rows;
    }
    SimulationParameters p = run.getParams();
    if (p != null) {
      long total = RunListLogic.totalMinutes(p.getSimulationDays(), p.getSimulationHours(),
          p.getSimulationMinutes());
      rows.add("Simulated duration T: " + total + " min (" + p.getSimulationDays() + " d "
          + p.getSimulationHours() + " h " + p.getSimulationMinutes() + " min)");
      rows.add("Speed multiplier s: " + p.getSpeedMultiplier());
    }
    rows.add("Package generation interval g: " + RunListLogic.decimals(run.getVectorG(), 1));
    double[] multipliers = {run.getVectorMSortingLine01(), run.getVectorMVacuumGripper02(),
        run.getVectorMConveyorBelt01(), run.getVectorMVacuumGripper01(),
        run.getVectorMMultiProcessing01(), run.getVectorMHighBay01()};
    for (int i = 0; i < PROCESS_ORDER.length; i++) {
      rows.add("Power multiplier m of " + PROCESS_ORDER[i] + ": "
          + RunListLogic.decimals(multipliers[i], 1));
    }
    return rows;
  }

  /** The stored results of Table 4.3 and the energy per package. */
  @Override
  public List<String> resultRows(SimulationRun run) {
    List<String> rows = new ArrayList<String>();
    if (run == null) {
      return rows;
    }
    rows.add("Expected packages: " + run.getExpectedPackages());
    rows.add("Generated packages: " + run.getGeneratedPackages());
    rows.add("Estimated throughput: " + run.getEstimatedThroughput() + " packages per hour");
    rows.add("Real throughput: " + RunListLogic.decimals(run.getRealThroughput(), 1)
        + " packages per hour");
    rows.add("Estimated time per package: " + run.getEstimatedTimePerPackage() + " min");
    rows.add("Real time per package: " + RunListLogic.decimals(run.getRealTimePerPackage(), 1)
        + " min");
    rows.add("Packages per hour: " + hourly(run));
    rows.add("Total energy: " + RunListLogic.decimals(run.getTotalEnergy(), 2) + " Wh");
    rows.add("Energy per package: " + RunListLogic.decimals(
        RunListLogic.energyPerPackage(run.getTotalEnergy(), run.getGeneratedPackages()), 2)
        + " Wh");
    return rows;
  }

  private String hourly(SimulationRun run) {
    List<Integer> values = run.getPackagesPerHourList();
    if (values == null || values.isEmpty()) {
      return "-";
    }
    String text = "";
    for (int i = 0; i < values.size(); i++) {
      text = text + (i == 0 ? "" : ", ") + values.get(i);
    }
    return text;
  }

  /** The stored result of every machine in process order. */
  @Override
  public List<String> machineRows(SimulationRun run) {
    List<String> rows = new ArrayList<String>();
    if (run == null) {
      return rows;
    }
    List<MachineResult> results = run.getResultsList();
    for (int i = 0; i < PROCESS_ORDER.length; i++) {
      MachineResult found = null;
      for (int j = 0; results != null && j < results.size(); j++) {
        if (PROCESS_ORDER[i].equals(results.get(j).getMachineName())) {
          found = results.get(j);
        }
      }
      if (found != null) {
        rows.add(PROCESS_ORDER[i] + ": energy " + RunListLogic.decimals(found.getEnergy(), 2)
            + " Wh, overheating counter " + found.getOverheatingCounter()
            + ", processed steps " + found.getProcessedSteps());
      }
    }
    return rows;
  }

  // --- charts and table (SRS ANA-4, ANA-5) ---------------------------------------------------

  /** Chart data is built once per run and kept until the numbers of the run change. */
  private final Map<String, GemBarChartData> barCharts = new HashMap<String, GemBarChartData>();
  private final Map<String, String> barKeys = new HashMap<String, String>();
  private GemLineChartData lineChart;
  private String lineKey = "";

  private static final String COLOUR = "#00549F";
  private static final String COLOUR_REAL = "#57AB27";

  @Override
  public List<String> machineNames() {
    List<String> names = new ArrayList<String>();
    for (int i = 0; i < PROCESS_ORDER.length; i++) {
      names.add(PROCESS_ORDER[i]);
    }
    return names;
  }

  /** The stored result of the machine, or null. */
  private MachineResult resultOf(SimulationRun run, String machine) {
    List<MachineResult> results = run == null ? null : run.getResultsList();
    for (int i = 0; results != null && i < results.size(); i++) {
      if (machine.equals(results.get(i).getMachineName())) {
        return results.get(i);
      }
    }
    return null;
  }

  /** The energies of the machines in process order, in Wh. */
  double[] energies(SimulationRun run) {
    double[] values = new double[PROCESS_ORDER.length];
    for (int i = 0; i < values.length; i++) {
      MachineResult result = resultOf(run, PROCESS_ORDER[i]);
      values[i] = result == null ? 0.0 : result.getEnergy();
    }
    return values;
  }

  /** The overheating events of the machines in process order. */
  int[] counters(SimulationRun run) {
    int[] values = new int[PROCESS_ORDER.length];
    for (int i = 0; i < values.length; i++) {
      MachineResult result = resultOf(run, PROCESS_ORDER[i]);
      values[i] = result == null ? 0 : result.getOverheatingCounter();
    }
    return values;
  }

  private int indexOf(String machine) {
    for (int i = 0; i < PROCESS_ORDER.length; i++) {
      if (PROCESS_ORDER[i].equals(machine)) {
        return i;
      }
    }
    return -1;
  }

  @Override
  public String tableEnergy(String machine, SimulationRun run) {
    int i = indexOf(machine);
    double[] values = energies(run); // a local variable: the call is awaited in the browser
    return i < 0 ? "-" : RunListLogic.decimals(values[i], 2);
  }

  @Override
  public String tableShare(String machine, SimulationRun run) {
    int i = indexOf(machine);
    double[] values = energies(run);
    double[] shares = RunChartLogic.shares(values);
    return i < 0 ? "-" : RunListLogic.decimals(shares[i], 1);
  }

  @Override
  public String tablePerPackage(String machine, SimulationRun run) {
    int i = indexOf(machine);
    if (i < 0 || run == null) {
      return "-";
    }
    double[] values = energies(run);
    return RunListLogic.decimals(
        RunChartLogic.energyPerPackage(values[i], run.getGeneratedPackages()), 2);
  }

  @Override
  public String tableEvents(String machine, SimulationRun run) {
    int i = indexOf(machine);
    int[] values = counters(run);
    return i < 0 ? "-" : "" + values[i];
  }

  /** The machine or machines with the most overheating events. */
  @Override
  public String mostOverheatingInfo(SimulationRun run) {
    int[] values = counters(run);
    return RunChartLogic.mostOverheatingText(PROCESS_ORDER, values);
  }

  private String fingerprint(SimulationRun run) {
    return run.getGemId() + ":" + run.getGeneratedPackages() + ":" + run.getTotalEnergy() + ":"
        + run.isRunning();
  }

  private GemBarChartData bars(String name, SimulationRun run, List<String> labels,
      String series, List<Integer> values, String colour) {
    String key = fingerprint(run);
    if (key.equals(barKeys.get(name)) && barCharts.get(name) != null) {
      return barCharts.get(name);
    }
    GemBarChartEntryBuilder entry = new GemBarChartEntryBuilder()
        .label(Optional.of(series))
        .backgroundColor(Optional.of(colour));
    for (int i = 0; i < values.size(); i++) {
      entry.addData(values.get(i));
    }
    GemBarChartDataBuilder data = new GemBarChartDataBuilder();
    data.addEntries(entry);
    for (int i = 0; i < labels.size(); i++) {
      data.addLabels(labels.get(i));
    }
    barKeys.put(name, key);
    barCharts.put(name, data);
    return data;
  }

  private GemBarChartData emptyBars() {
    return new GemBarChartDataBuilder();
  }

  @Override
  public GemBarChartData overheatingChartData(SimulationRun run) {
    if (run == null) {
      return emptyBars();
    }
    int[] counts = counters(run);
    List<Integer> values = new ArrayList<Integer>();
    for (int i = 0; i < counts.length; i++) {
      values.add(counts[i]);
    }
    return bars("overheating", run, machineNames(), "Overheating events", values, COLOUR);
  }

  @Override
  public GemBarChartData hourlyChartData(SimulationRun run) {
    if (run == null) {
      return emptyBars();
    }
    List<Integer> values = new ArrayList<Integer>();
    List<Integer> stored = run.getPackagesPerHourList();
    for (int i = 0; stored != null && i < stored.size(); i++) {
      values.add(stored.get(i));
    }
    return bars("hourly", run, RunChartLogic.hourLabels(values.size()), "Packages", values, COLOUR);
  }

  private List<String> estimatedAndReal() {
    List<String> labels = new ArrayList<String>();
    labels.add("Estimated");
    labels.add("Real");
    return labels;
  }

  @Override
  public GemBarChartData throughputChartData(SimulationRun run) {
    if (run == null) {
      return emptyBars();
    }
    List<Integer> values = new ArrayList<Integer>();
    values.add(run.getEstimatedThroughput());
    values.add(RunChartLogic.whole(run.getRealThroughput()));
    return bars("throughput", run, estimatedAndReal(), "Packages per hour", values, COLOUR);
  }

  @Override
  public GemBarChartData timeChartData(SimulationRun run) {
    if (run == null) {
      return emptyBars();
    }
    List<Integer> values = new ArrayList<Integer>();
    values.add(RunChartLogic.seconds(run.getEstimatedTimePerPackage()));
    values.add(RunChartLogic.seconds(run.getRealTimePerPackage()));
    return bars("time", run, estimatedAndReal(), "Seconds per package", values, COLOUR_REAL);
  }

  @Override
  public GemBarChartData machineEnergyChartData(SimulationRun run) {
    if (run == null) {
      return emptyBars();
    }
    double[] energy = energies(run);
    List<Integer> values = new ArrayList<Integer>();
    for (int i = 0; i < energy.length; i++) {
      values.add(RunChartLogic.milliWattHours(energy[i]));
    }
    return bars("machineEnergy", run, machineNames(), "Energy (mWh)", values, COLOUR_REAL);
  }

  /** Total energy per simulated minute (T up to 300 minutes) or hour, as a line. */
  @Override
  public GemLineChartData energyChartData(SimulationRun run) {
    if (run == null) {
      return new GemLineChartDataBuilder();
    }
    String key = fingerprint(run);
    if (key.equals(lineKey) && lineChart != null) {
      return lineChart;
    }
    GemLineChartEntryBuilder entry = new GemLineChartEntryBuilder()
        .label("Energy (Wh)")
        .borderColor(COLOUR);
    List<Double> series = run.getEnergySeriesList();
    int count = series == null ? 0 : series.size();
    for (int i = 0; i < count; i++) {
      entry.addData(series.get(i));
    }
    GemLineChartDataBuilder data = new GemLineChartDataBuilder();
    data.addEntries(entry);
    List<String> labels = RunChartLogic.seriesLabels(count, totalMinutesOf(run));
    for (int i = 0; i < labels.size(); i++) {
      data.addLabels(labels.get(i));
    }
    lineKey = key;
    lineChart = data;
    return data;
  }

  private long totalMinutesOf(SimulationRun run) {
    SimulationParameters p = run.getParams();
    if (p == null) {
      return 0L;
    }
    return RunListLogic.totalMinutes(p.getSimulationDays(), p.getSimulationHours(),
        p.getSimulationMinutes());
  }

  @Override
  public String energyTitleInfo(SimulationRun run) {
    String unit = run == null ? "minutes" : RunChartLogic.seriesUnit(totalMinutesOf(run));
    return "Total energy over simulated time (Wh per " + (unit.equals("hours") ? "hour" : "minute")
        + ")";
  }

  // --- parameter suggestions (SRS OPT-1, OPT-2, OPT-4, OPT-5) ---------------------------------

  /** True once the suggestions were handed over to the Simulation page, which still needs them. */
  private boolean handedOver;

  /** The request of this run with the highest id, or null. */
  private OptimizationRequest currentRequest(List<OptimizationRequest> requests,
      SimulationRun run) {
    OptimizationRequest found = null;
    for (int i = 0; requests != null && run != null && i < requests.size(); i++) {
      OptimizationRequest candidate = requests.get(i);
      if (candidate.getRunId() == run.getGemId()
          && (found == null || candidate.getGemId() > found.getGemId())) {
        found = candidate;
      }
    }
    return found;
  }

  /** The suggestion of the request for the goal, or null. */
  private Suggestion suggestionOf(OptimizationRequest request, String goal) {
    if (request == null || goal == null) {
      return null;
    }
    List<Suggestion> suggestions = request.getSuggestionsList();
    for (int i = 0; suggestions != null && i < suggestions.size(); i++) {
      if (goal.equals(suggestions.get(i).getGoal().name())) {
        return suggestions.get(i);
      }
    }
    return null;
  }

  @Override
  public Boolean hasSuggestions(List<OptimizationRequest> requests, SimulationRun run) {
    OptimizationRequest request = currentRequest(requests, run);
    return request != null && suggestionOf(request, SuggestionLogic.MAX_PACKAGES) != null;
  }

  /** The button asks for suggestions; the previous request of the page is discarded first. */
  @Override
  public Consumer<Void> requestSuggestions(SimulationRun run, Boolean fixG, Boolean fixSortingLine,
      Boolean fixGripper2, Boolean fixBelt, Boolean fixGripper1, Boolean fixMulti,
      Boolean fixHighBay) {
    return v -> {
      discardCurrent();
      CommandManager.executeCommand(new RequestSuggestions(run.getGemId(), flag(fixG),
          flag(fixSortingLine), flag(fixGripper2), flag(fixBelt), flag(fixGripper1),
          flag(fixMulti), flag(fixHighBay)));
    };
  }

  private boolean flag(Boolean value) {
    return value != null && value;
  }

  private void discardCurrent() {
    OptimizationRequest current = currentRequest(getOptimizationRequests(), getRun());
    if (current != null) {
      CommandManager.executeCommand(new DiscardRequest(current.getGemId()));
    }
  }

  /** Leaving the page discards its request, unless it was handed over. */
  @Override
  public void destroy() {
    if (!handedOver) {
      discardCurrent();
    }
    super.destroy();
  }

  @Override
  public Consumer<Void> selectMostPackages() {
    return v -> setSelectedGoal(SuggestionLogic.MAX_PACKAGES);
  }

  @Override
  public Consumer<Void> selectLeastEnergyHour() {
    return v -> setSelectedGoal(SuggestionLogic.MIN_ENERGY_HOUR);
  }

  @Override
  public Consumer<Void> selectLeastEnergyPackage() {
    return v -> setSelectedGoal(SuggestionLogic.MIN_ENERGY_PACKAGE);
  }

  @Override
  public String goalInfoText(String goal) {
    return SuggestionLogic.goalInfo(goal);
  }

  /** The parameters that are not fixed in the request: g and the machines, in this order. */
  @Override
  public List<String> suggestionParameters(List<OptimizationRequest> requests,
      SimulationRun run) {
    List<String> names = new ArrayList<String>();
    OptimizationRequest request = currentRequest(requests, run);
    if (request == null) {
      return names;
    }
    boolean[] fixed = {flag(request.isFixG()), flag(request.isFixMSortingLine01()),
        flag(request.isFixMVacuumGripper02()), flag(request.isFixMConveyorBelt01()),
        flag(request.isFixMVacuumGripper01()), flag(request.isFixMMultiProcessing01()),
        flag(request.isFixMHighBay01())};
    for (int i = 0; i < fixed.length; i++) {
      if (!fixed[i]) {
        names.add(SuggestionLogic.parameterName(i));
      }
    }
    return names;
  }

  /** The value of the run. */
  @Override
  public String currentValueOf(String name, SimulationRun run) {
    int position = SuggestionLogic.positionOf(name);
    if (run == null || position < 0) {
      return "-";
    }
    double[] values = {run.getVectorG(), run.getVectorMSortingLine01(),
        run.getVectorMVacuumGripper02(), run.getVectorMConveyorBelt01(),
        run.getVectorMVacuumGripper01(), run.getVectorMMultiProcessing01(),
        run.getVectorMHighBay01()};
    return RunListLogic.decimals(values[position], 1);
  }

  /** The value of the suggestion of the selected goal. */
  @Override
  public String suggestedValueOf(String name, List<OptimizationRequest> requests,
      SimulationRun run, String goal) {
    int position = SuggestionLogic.positionOf(name);
    Suggestion suggestion = suggestionOf(currentRequest(requests, run), goal);
    if (suggestion == null || position < 0) {
      return "-";
    }
    if (position == 0) {
      return RunListLogic.decimals(suggestion.getPackageGenerationInterval(), 1);
    }
    List<Double> multipliers = suggestion.getMachinePowerMultipliersList();
    return RunListLogic.decimals(multipliers.get(position - 1), 1);
  }

  /** Opens the Simulation page with the form prefilled from the selected suggestion. */
  @Override
  public Consumer<Void> useValues(List<OptimizationRequest> requests, SimulationRun run,
      String goal) {
    return v -> {
      Suggestion suggestion = suggestionOf(currentRequest(requests, run), goal);
      if (suggestion != null) {
        handedOver = true;
        Router.navigate("gui", "SimulationFromSuggestion", "" + suggestion.getGemId());
      }
    };
  }

  /** The browser holds a copy of the list, so a new request replaces it with a fresh list. */
  @Override
  public void notifyOptimizationRequestAdded(OptimizationRequest added) {
    List<OptimizationRequest> fresh = new ArrayList<OptimizationRequest>();
    List<OptimizationRequest> current = getOptimizationRequests();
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
    setOptimizationRequests(fresh);
  }

  @Override
  public void notifyOptimizationRequestDeleted(long gemId) {
    List<OptimizationRequest> fresh = new ArrayList<OptimizationRequest>();
    List<OptimizationRequest> current = getOptimizationRequests();
    for (int i = 0; current != null && i < current.size(); i++) {
      if (current.get(i).getGemId() != gemId) {
        fresh.add(current.get(i));
      }
    }
    setOptimizationRequests(fresh);
  }
}
