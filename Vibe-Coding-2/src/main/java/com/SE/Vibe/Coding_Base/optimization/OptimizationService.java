package com.SE.Vibe.Coding_Base.optimization;

import java.sql.SQLException;
import java.util.List;
import java.util.Optional;
import java.util.Random;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import org.springframework.stereotype.Component;

/** Suggests parameters for a stored run (SRS OPT-3). It only reads. */
@Component
public class OptimizationService {

	private final PastRuns runs;
	private final Random random;

	/** @param random the one generator of FT-DT, which the simulation draws from too */
	public OptimizationService(PastRuns runs, Random random) {
		this.runs = runs;
		this.random = random;
	}

	/** @return a suggestion for each goal, or nothing if there is no run with the ID */
	public Optional<List<Suggestion>> optimize(long runId, FixedValues fixed) throws SQLException {
		Optional<RunParameters> run = runs.parametersOf(runId);
		if (run.isEmpty()) {
			return Optional.empty();
		}
		return Optional.of(Optimizer.optimize(run.get(), fixed, runs.pastRuns(), random));
	}
}
