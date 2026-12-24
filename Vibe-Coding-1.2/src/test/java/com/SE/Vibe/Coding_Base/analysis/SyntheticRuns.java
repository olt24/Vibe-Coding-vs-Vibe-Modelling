package com.SE.Vibe.Coding_Base.analysis;

import java.sql.SQLException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.OptionalDouble;

import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunRepository;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

/** Stored runs with chosen figures, written through the real store. */
public final class SyntheticRuns {

	public static final Instant START = Instant.parse("2026-11-27T10:00:00Z");

	private SyntheticRuns() {
	}

	/** Parameters of 150 minutes with every m = 1.0 but those given, such as {@code "HighBay01", "0.5"}. */
	public static RunParameters parameters(int speed, String g, String... changedMultipliers) {
		Map<String, String> multipliers = new java.util.LinkedHashMap<>();
		for (Machine machine : Machine.values()) {
			multipliers.put(machine.machineName(), "1.0");
		}
		for (int i = 0; i < changedMultipliers.length; i += 2) {
			multipliers.put(changedMultipliers[i], changedMultipliers[i + 1]);
		}
		StringBuilder json = new StringBuilder("{\"simulationDays\":0,\"simulationHours\":2,\"simulationMinutes\":30,"
				+ "\"speedMultiplier\":" + speed + ",\"packageGenerationInterval\":" + g
				+ ",\"machinePowerMultipliers\":{");
		multipliers.forEach((name, value) -> json.append('"').append(name).append("\":").append(value).append(','));
		json.setCharAt(json.length() - 1, '}');
		return RunParameters.parse(json.append('}').toString());
	}

	/** A run without results, as an active or interrupted one is stored. */
	public static long started(RunRepository store, RunParameters parameters) throws SQLException {
		return store.create(parameters, START);
	}

	/** A run with these results. */
	public static long ended(RunRepository store, RunParameters parameters, long durationMillis, long expected,
			int generated, double realThroughput, double totalEnergy) throws SQLException {
		long id = store.create(parameters, START);
		store.finish(id, START.plusMillis(durationMillis), durationMillis,
				results(expected, generated, realThroughput, totalEnergy), List.of());
		return id;
	}

	/**
	 * An ended run with these packages as the stored ones, and these energies and overheating events of the
	 * machines, in process order. The figures that are computed when shown follow from them alone.
	 */
	public static long endedWith(RunRepository store, List<PackageView> packages, int generated,
			double[] energies, int[] overheatings) throws SQLException {
		long id = store.create(parameters(2, "1.0"), START);
		Map<Machine, Double> energy = new EnumMap<>(Machine.class);
		Map<Machine, Integer> overheated = new EnumMap<>(Machine.class);
		Map<Machine, Integer> processed = new EnumMap<>(Machine.class);
		double total = 0;
		for (Machine machine : Machine.values()) {
			energy.put(machine, energies[machine.ordinal()]);
			total += energies[machine.ordinal()];
			overheated.put(machine, overheatings[machine.ordinal()]);
			processed.put(machine, 10 + machine.ordinal());
		}
		store.finish(id, START.plusMillis(1), 1, new RunResults(150, generated, 0, 60, 58.8, 1, 1.02, List.of(generated),
				Map.of(), OptionalDouble.empty(), energy, total, 0, List.of(total), List.of(total), processed,
				overheated), packages);
		return id;
	}

	private static RunResults results(long expected, int generated, double realThroughput, double totalEnergy) {
		Map<Machine, Double> energy = new EnumMap<>(Machine.class);
		Map<Machine, Integer> counts = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			energy.put(machine, totalEnergy / 6);
			counts.put(machine, 0);
		}
		Map<PackageColor, Integer> colours = new EnumMap<>(PackageColor.class);
		return new RunResults(expected, generated, 0, 0, realThroughput, 0, 0, new ArrayList<>(), colours,
				OptionalDouble.empty(), energy, totalEnergy, 0, List.of(), List.of(), counts, counts);
	}
}
