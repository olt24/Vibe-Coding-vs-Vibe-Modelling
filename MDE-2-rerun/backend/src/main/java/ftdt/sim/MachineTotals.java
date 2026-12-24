package ftdt.sim;

import jsweet.lang.Erased;

/** The results of one machine in a run: energy in Wh, overheating events and processed packages. */
@Erased
public record MachineTotals(String machineName, double energy, int overheatingCounter, int processedSteps) {
}
