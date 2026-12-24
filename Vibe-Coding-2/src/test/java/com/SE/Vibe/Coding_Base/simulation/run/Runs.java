package com.SE.Vibe.Coding_Base.simulation.run;

/** Request bodies for tests, in the parameter format. */
public final class Runs {

	private Runs() {
	}

	/** A body with the same multiplier for every machine. */
	public static String body(int days, int hours, int minutes, int speed, String interval, String multiplier) {
		return """
				{"simulationDays": %d, "simulationHours": %d, "simulationMinutes": %d, "speedMultiplier": %d,
				 "packageGenerationInterval": %s,
				 "machinePowerMultipliers": {"SortingLine01": %6$s, "VacuumGripper02": %6$s, "ConveyorBelt01": %6$s,
				   "VacuumGripper01": %6$s, "MultiProcessing01": %6$s, "HighBay01": %6$s}}"""
				.formatted(days, hours, minutes, speed, interval, multiplier);
	}

	/** Parameters of T minutes at speed s with package interval g and every multiplier 1.0. */
	public static RunParameters parameters(int minutes, int speed, String interval) {
		return RunParameters.parse(body(0, 0, minutes, speed, interval, "1.0"));
	}
}
