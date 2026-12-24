/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.commands.StartSimulation;
import gui.logic.ConfigReader;
import gui.logic.ImportedConfig;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

import java.util.function.Consumer;

@Component()
public class RunImport extends RunImportTOP {

  @Override
  public Consumer<String> importText() {
    return text -> start(reader().read(text));
  }

  @Override
  public Boolean hasProblem(String problem) {
    return problem != null && problem.length() > 0;
  }

  /** Replaced in tests, where there is no browser to parse JSON. */
  public ConfigReader reader() {
    return new ConfigReader();
  }

  private void start(ImportedConfig c) {
    if (c.problem.length() > 0) {
      setProblem("No run was started. " + c.problem);
      return;
    }
    setProblem("");
    CommandManager.executeCommand(new StartSimulation(c.simulationName, c.simulationSpeed, c.allMachines,
        c.machineKeys, c.errorChancePercent, c.nonRecoverableErrorChancePercent, c.maxRetriesPerPackage,
        c.errorRecoveryTimeSec, c.redPackagesCount, c.bluePackagesCount, c.packageOrder, c.randomSeed,
        c.verboseLog));
  }
}
