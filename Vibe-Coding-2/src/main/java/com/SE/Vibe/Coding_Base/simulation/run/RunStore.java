package com.SE.Vibe.Coding_Base.simulation.run;

import java.sql.SQLException;
import java.time.Instant;
import java.util.List;

import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;

/** Where runs are kept. Runs are only added and completed, never removed. */
public interface RunStore {

	/**
	 * Stores a run as it starts, with its parameters and parameter vector.
	 *
	 * @return its ID, which the database generates
	 */
	long create(Instant timeCreated, RunParameters parameters) throws SQLException;

	/**
	 * Stores how a run ended: its results, machine results and packages, all at
	 * once or, if this fails, none of them.
	 *
	 * @param durationMillis the real duration
	 */
	void complete(long runId, Instant timeEnded, long durationMillis, RunResults results, List<PackageView> packages)
			throws SQLException;
}
