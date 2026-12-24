package com.SE.Vibe.Coding_Base.monitoring;

/** The sorting line. */
public class MonitoringSortingLine extends MonitoringMachine {

	private boolean conveyorRunning;
	private boolean compressorRunning;
	private boolean actRedEjector;

	public boolean isConveyorRunning() {
		return conveyorRunning;
	}

	public void setConveyorRunning(boolean conveyorRunning) {
		this.conveyorRunning = conveyorRunning;
	}

	public boolean isCompressorRunning() {
		return compressorRunning;
	}

	public void setCompressorRunning(boolean compressorRunning) {
		this.compressorRunning = compressorRunning;
	}

	public boolean isActRedEjector() {
		return actRedEjector;
	}

	public void setActRedEjector(boolean actRedEjector) {
		this.actRedEjector = actRedEjector;
	}
}
