/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.SimMachine;
import dtps.Simulation;
import dtps.SimulationService;
import gui.logic.RunDetailText;
import gui.logic.SimulationConfigFile;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

/**
 * The details of one run. The texts, the slot order and the log cut are in
 * {@code gui.logic.RunDetailText}; this class reads the run, so that the view redraws when it
 * changes. A nested component is drawn once before its run has arrived: everything accepts null.
 */
@umlp.jsweet.extension.annotation.Component
public class RunDetails extends RunDetailsTOP {

  private List<SimMachine> orderedSlots = new ArrayList<>();

  @Override
  public void init() {
    // the logs are collapsed until the user opens one
    setOpenLogsInternal("");
    super.init();
  }

  // ---- the run

  /** A run that has not arrived has no id yet; the generated getter may hand out an empty one. */
  public String getIdLine() {
    String id = RunDetailText.idText(getRun());
    return id.length() == 0 ? "" : "Run " + id;
  }

  public String getModeLine() {
    return RunDetailText.idText(getRun()).length() == 0 ? "" : "Mode: " + RunDetailText.modeText(getRun());
  }

  public String getSummaryLine() {
    return RunDetailText.summaryText(getRun());
  }

  /** Stop is offered only while the run works. */
  public Boolean isWorking() {
    return RunDetailText.isRunning(getRun());
  }

  /** Restart is offered only once the run has ended. */
  public Boolean isEnded() {
    return RunDetailText.hasEnded(getRun());
  }

  public Consumer<Void> stopRun() {
    return event -> {
      if (getRun() != null) {
        SimulationService.executeStopSimulation(getRun().getGemId()).wasSuccessful();
      }
    };
  }

  public Consumer<Void> restartRun() {
    return event -> {
      if (getRun() != null) {
        SimulationService.executeRestartSimulation(getRun().getGemId()).wasSuccessful();
      }
    };
  }

  // ---- the export (SIM-8)

  /** The name of the exported file: the run's name with forbidden characters replaced. */
  public String getExportFileName() {
    return SimulationConfigFile.fileName(getRun());
  }

  /** The run's configuration as the text of the exported file; empty until the run has arrived. */
  public String getExportText() {
    return SimulationConfigFile.exportText(getRun());
  }

  // ---- the slots

  /** The run's slots in line order; the same list while the slots and their order are the same. */
  public List<SimMachine> getOrderedSlots() {
    Simulation run = getRun();
    List<SimMachine> sorted = RunDetailText.inLineOrder(run == null ? null : run.getSlotsList());
    if (!RunDetailText.sameSlots(sorted, orderedSlots)) {
      orderedSlots = sorted;
    }
    return orderedSlots;
  }

  public String keyOf(SimMachine slot) {
    return RunDetailText.slotKey(slot);
  }

  public String processedOf(SimMachine slot) {
    return RunDetailText.processedText(slot, getRun());
  }

  public String stateOf(SimMachine slot) {
    return RunDetailText.stateText(slot);
  }

  // ---- the logs

  public String toggleLabel(SimMachine slot) {
    return isLogOpen(slot) ? "Hide log" : "Show log";
  }

  public Boolean isLogOpen(SimMachine slot) {
    String key = RunDetailText.slotKey(slot);
    return key.length() > 0 && ("," + openLogsText() + ",").indexOf("," + key + ",") >= 0;
  }

  /** Opens the log of a slot, or closes it: only that slot's. */
  public Consumer<Void> toggleLog(SimMachine slot) {
    return event -> {
      String key = RunDetailText.slotKey(slot);
      if (key.length() == 0) {
        return;
      }
      String kept = "";
      boolean wasOpen = false;
      for (String open : openLogsText().split(",")) {
        if (open.equals(key)) {
          wasOpen = true;
        } else if (open.length() > 0) {
          kept = kept + (kept.length() == 0 ? "" : ",") + open;
        }
      }
      setOpenLogs(wasOpen ? kept : kept + (kept.length() == 0 ? "" : ",") + key);
    };
  }

  /** The log of a slot as it is drawn: at most 400 lines, the first possibly "n lines skipped". */
  public String logOf(SimMachine slot) {
    return slot == null ? "" : RunDetailText.logText(slot.getActionLog());
  }

  private String openLogsText() {
    return getOpenLogs() == null ? "" : getOpenLogs();
  }
}
