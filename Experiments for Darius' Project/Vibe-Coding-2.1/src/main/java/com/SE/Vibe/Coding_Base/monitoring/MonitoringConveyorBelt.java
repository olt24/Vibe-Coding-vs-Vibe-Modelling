package com.SE.Vibe.Coding_Base.monitoring;

/** The conveyor belt. */
public class MonitoringConveyorBelt extends MonitoringMachine {

	/** Conveyor direction: true is forward, false backward. */
	private boolean forward;
	private boolean conveyorRunning;
	/**
	 * Last value of {@code conveyorActBackward}, needed to decide {@code conveyorRunning}. It is not an attribute
	 * of Table 3.1, so its methods are no bean properties and it is neither served nor stored.
	 */
	private boolean latestBackward;

	public boolean isForward() {
		return forward;
	}

	public void setForward(boolean forward) {
		this.forward = forward;
	}

	public boolean isConveyorRunning() {
		return conveyorRunning;
	}

	public void setConveyorRunning(boolean conveyorRunning) {
		this.conveyorRunning = conveyorRunning;
	}

	public boolean latestBackward() {
		return latestBackward;
	}

	public void rememberBackward(boolean backward) {
		latestBackward = backward;
	}
}
