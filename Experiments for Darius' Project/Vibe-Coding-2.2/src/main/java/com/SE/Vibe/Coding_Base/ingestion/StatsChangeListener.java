package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.monitoring.GlobalStats;

/** Called after the global statistics changed and were persisted. */
public interface StatsChangeListener {

	void onStatsChanged(GlobalStats stats);
}
