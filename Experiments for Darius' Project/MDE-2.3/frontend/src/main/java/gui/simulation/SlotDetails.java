package gui.simulation;

import dtps.SimMachine;
import dtps.SimMachineResult;
import gui.logic.RunDetailsFormat;
import umlp.jsweet.extension.annotation.Component;

import java.util.function.Consumer;

@Component
public class SlotDetails extends SlotDetailsTOP {

  @Override
  public String getSlotKey(SimMachine slot) {
    return RunDetailsFormat.slotKey(slot.getConfig().getProcessName());
  }

  /** A slot that has not started has no result and has processed nothing. */
  @Override
  public String getProcessedText(SimMachine slot) {
    int total = slot.getConfig().getRedPackagesCount() + slot.getConfig().getBluePackagesCount();
    int processed = 0;
    if (slot.getResultGem().isPresent()) {
      processed = processedOf(slot.getResult());
    }
    return processed + " of " + total + " workpieces";
  }

  @Override
  public String getStateText(SimMachine slot) {
    return slot.getCurrentState().name();
  }

  @Override
  public Boolean isLogShown(Boolean logOpen) {
    return logOpen != null && logOpen;
  }

  @Override
  public String getLogToggleLabel(Boolean logOpen) {
    return isLogShown(logOpen) ? "Hide log" : "Show log";
  }

  @Override
  public Consumer<Void> toggleLog() {
    return event -> setLogOpen(!isLogShown(isLogOpen()));
  }

  @Override
  public String getLogText(SimMachine slot) {
    String log = RunDetailsFormat.visibleLog(slot.getActionLog());
    return log.isEmpty() ? "No log lines yet" : log;
  }

  /** A method of its own with the result as parameter, so that the view follows changes of the result. */
  private int processedOf(SimMachineResult result) {
    return result.getProcessedPackagesCount();
  }
}
