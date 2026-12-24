package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.EnumMap;
import java.util.Map;
import java.util.Random;

import com.SE.Vibe.Coding_Base.twin.Machine;

/** What the tests of the model need to set one up. */
final class Simulations {

	static final long SECOND = 1_000_000;
	static final long MINUTE = 60 * SECOND;

	private Simulations() {
	}

	/** Parameters with the same speed multiplier for every machine. */
	static SimulationParameters parameters(int minutes, double interval, double multiplier) {
		Map<Machine, Double> multipliers = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			multipliers.put(machine, multiplier);
		}
		return SimulationParameters.of(minutes, interval, multipliers);
	}

	/** A simulation with every speed multiplier at 1.0 and a fixed seed. */
	static SimulationEngine simulation(int minutes, double interval) {
		return new SimulationEngine(parameters(minutes, interval, 1.0), new Random(1));
	}

	/** A run to its end. */
	static SimulationEngine finished(SimulationParameters parameters, long seed) {
		SimulationEngine engine = new SimulationEngine(parameters, new Random(seed));
		engine.advanceTo(parameters.durationMicros());
		return engine;
	}

	/** Everything that can be seen of a simulation, to compare two of them. */
	static String picture(SimulationEngine engine) {
		return engine.nowMicros() + " " + engine.ended() + "\n" + engine.machines() + "\n" + engine.packages() + "\n"
				+ engine.results();
	}
}
