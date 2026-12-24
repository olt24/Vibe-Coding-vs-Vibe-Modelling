/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import java.util.ArrayList;
import java.util.List;

/**
 * A simulated twin of a machine at one moment (SRS MON-5): the state of MOD-9, the name of the
 * state of Table 4.2, the heat level, the overload (heat level in percent of HEAT_THRESHOLD,
 * rounded) and the overheating counter.
 */
@jsweet.lang.Erased
public final class TwinSnapshot {

  private final String machineName;
  private final SimMachineState state;
  private final String stateName;
  private final int heatLevel;
  private final int overloadPercent;
  private final int overheatingCounter;

  public TwinSnapshot(String machineName, SimMachineState state, String stateName, int heatLevel,
      int overheatingCounter) {
    this.machineName = machineName;
    this.state = state;
    this.stateName = stateName;
    this.heatLevel = heatLevel;
    this.overloadPercent = overloadPercent(heatLevel);
    this.overheatingCounter = overheatingCounter;
  }

  /** Heat level ÷ HEAT_THRESHOLD × 100, rounded to the nearest whole percent. */
  public static int overloadPercent(int heatLevel) {
    int threshold = SimConstants.HEAT_THRESHOLD;
    return (heatLevel * 100 + threshold / 2) / threshold;
  }

  public String getMachineName() {
    return machineName;
  }

  public SimMachineState getState() {
    return state;
  }

  public String getStateName() {
    return stateName;
  }

  public int getHeatLevel() {
    return heatLevel;
  }

  public int getOverloadPercent() {
    return overloadPercent;
  }

  public int getOverheatingCounter() {
    return overheatingCounter;
  }

  /** The simulated twins of all machines of the engine in process order. */
  public static List<TwinSnapshot> all(SimulationEngine engine) {
    List<TwinSnapshot> result = new ArrayList<>();
    for (int i = 0; i < engine.getMachineCount(); i++) {
      result.add(new TwinSnapshot(engine.getMachineName(i), engine.getTwinState(i),
          engine.getStateName(i), engine.getHeatLevel(i), engine.getOverheatingCount(i)));
    }
    return result;
  }
}
