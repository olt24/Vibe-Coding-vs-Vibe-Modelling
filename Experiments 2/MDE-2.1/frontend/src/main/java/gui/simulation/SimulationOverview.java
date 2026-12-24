/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.Simulation;
import dtps.DtpsManager;
import dtps.SimulationAllObserver;
import dtps.SimulationService;
import gui.logic.ImportedConfig;
import gui.logic.JsonFlat;
import gui.logic.SimulationConfigFile;
import gui.logic.RunEstimate;
import gui.logic.SimulationForm;
import gui.logic.SimulationList;
import mc.fenix.input.gemdropdowninputtypes.Option;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

/**
 * The new-run form and the list of runs. The form's state is page parameters; the checks, the
 * texts, the filter and the sort are in {@code gui.logic}.
 */
@umlp.jsweet.extension.annotation.Component
public class SimulationOverview extends SimulationOverviewTOP {

  private List<Option> speedOptions = new ArrayList<>();
  private List<Option> orderOptions = new ArrayList<>();
  private List<Option> filterOptions = new ArrayList<>();
  private List<Option> sortOptions = new ArrayList<>();
  private List<Option> directionOptions = new ArrayList<>();

  /** True once the user has typed in the name field; until then it follows the number of runs. */
  private boolean nameEdited;
  private List<Simulation> shownRuns = new ArrayList<>();
  private List<Simulation> watched = new ArrayList<>();
  private List<Simulation> selection = new ArrayList<>();
  private List<String> problemLines = new ArrayList<>();
  private String problemLinesOf = "";

  @Override
  public void init() {
    // the option lists are built here, not in field initialisers: those run in the browser constructor
    speedOptions = options(SimulationForm.speedTexts());
    orderOptions = options(texts(SimulationForm.COLOR_SORTED, SimulationForm.RANDOM));
    filterOptions = options(SimulationList.filterTexts());
    sortOptions = options(SimulationList.sortKeyTexts());
    directionOptions = options(SimulationList.directionTexts());
    // the generated page leaves parameters without a value null
    setNameEntryInternal(SimulationForm.defaultName(runCount()));
    setSpeedEntryInternal(SimulationForm.DEFAULT_SPEED);
    setFullRunInternal(false);
    setUseSortingLineInternal(false);
    setUseVacuumGripper1Internal(false);
    setUseConveyorBeltInternal(false);
    setUseVacuumGripper2Internal(false);
    setUseMultiProcessingInternal(false);
    setUseHighBayInternal(false);
    setErrorChanceEntryInternal(SimulationForm.DEFAULT_ERROR_CHANCE);
    setNonRecoverableEntryInternal(SimulationForm.DEFAULT_NON_RECOVERABLE);
    setRetriesEntryInternal(SimulationForm.DEFAULT_RETRIES);
    setRecoveryEntryInternal(SimulationForm.DEFAULT_RECOVERY_SEC);
    setRedEntryInternal(SimulationForm.DEFAULT_RED);
    setBlueEntryInternal(SimulationForm.DEFAULT_BLUE);
    setOrderEntryInternal(SimulationForm.DEFAULT_ORDER);
    setSeedEntryInternal(SimulationForm.DEFAULT_SEED);
    setVerboseLogInternal(false);
    setMessageTextInternal("");
    setFilterEntryInternal(SimulationList.ALL);
    setSortEntryInternal(SimulationList.BY_START_TIME);
    setDirectionEntryInternal(SimulationList.DESCENDING);
    setDetailsOpenInternal(false);
    setSelectedRunIdInternal("");
    super.init();
  }

  private int runCount() {
    return getSimulations() == null ? 0 : getSimulations().size();
  }

  /**
   * A run was added. The page redraws only when a parameter notifies, and a new element of the
   * loaded list does not: the list is handed on as a new instance. While the name is untouched
   * it counts on.
   */
  @Override
  public void notifySimulationAdded(Simulation simulation) {
    setSimulations(currentRuns());
  }

  /** Whenever the runs are set, an untouched name follows their number. */
  @Override
  public void setSimulations(List<Simulation> val) {
    super.setSimulations(val);
    runsChanged();
  }

  /** The loaded runs are set this way, not through the public setter. */
  @Override
  protected void setSimulationsInternal(List<Simulation> val) {
    super.setSimulationsInternal(val);
    runsChanged();
  }

  private void runsChanged() {
    watchNewRuns();
    followRunCount();
  }

  /**
   * Sort and filter read the runs in plain Java, which the view does not observe: a run
   * is watched, and when a change moves it in the list the list is handed on again.
   */
  private void watchNewRuns() {
    if (getSimulations() == null) {
      return;
    }
    for (Simulation run : getSimulations()) {
      if (!watched.contains(run)) {
        watched.add(run);
        run.addObserver(new SimulationAllObserver(event -> reorder()));
      }
    }
  }

  /**
   * A new instance of all runs the client knows. The list handed to the page is a copy, so a
   * later copy of it would miss runs that were added since: always start from the manager.
   */
  private List<Simulation> currentRuns() {
    return new ArrayList<>(DtpsManager.getSimulationList());
  }

  private void reorder() {
    List<Simulation> selected = SimulationList.select(getSimulations(), getFilterEntry(), getSortEntry(),
        SimulationList.ASCENDING.equals(getDirectionEntry()));
    if (!SimulationList.sameRuns(selected, shownRuns)) {
      setSimulations(currentRuns());
    }
  }

  private void followRunCount() {
    if (!nameEdited) {
      setNameEntry(SimulationForm.defaultName(runCount()));
    }
  }

  // ---- the form

  public Consumer<Object> nameEdited() {
    return event -> nameEdited = true;
  }

  public List<Option> getSpeedOptions() {
    return speedOptions;
  }

  public List<Option> getOrderOptions() {
    return orderOptions;
  }

  public Consumer<Void> startRun() {
    return event -> start();
  }

  private void start() {
    boolean[] chosen = {isUseSortingLine(), isUseVacuumGripper1(), isUseConveyorBelt(), isUseVacuumGripper2(),
        isUseMultiProcessing(), isUseHighBay()};
    List<String> problems = SimulationForm.problems(getNameEntry(), isFullRun(), chosen, getSpeedEntry(),
        getErrorChanceEntry(), getNonRecoverableEntry(), getRetriesEntry(), getRecoveryEntry(), getRedEntry(),
        getBlueEntry(), getOrderEntry(), getSeedEntry());
    if (problems.size() > 0) {
      setMessageText(join(problems));
      return;
    }
    boolean started = SimulationService.executeStartSimulation(getNameEntry().trim(),
        (int) SimulationForm.parseWhole(getSpeedEntry()), isFullRun(), SimulationForm.machineKeys(chosen),
        (int) SimulationForm.parseWhole(getErrorChanceEntry()),
        (int) SimulationForm.parseWhole(getNonRecoverableEntry()),
        (int) SimulationForm.parseWhole(getRetriesEntry()), (int) SimulationForm.parseWhole(getRecoveryEntry()),
        (int) SimulationForm.parseWhole(getRedEntry()), (int) SimulationForm.parseWhole(getBlueEntry()),
        getOrderEntry().trim(), (int) SimulationForm.parseWhole(getSeedEntry()), isVerboseLog()).wasSuccessful();
    if (started) {
      setMessageText("");
      // the name follows the number of runs again; the added run's notification sets it
      nameEdited = false;
      followRunCount();
    } else {
      setMessageText("The run could not be started.");
    }
  }

  /** The lines of the message text; the same list while the text is the same. */
  public List<String> getProblemLines() {
    String text = getMessageText() == null ? "" : getMessageText();
    if (!text.equals(problemLinesOf)) {
      problemLinesOf = text;
      problemLines = new ArrayList<>();
      if (text.length() > 0) {
        String[] lines = text.split("\n");
        for (String line : lines) {
          problemLines.add(line);
        }
      }
    }
    return problemLines;
  }

  // ---- the estimate (SIM-2, MOD-9)

  /**
   * The estimate of the configuration in the form: {plant ms, real ms, long flag}, or empty. It reads
   * the form's parameters, so the view redraws when one of them changes.
   */
  private double[] estimate() {
    boolean[] chosen = {isUseSortingLine(), isUseVacuumGripper1(), isUseConveyorBelt(), isUseVacuumGripper2(),
        isUseMultiProcessing(), isUseHighBay()};
    return RunEstimate.estimate(isFullRun(), chosen, getSpeedEntry(), getErrorChanceEntry(), getRecoveryEntry(),
        getRedEntry(), getBlueEntry(), getOrderEntry());
  }

  /** "Estimated plant time: 89 s"; empty while there is no estimate. */
  public String getEstimatePlantText() {
    double[] estimate = estimate();
    return estimate.length == 0 ? "" : "Estimated plant time: " + RunEstimate.plantText(estimate);
  }

  public String getEstimateRealText() {
    double[] estimate = estimate();
    return estimate.length == 0 ? "" : "Estimated real time: " + RunEstimate.realText(estimate);
  }

  /** The warning for a real time above 10 minutes; empty otherwise. */
  public String getEstimateFlagText() {
    return RunEstimate.isLong(estimate()) ? "The estimated real time is above 10 min." : "";
  }

  /** What is shown instead of the times while there is no estimate. */
  public String getEstimateNoteText() {
    return estimate().length == 0 ? "No estimate yet: choose a machine and at least one workpiece." : "";
  }

  // ---- the import (SIM-9)

  /** The event of the upload button: it hands over the text of the picked file. */
  public Object importFile() {
    return (Consumer<Object>) text -> importText((String) text);
  }

  /** The parse of a file in the browser (JSON.parse); a test gives the page another one. */
  protected String[] flattenJson(String text) {
    return JsonFlat.flatten(text);
  }

  /** Starts a run from the text of a file, or shows why not and starts nothing. */
  private void importText(String text) {
    if (text == null || text.length() > SimulationConfigFile.MAX_FILE_LENGTH) {
      setMessageText("The file is too large to be a configuration.");
      return;
    }
    ImportedConfig config = SimulationConfigFile.read(flattenJson(text));
    if (!config.isValid()) {
      setMessageText(join(config.messages));
      return;
    }
    boolean started = SimulationService.executeStartSimulation(config.simulationName.trim(), config.simulationSpeed,
        config.allMachines, config.machineKeys, config.errorChancePercent, config.nonRecoverableErrorChancePercent,
        config.maxRetriesPerPackage, config.errorRecoveryTimeSec, config.redPackagesCount, config.bluePackagesCount,
        config.packageOrder, config.randomSeed, config.verboseLog).wasSuccessful();
    setMessageText(started ? "" : "The run could not be started.");
  }

  // ---- the list

  public List<Option> getFilterOptions() {
    return filterOptions;
  }

  public List<Option> getSortOptions() {
    return sortOptions;
  }

  public List<Option> getDirectionOptions() {
    return directionOptions;
  }

  /** The runs after the filter and the sort; the same list while neither the runs nor the order change. */
  public List<Simulation> getShownRuns() {
    List<Simulation> selected = SimulationList.select(getSimulations(), getFilterEntry(), getSortEntry(),
        SimulationList.ASCENDING.equals(getDirectionEntry()));
    if (!SimulationList.sameRuns(selected, shownRuns)) {
      shownRuns = selected;
    }
    return shownRuns;
  }

  public String statusOf(Simulation run) {
    return SimulationList.statusText(run);
  }

  public String modeOf(Simulation run) {
    return SimulationList.modeText(run);
  }

  public String durationOf(Simulation run) {
    return "" + run.getDuration();
  }

  public String machinesOf(Simulation run) {
    return "" + run.getCountMachines();
  }

  public String consumptionOf(Simulation run) {
    return "" + run.getTotalConsumption();
  }

  // ---- the details

  /** Selecting a run opens its details; they are found by the run's identifier, which survives a re-sort. */
  public Consumer<Void> openRun(Simulation run) {
    return event -> {
      setSelectedRunId(run.getSimulationId());
      setDetailsOpen(true);
    };
  }

  public Consumer<Void> closeDetails() {
    return event -> setDetailsOpen(false);
  }

  /** The run of the details, none or one; the same list while the choice is the same. */
  public List<Simulation> getSelection() {
    List<Simulation> chosen = new ArrayList<>();
    if (getSimulations() != null) {
      for (Simulation run : getSimulations()) {
        if (run.getSimulationId() != null && run.getSimulationId().equals(getSelectedRunId())) {
          chosen.add(run);
        }
      }
    }
    if (!SimulationList.sameRuns(chosen, selection)) {
      selection = chosen;
    }
    return selection;
  }

  // ---- helpers

  private static List<String> texts(String first, String second) {
    List<String> texts = new ArrayList<>();
    texts.add(first);
    texts.add(second);
    return texts;
  }

  private static List<Option> options(List<String> texts) {
    List<Option> options = new ArrayList<>();
    for (String text : texts) {
      options.add(new Option(text, text));
    }
    return options;
  }

  private static String join(List<String> lines) {
    String text = "";
    for (String line : lines) {
      text = text + (text.length() == 0 ? "" : "\n") + line;
    }
    return text;
  }
}
