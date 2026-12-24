package gui.simulation;

import dtps.PackageOrder;
import dtps.SimConfig;
import dtps.SimMachine;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.commands.RestartSimulation;
import dtps.commands.StopSimulation;
import gui.logic.RunConfigFile;
import gui.logic.RunDetailsFormat;
import gui.logic.RunForm;
import gui.logic.RunList;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;
import java.util.function.Consumer;

@Component
public class RunDetails extends RunDetailsTOP {

  @Override
  public String getTitle(Simulation run) {
    return run.getName();
  }

  @Override
  public String getIdText(Simulation run) {
    return "Simulation ID: " + run.getSimulationId();
  }

  @Override
  public String getSummary(Simulation run) {
    return RunDetailsFormat.summary(run.getState(), run.getDuration(), run.getFailureReason());
  }

  @Override
  public String getModeText(Simulation run) {
    return "Mode: " + RunList.modeText(run.isFullSimulation());
  }

  @Override
  public Boolean isRunning(Simulation run) {
    return run.getState() == SimulationState.RUNNING;
  }

  @Override
  public List<SimMachine> getSlots(Simulation run) {
    return RunDetailsFormat.inLineOrder(run.getSlotsList());
  }

  @Override
  public Consumer<Void> stop(Simulation run) {
    return event -> {
      CommandManager.executeCommand(new StopSimulation(run.getGemId()));
    };
  }

  /** Closes the details, so that the new run at the head of the list is seen. */
  @Override
  public Consumer<Void> restart(Simulation run) {
    return event -> {
      CommandManager.executeCommand(new RestartSimulation(run.getGemId()));
      getClosed().accept(null);
    };
  }

  @Override
  public String getExportName(Simulation run) {
    return RunConfigFile.fileName(run.getName());
  }

  /** The configuration with which the run was executed, with its actual seed. */
  @Override
  public String getExportContent(Simulation run) {
    SimConfig config = run.getConfig();
    RunForm form = new RunForm();
    form.name = run.getName();
    form.speed = "" + config.getSpeedModifier();
    form.mode = run.isFullSimulation() ? RunForm.FULL_RUN : RunForm.PARTIAL_RUN;
    form.selectedKeys = RunConfigFile.keys(run.getMachineKeys());
    form.errorChance = "" + Math.round(config.getErrorChance() * 100);
    form.nonRecoverableShare = "" + Math.round(config.getNonRecoverableErrorChance() * 100);
    form.retries = "" + config.getMaxRetriesPerPackage();
    form.recoveryTime = "" + Math.round(config.getErrorRecoveryTimeMs() / 1000.0);
    form.redCount = "" + config.getRedPackagesCount();
    form.blueCount = "" + config.getBluePackagesCount();
    form.packageOrder = config.getPackageOrder() == PackageOrder.RANDOM ? RunForm.RANDOM : RunForm.COLOR_SORTED;
    form.seed = "" + config.getRandomSeed();
    form.verboseLog = config.isVerboseLog();
    return RunConfigFile.json(form);
  }

  @Override
  public Consumer<Void> close() {
    return event -> getClosed().accept(null);
  }
}
