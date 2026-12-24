package com.SE.Vibe.Coding_Base.optimization;

import java.sql.SQLException;
import java.util.List;
import java.util.Optional;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;

/** What the optimization reads of the stored runs. */
public interface PastRuns {

	/** @return the parameters of the run with the ID, if there is one */
	Optional<RunParameters> parametersOf(long runId) throws SQLException;

	/** @return every stored run, whether or not it ran to its end, from one query */
	List<PastRun> pastRuns() throws SQLException;
}
