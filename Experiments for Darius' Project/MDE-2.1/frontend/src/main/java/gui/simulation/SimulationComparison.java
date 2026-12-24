/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.DtpsManager;
import dtps.Simulation;
import dtps.SimulationAllObserver;
import gui.logic.RunComparison;
import gui.logic.SimulationList;
import mc.fenix.input.gemdropdowninputtypes.Option;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

/**
 * The comparison of two runs: a run is chosen for each side by its identifier, the rows line up
 * and each side can open the results of its machines. The aggregates and texts are in
 * {@code gui.logic.RunComparison}.
 */
@umlp.jsweet.extension.annotation.Component
public class SimulationComparison extends SimulationComparisonTOP {

  private List<Option> options = new ArrayList<>();
  private String optionsOf = "";
  private List<String> rowLabels = new ArrayList<>();
  private List<Simulation> watched = new ArrayList<>();
  private List<Simulation> leftSelection = new ArrayList<>();
  private List<Simulation> rightSelection = new ArrayList<>();
  private List<Simulation> leftOpen = new ArrayList<>();
  private List<Simulation> rightOpen = new ArrayList<>();
  private final List<Simulation> none = new ArrayList<>();

  @Override
  public void init() {
    // the generated page leaves parameters without a value null; field initialisers must not call
    // anything the translator makes asynchronous
    rowLabels = RunComparison.labels();
    setLeftIdInternal("");
    setRightIdInternal("");
    setLeftExpandedInternal(false);
    setRightExpandedInternal(false);
    super.init();
  }

  // ---- the runs

  /** The runs are set this way when they are loaded, and through the public setter when a run is added. */
  @Override
  protected void setSimulationsInternal(List<Simulation> val) {
    super.setSimulationsInternal(val);
    watchNewRuns();
  }

  @Override
  public void setSimulations(List<Simulation> val) {
    super.setSimulations(val);
    watchNewRuns();
  }

  /**
   * A run was added: the page redraws only when a parameter notifies, so the list is handed on as
   * a new instance. It is copied from the manager, as a copy of the page's own copy would miss runs.
   */
  @Override
  public void notifySimulationAdded(Simulation simulation) {
    setSimulations(currentRuns());
  }

  private List<Simulation> currentRuns() {
    return new ArrayList<>(DtpsManager.getSimulationList());
  }

  /** The offers carry a run's name, which arrives after the run: a change of it hands the list on again. */
  private void watchNewRuns() {
    if (getSimulations() == null) {
      return;
    }
    for (Simulation run : getSimulations()) {
      if (!watched.contains(run)) {
        watched.add(run);
        run.addObserver(new SimulationAllObserver(event -> optionsMayHaveChanged()));
      }
    }
  }

  private void optionsMayHaveChanged() {
    if (!optionsKey().equals(optionsOf)) {
      setSimulations(currentRuns());
    }
  }

  // ---- the choices

  /** One empty offer and every run, the newest first: the same list for both sides while nothing changes. */
  public List<Option> getLeftOptions() {
    return currentOptions();
  }

  public List<Option> getRightOptions() {
    return currentOptions();
  }

  private List<Option> currentOptions() {
    String key = optionsKey();
    if (!key.equals(optionsOf)) {
      optionsOf = key;
      options = new ArrayList<>();
      options.add(new Option("", ""));
      List<Simulation> newestFirst = SimulationList.select(getSimulations(), SimulationList.ALL,
          SimulationList.BY_START_TIME, false);
      for (Simulation run : newestFirst) {
        options.add(new Option(run.getSimulationId(), run.getSimulationId() + " - " + run.getName()));
      }
    }
    return options;
  }

  private String optionsKey() {
    String key = "";
    if (getSimulations() != null) {
      for (Simulation run : getSimulations()) {
        key = key + run.getSimulationId() + "=" + run.getName() + ";";
      }
    }
    return key;
  }

  private List<Simulation> runsWithId(String id) {
    List<Simulation> chosen = new ArrayList<>();
    if (id != null && id.length() > 0 && getSimulations() != null) {
      for (Simulation run : getSimulations()) {
        if (id.equals(run.getSimulationId())) {
          chosen.add(run);
        }
      }
    }
    return chosen;
  }

  private Simulation runWithId(String id) {
    List<Simulation> chosen = runsWithId(id);
    return chosen.size() == 0 ? null : chosen.get(0);
  }

  // ---- the rows

  public List<String> getRowLabels() {
    return rowLabels;
  }

  public String getLeftValue(String label) {
    return RunComparison.valueText(runWithId(getLeftId()), label);
  }

  public String getRightValue(String label) {
    return RunComparison.valueText(runWithId(getRightId()), label);
  }

  // ---- the machine results

  public String leftToggleText() {
    return isLeftExpanded() ? "Hide left machines" : "Show left machines";
  }

  public String rightToggleText() {
    return isRightExpanded() ? "Hide right machines" : "Show right machines";
  }

  public Consumer<Void> toggleLeft() {
    return event -> setLeftExpanded(!isLeftExpanded());
  }

  public Consumer<Void> toggleRight() {
    return event -> setRightExpanded(!isRightExpanded());
  }

  /** The left run while its side is expanded, none otherwise; the same list while the choice is the same. */
  public List<Simulation> getLeftExpandedRuns() {
    List<Simulation> fresh = isLeftExpanded() ? runsWithId(getLeftId()) : none;
    if (!SimulationList.sameRuns(fresh, leftOpen)) {
      leftOpen = new ArrayList<>(fresh);
    }
    return leftOpen;
  }

  public List<Simulation> getRightExpandedRuns() {
    List<Simulation> fresh = isRightExpanded() ? runsWithId(getRightId()) : none;
    if (!SimulationList.sameRuns(fresh, rightOpen)) {
      rightOpen = new ArrayList<>(fresh);
    }
    return rightOpen;
  }
}
