package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.Random;
import java.util.function.Consumer;

import com.SE.Vibe.Coding_Base.twin.Machine;

/** Helpers for the engine tests. */
final class Engines {

	private Engines() {
	}

	/** Simulated seconds as the engine counts time. */
	static long seconds(double seconds) {
		return Math.round(seconds * SimulationEngine.MICROS_PER_SECOND);
	}

	static long minutes(double minutes) {
		return seconds(minutes * 60);
	}

	/** T in minutes and g, with every multiplier 1. */
	static SimulationParameters parameters(int minutes, double interval) {
		return SimulationParameters.withDefaultMultipliers(minutes, (int) Math.round(interval * 10));
	}

	/** The same with multipliers of one decimal from 0.5 to 2.0, drawn from the seed. */
	static SimulationParameters mixedParameters(int minutes, double interval, long seed) {
		Random random = new Random(seed);
		SimulationParameters parameters = parameters(minutes, interval);
		for (Machine machine : Machine.values()) {
			parameters = parameters.withMultiplier(machine, (5 + random.nextInt(16)) / 10.0);
		}
		return parameters;
	}

	static SimulationEngine engine(int minutes, double interval) {
		return new SimulationEngine(parameters(minutes, interval), new Random(1));
	}

	/** An engine that reports every state change. */
	static SimulationEngine traced(SimulationParameters parameters, Random random,
			Consumer<SimulationEngine.StateChange> trace) {
		return new SimulationEngine(parameters, random, (machine, atMicros) -> { }, trace);
	}

	/** Draws the same colour for every package. */
	static Random always(PackageColor colour) {
		return new Random() {

			private static final long serialVersionUID = 1;

			@Override
			public int nextInt(int bound) {
				return colour.ordinal();
			}
		};
	}
}
