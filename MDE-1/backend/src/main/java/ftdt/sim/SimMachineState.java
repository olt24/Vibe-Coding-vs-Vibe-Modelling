/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

/** The state shown for a simulated machine (SRS MOD-9). */
@jsweet.lang.Erased
public enum SimMachineState {
  /** A wait state. */
  IDLE,
  /** An activity. */
  RUNNING,
  /** The overheating phases (added in step 11). */
  OVERHEATED
}
