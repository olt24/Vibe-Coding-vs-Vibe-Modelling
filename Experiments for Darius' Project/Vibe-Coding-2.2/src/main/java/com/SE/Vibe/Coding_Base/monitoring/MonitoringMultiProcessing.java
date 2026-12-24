package com.SE.Vibe.Coding_Base.monitoring;

public class MonitoringMultiProcessing extends MonitoringMachine {

	private boolean conveyorRunning;
	private boolean actOvenInward;
	private boolean sensOven;
	private boolean ovenLight;
	private boolean actGripperToOven;
	private boolean sensTurntablePosVacuum;
	private boolean actRotClockwise;
	private boolean sensTurntablePosSaw;
	private boolean actSaw;
	private boolean conveyorForward;
	private boolean compressor;

	public boolean isConveyorRunning() { return conveyorRunning; }
	public void setConveyorRunning(boolean v) { this.conveyorRunning = v; }
	public boolean isActOvenInward() { return actOvenInward; }
	public void setActOvenInward(boolean v) { this.actOvenInward = v; }
	public boolean isSensOven() { return sensOven; }
	public void setSensOven(boolean v) { this.sensOven = v; }
	public boolean isOvenLight() { return ovenLight; }
	public void setOvenLight(boolean v) { this.ovenLight = v; }
	public boolean isActGripperToOven() { return actGripperToOven; }
	public void setActGripperToOven(boolean v) { this.actGripperToOven = v; }
	public boolean isSensTurntablePosVacuum() { return sensTurntablePosVacuum; }
	public void setSensTurntablePosVacuum(boolean v) { this.sensTurntablePosVacuum = v; }
	public boolean isActRotClockwise() { return actRotClockwise; }
	public void setActRotClockwise(boolean v) { this.actRotClockwise = v; }
	public boolean isSensTurntablePosSaw() { return sensTurntablePosSaw; }
	public void setSensTurntablePosSaw(boolean v) { this.sensTurntablePosSaw = v; }
	public boolean isActSaw() { return actSaw; }
	public void setActSaw(boolean v) { this.actSaw = v; }
	public boolean isConveyorForward() { return conveyorForward; }
	public void setConveyorForward(boolean v) { this.conveyorForward = v; }
	public boolean isCompressor() { return compressor; }
	public void setCompressor(boolean v) { this.compressor = v; }
}
