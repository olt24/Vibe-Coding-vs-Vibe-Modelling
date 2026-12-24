package com.SE.Vibe.Coding_Base.simulation.run;

import java.sql.SQLException;
import java.time.Instant;
import java.util.List;

import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;

/** Where runs are kept. There is no way to remove one (SIM-9). */
public interface RunRepository {

	/** The highest ID of a stored run, or 0 without any. IDs only increase (DAT-2). */
	long newestRunId() throws SQLException;

	/**
	 * Stores a run that is starting, with its parameters and without results.
	 *
	 * @return its ID, which the database generates
	 */
	long create(RunParameters parameters, Instant timeCreated) throws SQLException;

	/** Stores the end of a run and its results, all of them or nothing. */
	void finish(long runId, Instant timeEnded, long durationMillis, RunResults results, List<PackageView> packages)
			throws SQLException;
}
