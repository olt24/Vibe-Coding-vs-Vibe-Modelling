package com.SE.Vibe.Coding_Base.monitoring;

/** Called after the statistics (totals or health score) changed. */
public interface StatsChangeListener {

	void onStatsChanged(GlobalStats stats);
}
