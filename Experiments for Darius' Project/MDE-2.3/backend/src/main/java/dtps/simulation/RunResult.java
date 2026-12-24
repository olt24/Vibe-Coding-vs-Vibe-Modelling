package dtps.simulation;

/**
 * The results of a run as a whole (SRS Table 4.3).
 *
 * @param failureReason empty unless the run failed
 * @param countMachines the number of slots of the run; once it has ended, of the slots that started
 * @param durationSec   whole seconds of real time since the start, at least 1 once ended
 */
public record RunResult(RunStatus status, String failureReason, long totalConsumption, int countMachines,
                        long avgConsumption, long durationSec) {
}
