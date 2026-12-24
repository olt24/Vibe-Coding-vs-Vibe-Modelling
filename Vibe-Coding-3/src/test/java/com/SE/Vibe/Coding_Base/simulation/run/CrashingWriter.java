package com.SE.Vibe.Coding_Base.simulation.run;

import java.nio.file.Path;
import java.time.Instant;
import java.util.Random;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;

/**
 * A program for {@link RunDurabilityTest}: it stores a run and, the moment the store says it is done,
 * ends its process without closing anything, as a kill or a crash would. With {@code end} as second
 * argument it also stores the run's end first.
 */
final class CrashingWriter {

	/** The exit status that says the program got as far as it should. */
	static final int HALTED = 42;

	private CrashingWriter() {
	}

	public static void main(String[] args) throws Exception {
		Database database = Runs.fileDatabase(Path.of(args[0]));
		RunStore store = new RunStore(database);
		RunParameters parameters = Runs.parameters(10, 1, "3.0");
		long id = store.insertStarted(parameters, Instant.now());
		if (args[1].equals("end")) {
			SimulationEngine engine = new SimulationEngine(parameters.engineParameters(), new Random(1));
			engine.advanceTo(engine.durationMicros());
			store.complete(id, Instant.now(), 1, engine.results(), engine.packages());
		}
		System.out.println("id " + id);
		System.out.flush();
		// No shutdown hook runs and nothing is flushed.
		Runtime.getRuntime().halt(HALTED);
	}
}
