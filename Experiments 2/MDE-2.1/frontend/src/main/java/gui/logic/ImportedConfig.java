/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import java.util.ArrayList;
import java.util.List;

/**
 * What reading a configuration file gave: either the 13 values of SRS Table 3.3 or the
 * messages that name why the file starts nothing. Plain data that also runs in the browser.
 */
public class ImportedConfig {

  /** Empty when the file may start a run. */
  public List<String> messages = new ArrayList<>();

  public String simulationName = "";
  public int simulationSpeed;
  public boolean allMachines;
  /** In line order, each once, for a partial run; empty for a full run. */
  public String machineKeys = "";
  public int errorChancePercent;
  public int nonRecoverableErrorChancePercent;
  public int maxRetriesPerPackage = 2;
  public int errorRecoveryTimeSec;
  public int redPackagesCount = 1;
  public int bluePackagesCount = 1;
  public String packageOrder = SimulationForm.COLOR_SORTED;
  public int randomSeed;
  public boolean verboseLog;

  public boolean isValid() {
    return messages.size() == 0;
  }
}
