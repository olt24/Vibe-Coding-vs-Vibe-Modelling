/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.Simulation;
import dtps.SimulationState;
import gui.logic.RunComparison;
import gui.logic.RunDetailsText;
import gui.logic.RunListing;
import umlp.jsweet.extension.annotation.Component;

import java.util.function.Consumer;

@Component()
public class ComparedRun extends ComparedRunTOP {

  @Override
  public String status(SimulationState state) {
    return RunListing.status(state);
  }

  @Override
  public String mode(Boolean fullSimulation) {
    return RunListing.mode(fullSimulation);
  }

  @Override
  public String seconds(Integer time) {
    return RunDetailsText.seconds(time);
  }

  @Override
  public String wattHours(Integer energy) {
    return RunDetailsText.wattHours(energy);
  }

  @Override
  public String number(Integer value) {
    return "" + value;
  }

  @Override
  public String averageThroughput(Simulation run) {
    return RunComparison.throughputText(run);
  }

  @Override
  public String totalDowntime(Simulation run) {
    return RunComparison.inSeconds(RunComparison.downtimeMs(run));
  }

  @Override
  public String totalProcessed(Simulation run) {
    return "" + RunComparison.processed(run);
  }

  @Override
  public String totalErrors(Simulation run) {
    return "" + RunComparison.errors(run);
  }

  @Override
  public String expandLabel(Boolean open) {
    return open ? "Hide machines" : "Show machines";
  }

  @Override
  public Consumer<Void> toggle() {
    return event -> setExpanded(!isExpanded());
  }
}
