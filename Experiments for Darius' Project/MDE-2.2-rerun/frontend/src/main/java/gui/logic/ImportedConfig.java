/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/**
 * What an imported file says: the parameters of a run, or in {@code problem} why it starts nothing.
 * The initial values are those of missing keys (SIM-9). JSweet-safe.
 */
public class ImportedConfig {

  public String problem = "";
  public String simulationName = "";
  public int simulationSpeed = 0;
  public boolean allMachines = false;
  public String machineKeys = "";
  public int errorChancePercent = 0;
  public int nonRecoverableErrorChancePercent = 0;
  public int maxRetriesPerPackage = 2;
  public int errorRecoveryTimeSec = 0;
  public int redPackagesCount = 1;
  public int bluePackagesCount = 1;
  public String packageOrder = "COLOR_SORTED";
  public int randomSeed = 0;
  public boolean verboseLog = false;
}
