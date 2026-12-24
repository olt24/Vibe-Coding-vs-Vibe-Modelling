package com.SE.Vibe.Coding_Base.simulation;

/** Constants of Table 1.3 that the model uses. */
public final class SimConstants {

	/** Extra time of a tool swap at the sorting line (TOOL_SWAP_MS). */
	public static final long TOOL_SWAP_MS = 500;
	/** Energy of one executed transition in Wh (ENERGY_PER_TRANSITION). */
	public static final int ENERGY_PER_TRANSITION_WH = 2;
	/** Energy drawn while a slot waits for its recovery, in Wh per second of downtime (IDLE_DRAW). */
	public static final double IDLE_DRAW_WH_PER_S = 0.2;
	/** Extra time per transition of a red workpiece at multiProcessing (Table 4.1). */
	public static final long RED_SURCHARGE_MS = 500;
	/** Extra time per transition of a blue workpiece at highBay (Table 4.1). */
	public static final long BLUE_SURCHARGE_MS = 400;

	private SimConstants() {
	}
}
