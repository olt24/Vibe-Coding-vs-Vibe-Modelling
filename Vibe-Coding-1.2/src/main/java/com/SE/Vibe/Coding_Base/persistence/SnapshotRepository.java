package com.SE.Vibe.Coding_Base.persistence;

import java.sql.SQLException;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;

/** Where snapshots of the live twins are kept. There is no way to remove one. */
public interface SnapshotRepository {

	/** Adds a snapshot. */
	void save(TwinSnapshot twin) throws SQLException;

	/** The most recently added snapshot of every machine that has one. */
	Map<Machine, TwinSnapshot> latestPerMachine() throws SQLException;
}
