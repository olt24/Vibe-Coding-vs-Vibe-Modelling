/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.SimConfig;
import dtps.Simulation;
import gui.logic.ConfigFile;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class RunExport extends RunExportTOP {

  // in the browser the run and its configuration arrive after the component has been set up
  @Override
  public String fileNameOf(Simulation run) {
    return run == null ? "" : ConfigFile.fileName(run.getName());
  }

  /** Name, mode and keys as the run holds them, everything else from its configuration. */
  @Override
  public String exportText(Simulation run, SimConfig config) {
    if (run == null || config == null) {
      return "";
    }
    return ConfigFile.json(run.getName(), config.getSpeedModifier(), run.isFullSimulation(), run.getMachineKeys(),
        config.getErrorChance(), config.getNonRecoverableErrorChance(), config.getMaxRetriesPerPackage(),
        config.getErrorRecoveryTimeMs(), config.getRedPackagesCount(), config.getBluePackagesCount(),
        config.getPackageOrder().name(), config.getRandomSeed(), config.isVerboseLog());
  }
}
