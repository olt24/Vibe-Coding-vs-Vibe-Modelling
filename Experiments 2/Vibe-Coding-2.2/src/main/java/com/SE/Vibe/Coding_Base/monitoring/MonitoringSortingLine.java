package com.SE.Vibe.Coding_Base.monitoring;

public class MonitoringSortingLine extends MonitoringMachine {

	private boolean conveyorRunning;
	private boolean compressorRunning;
	private boolean actRedEjector;

	public boolean isConveyorRunning() { return conveyorRunning; }
	public void setConveyorRunning(boolean v) { this.conveyorRunning = v; }
	public boolean isCompressorRunning() { return compressorRunning; }
	public void setCompressorRunning(boolean v) { this.compressorRunning = v; }
	public boolean isActRedEjector() { return actRedEjector; }
	public void setActRedEjector(boolean v) { this.actRedEjector = v; }
}
