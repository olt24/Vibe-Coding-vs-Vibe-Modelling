package gui.simulation;

import dtps.SimMachine;
import dtps.SimMachineResult;
import dtps.Simulation;
import gui.logic.RunComparison;
import gui.logic.RunDetailsFormat;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

@Component
public class ComparisonSide extends ComparisonSideTOP {

  @Override
  public String getTitle(Simulation run) {
    return RunComparison.choiceText(run);
  }

  @Override
  public List<String> getTotalLabels() {
    return RunComparison.totalLabels();
  }

  @Override
  public String getTotalValue(Simulation run, String label) {
    return RunComparison.total(run, resultsOf(run), label);
  }

  @Override
  public List<SimMachine> getSlots(Simulation run) {
    return RunDetailsFormat.inLineOrder(run.getSlotsList());
  }

  @Override
  public Boolean isShown(Boolean expanded) {
    return expanded != null && expanded;
  }

  @Override
  public String getExpandLabel(Boolean expanded) {
    return isShown(expanded) ? "Hide machines" : "Show machines";
  }

  @Override
  public Consumer<Void> toggleMachines() {
    return event -> setExpanded(!isShown(isExpanded()));
  }

  /**
   * The results of the run's machines that have one. Slots and results are read here, in the component
   * class, so that a value built from them is read again when one of them changes.
   */
  private List<SimMachineResult> resultsOf(Simulation run) {
    List<SimMachineResult> results = new ArrayList<>();
    for (SimMachine slot : run.getSlotsList()) {
      if (slot.getResultGem().isPresent()) {
        results.add(slot.getResult());
      }
    }
    return results;
  }
}
