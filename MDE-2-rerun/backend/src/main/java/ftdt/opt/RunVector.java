package ftdt.opt;

import jsweet.lang.Erased;

import java.util.List;

/**
 * The run parameters of SRS Table 3.2 of a run or a candidate.
 *
 * @param multipliers the power multiplier of each machine, in process order
 */
@Erased
public record RunVector(int simulationDays, int simulationHours, int simulationMinutes, int speedMultiplier,
                        double packageGenerationInterval, List<Double> multipliers) {
}
