/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.Simulation;
import gui.logic.RunListing;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;

@Component()
public class SimulationComparison extends SimulationComparisonTOP {

  @Override
  public List<Simulation> current(List<Simulation> simulations) {
    return RunListing.copy(simulations);
  }
}
