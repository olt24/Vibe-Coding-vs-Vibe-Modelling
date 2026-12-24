/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

/** The source of real time for the pacing of a run; tests replace it with a fake clock. */
@jsweet.lang.Erased
public interface RunClock {

  /** Real time in milliseconds; only differences are used. */
  long nowMillis();
}
