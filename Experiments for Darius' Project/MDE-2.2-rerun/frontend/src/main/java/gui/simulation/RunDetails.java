/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.SimMachine;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.commands.RestartSimulation;
import dtps.commands.StopSimulation;
import gui.logic.RunDetailsText;
import gui.logic.RunListing;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

@Component()
public class RunDetails extends RunDetailsTOP {

  @Override
  public String title(String name, String simulationId) {
    return name + " (ID " + simulationId + ")";
  }

  @Override
  public String summary(SimulationState state, String failureReason, Integer duration) {
    return RunDetailsText.summary(state, failureReason, duration);
  }

  @Override
  public String mode(Boolean fullSimulation) {
    return RunListing.mode(fullSimulation);
  }

  @Override
  public String number(Integer value) {
    return "" + value;
  }

  @Override
  public String wattHours(Integer energy) {
    return RunDetailsText.wattHours(energy);
  }

  @Override
  public Boolean isRunning(SimulationState state) {
    return state == SimulationState.RUNNING;
  }

  @Override
  public Consumer<Void> stop(Simulation run) {
    return event -> CommandManager.executeCommand(new StopSimulation(run.getGemId()));
  }

  @Override
  public Consumer<Void> restart(Simulation run) {
    return event -> CommandManager.executeCommand(new RestartSimulation(run.getGemId()));
  }

  /** The slots as the backend creates them: in line order, with increasing identifiers. */
  @Override
  public List<SimMachine> inLineOrder(List<SimMachine> slots) {
    List<SimMachine> ordered = new ArrayList<>();
    if (slots == null) {
      return ordered;
    }
    for (SimMachine slot : slots) {
      int position = 0;
      while (position < ordered.size() && ordered.get(position).getGemId() < slot.getGemId()) {
        position++;
      }
      ordered.add(position, slot);
    }
    return ordered;
  }
}
