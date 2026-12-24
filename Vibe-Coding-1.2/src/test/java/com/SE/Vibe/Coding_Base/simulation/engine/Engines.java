package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.Random;

/** What the engine tests share. */
final class Engines {

	static final long SECOND = 1_000_000L;
	static final long MINUTE = 60 * SECOND;

	private Engines() {
	}

	static SimulationEngine engine(EngineParameters parameters) {
		return new SimulationEngine(parameters, new Random(1));
	}

	/** A generator whose colour draws are RED, BLUE, WHITE, RED and so on, and that counts them. */
	static final class CyclingRandom extends Random {

		private static final long serialVersionUID = 1L;
		int draws;

		@Override
		public int nextInt(int bound) {
			if (bound != 3) {
				throw new AssertionError("a draw among " + bound);
			}
			return draws++ % 3;
		}
	}
}
