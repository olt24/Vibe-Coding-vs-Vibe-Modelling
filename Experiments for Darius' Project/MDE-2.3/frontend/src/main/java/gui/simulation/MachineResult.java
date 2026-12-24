package gui.simulation;

import dtps.SimMachine;
import dtps.SimMachineResult;
import gui.logic.RunComparison;
import gui.logic.RunDetailsFormat;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;

@Component
public class MachineResult extends MachineResultTOP {

  @Override
  public String getSlotKey(SimMachine slot) {
    return RunDetailsFormat.slotKey(slot.getConfig().getProcessName());
  }

  /** A machine has a result from the moment it starts. */
  @Override
  public Boolean isStarted(SimMachine slot) {
    return slot.getResultGem().isPresent();
  }

  @Override
  public List<String> getMachineLabels() {
    return RunComparison.machineLabels();
  }

  @Override
  public String getMachineValue(SimMachine slot, String label) {
    return slot.getResultGem().isPresent() ? valueOf(slot.getResult(), label) : "";
  }

  /** A method of its own with the result as parameter, so that the view follows changes of the result. */
  private String valueOf(SimMachineResult result, String label) {
    return RunComparison.machine(result, label);
  }
}
