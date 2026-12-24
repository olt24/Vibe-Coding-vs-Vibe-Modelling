/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.Simulation;
import dtps.SimulationState;
import gui.logic.RunListing;
import umlp.jsweet.extension.annotation.Component;

import java.util.function.Consumer;

@Component()
public class RunRow extends RunRowTOP {

  @Override
  public Consumer<Void> pick(Simulation run, Consumer<Simulation> picked) {
    return event -> picked.accept(run);
  }

  @Override
  public String statusText(SimulationState state) {
    return RunListing.status(state);
  }

  @Override
  public String modeText(Boolean fullSimulation) {
    return RunListing.mode(fullSimulation);
  }

  @Override
  public String number(Integer value) {
    return "" + value;
  }
}
