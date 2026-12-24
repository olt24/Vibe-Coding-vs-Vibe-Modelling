package ftdt.sim;

import jsweet.lang.Erased;

import java.util.List;

/**
 * The parameters of a run (SRS Table 3.2).
 *
 * @param machinePowerMultipliers one entry per machine, in process order
 */
@Erased
public record RunParameters(
    int simulationDays,
    int simulationHours,
    int simulationMinutes,
    int speedMultiplier,
    double packageGenerationInterval,
    List<Double> machinePowerMultipliers) {
}
