package com.SE.Vibe.Coding_Base.monitoring;

/** Constants that appear in more than one place (SRS Table 1.3). */
public final class Constants {

	/** Step at which a machine adds its invented CO2 and energy use to the totals (MON-5). */
	public static final int STATS_UPDATE_INTERVAL = 100;

	/** Highest score a machine in state ERROR can have (MON-6). */
	public static final int ERROR_STATE_SCORE_CAP = 25;

	private Constants() {
	}
}
