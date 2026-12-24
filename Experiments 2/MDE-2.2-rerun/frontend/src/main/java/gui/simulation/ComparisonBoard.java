/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.Simulation;
import gui.logic.RunComparison;
import gui.logic.RunListing;
import mc.fenix.input.gemdropdowninputtypes.Option;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;

@Component()
public class ComparisonBoard extends ComparisonBoardTOP {

  private List<Option> choices;
  private String offered;

  /** All runs, newest first. The same list is returned until the runs change. */
  @Override
  public List<Option> choices(List<Simulation> simulations) {
    List<Simulation> runs = RunListing.ordered(simulations, RunListing.BY_START, RunListing.DESCENDING);
    String now = "";
    for (Simulation run : runs) {
      now = now + run.getSimulationId() + ":" + run.getName() + "\n";
    }
    if (choices == null || !now.equals(offered)) {
      List<Option> list = new ArrayList<>();
      for (Simulation run : runs) {
        list.add(new Option(run.getSimulationId(), RunComparison.label(run)));
      }
      choices = list;
      offered = now;
    }
    return choices;
  }

  @Override
  public List<Simulation> chosen(List<Simulation> simulations, String simulationId) {
    return RunComparison.chosen(simulations, simulationId);
  }

  @Override
  public Boolean isMissing(List<Simulation> simulations, String simulationId) {
    return RunComparison.chosen(simulations, simulationId).isEmpty();
  }
}
