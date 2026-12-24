package ftdt.sim;

import jsweet.lang.Erased;

/** A machine overheated (MOD-6) at a simulated time in milliseconds since the start of the run. */
@Erased
public record OverheatingEvent(String machine, long time) {
}
