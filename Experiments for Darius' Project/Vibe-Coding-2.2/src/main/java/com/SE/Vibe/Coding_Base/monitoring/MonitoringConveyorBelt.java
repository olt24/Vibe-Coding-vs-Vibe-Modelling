package com.SE.Vibe.Coding_Base.monitoring;

public class MonitoringConveyorBelt extends MonitoringMachine {

	/** Direction: true = forward, false = backward. */
	private boolean forward;
	private boolean conveyorRunning;

	public boolean isForward() { return forward; }
	public void setForward(boolean v) { this.forward = v; }
	public boolean isConveyorRunning() { return conveyorRunning; }
	public void setConveyorRunning(boolean v) { this.conveyorRunning = v; }
}
