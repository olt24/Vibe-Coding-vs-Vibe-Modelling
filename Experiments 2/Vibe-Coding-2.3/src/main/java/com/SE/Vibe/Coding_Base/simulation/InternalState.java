package com.SE.Vibe.Coding_Base.simulation;

/** Internal attributes of the simulated machines (SRS Table 5.1); no result depends on them. */
public class InternalState {

	public enum TurntablePosition {
		VACUUM, SAW, BELT
	}

	public enum CranePosition {
		HOME, CONVEYOR, RACK
	}

	/** An immutable copy, for results and tests. */
	public record Snapshot(boolean itemGrabbed, boolean ovenLight, boolean itemInOven, boolean sawRunning,
			TurntablePosition turntablePosition, boolean itemOnCantilever, CranePosition cranePosition, int storedItems) {
	}

	public boolean itemGrabbed;
	public boolean ovenLight;
	public boolean itemInOven;
	public boolean sawRunning;
	public TurntablePosition turntablePosition = TurntablePosition.VACUUM;
	public boolean itemOnCantilever;
	public CranePosition cranePosition = CranePosition.HOME;
	/** Starts at 0 in each run. */
	public int storedItems;

	/** Reset of the multi-processing slot. */
	public void resetMultiProcessing() {
		ovenLight = false;
		itemInOven = false;
		sawRunning = false;
		turntablePosition = TurntablePosition.VACUUM;
	}

	/** Reset of the high-bay slot. */
	public void resetHighBay() {
		itemOnCantilever = false;
		cranePosition = CranePosition.HOME;
	}

	public Snapshot snapshot() {
		return new Snapshot(itemGrabbed, ovenLight, itemInOven, sawRunning, turntablePosition, itemOnCantilever,
				cranePosition, storedItems);
	}
}
