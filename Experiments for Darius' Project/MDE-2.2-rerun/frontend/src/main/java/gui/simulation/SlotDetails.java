/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.SimMachine;
import dtps.SimSlotState;
import gui.logic.RunDetailsText;
import umlp.jsweet.extension.annotation.Component;

import java.util.function.Consumer;

@Component()
public class SlotDetails extends SlotDetailsTOP {

  @Override
  public String keyOf(String processName) {
    return RunDetailsText.slotKey(processName);
  }

  @Override
  public String stateName(SimSlotState state) {
    return state.name();
  }

  @Override
  public Boolean hasResult(SimMachine slot) {
    return slot.isPresentResult();
  }

  @Override
  public String nothingProcessed(Integer red, Integer blue) {
    return "Processed workpieces: " + RunDetailsText.processed(0, red + blue);
  }

  @Override
  public String logLabel(Boolean open) {
    return open ? "Hide log" : "Show log";
  }

  @Override
  public Consumer<Void> toggleLog() {
    return event -> setLogOpen(!isLogOpen());
  }

  @Override
  public String shownLog(String log) {
    return RunDetailsText.shownLog(log);
  }
}
