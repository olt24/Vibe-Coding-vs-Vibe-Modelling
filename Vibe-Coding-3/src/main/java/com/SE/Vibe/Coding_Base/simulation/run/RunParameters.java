package com.SE.Vibe.Coding_Base.simulation.run;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.simulation.engine.SimulationParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * The parameters of a run (SRS Table 3.2), already checked: {@link RunParametersParser} makes them. g
 * and the multipliers are kept in tenths, so that they are exactly what was entered.
 */
public record RunParameters(int simulationDays, int simulationHours, int simulationMinutes, int speedMultiplier,
		int packageIntervalTenths, Map<Machine, Integer> multiplierTenths) {

	/** The order of the multipliers in the parameter vector of SRS OPT-3, after g. Not process order. */
	public static final List<Machine> VECTOR_ORDER = List.of(Machine.SORTING_LINE_01, Machine.CONVEYOR_BELT_01,
			Machine.VACUUM_GRIPPER_01, Machine.VACUUM_GRIPPER_02, Machine.MULTI_PROCESSING_01,
			Machine.HIGH_BAY_01);

	/** The parameters as the API reads and writes them. */
	public record View(int simulationDays, int simulationHours, int simulationMinutes, int speedMultiplier,
			BigDecimal packageGenerationInterval, Map<String, BigDecimal> machinePowerMultipliers) {
	}

	public RunParameters {
		Map<Machine, Integer> copy = new EnumMap<>(Machine.class);
		copy.putAll(multiplierTenths);
		multiplierTenths = Collections.unmodifiableMap(copy);
	}

	/** T. */
	public int durationMinutes() {
		return simulationDays * 24 * 60 + simulationHours * 60 + simulationMinutes;
	}

	/** What the engine needs: everything but the speed. */
	SimulationParameters engineParameters() {
		Map<Machine, Double> multipliers = new EnumMap<>(Machine.class);
		multiplierTenths.forEach((machine, tenths) -> multipliers.put(machine, tenths / 10.0));
		return new SimulationParameters(durationMinutes(), packageIntervalTenths, multipliers);
	}

	/** g and the six multipliers, in the order of the parameter vector. */
	List<BigDecimal> vector() {
		List<BigDecimal> vector = new ArrayList<>();
		vector.add(decimal(packageIntervalTenths));
		VECTOR_ORDER.forEach(machine -> vector.add(decimal(multiplierTenths.get(machine))));
		return vector;
	}

	/** The multipliers by machine name, in process order. */
	Map<String, BigDecimal> multipliersByName() {
		Map<String, BigDecimal> byName = new LinkedHashMap<>();
		Arrays.stream(Machine.values())
				.forEach(machine -> byName.put(machine.machineName(), decimal(multiplierTenths.get(machine))));
		return byName;
	}

	public View view() {
		return new View(simulationDays, simulationHours, simulationMinutes, speedMultiplier,
				decimal(packageIntervalTenths), multipliersByName());
	}

	/** A number of tenths with its one decimal. */
	static BigDecimal decimal(int tenths) {
		return BigDecimal.valueOf(tenths, 1);
	}
}
