package com.SE.Vibe.Coding_Base.monitoring;

/** The multi-processing station with oven. */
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

	public boolean isConveyorRunning() {
		return conveyorRunning;
	}

	public void setConveyorRunning(boolean conveyorRunning) {
		this.conveyorRunning = conveyorRunning;
	}

	public boolean isActOvenInward() {
		return actOvenInward;
	}

	public void setActOvenInward(boolean actOvenInward) {
		this.actOvenInward = actOvenInward;
	}

	public boolean isSensOven() {
		return sensOven;
	}

	public void setSensOven(boolean sensOven) {
		this.sensOven = sensOven;
	}

	public boolean isOvenLight() {
		return ovenLight;
	}

	public void setOvenLight(boolean ovenLight) {
		this.ovenLight = ovenLight;
	}

	public boolean isActGripperToOven() {
		return actGripperToOven;
	}

	public void setActGripperToOven(boolean actGripperToOven) {
		this.actGripperToOven = actGripperToOven;
	}

	public boolean isSensTurntablePosVacuum() {
		return sensTurntablePosVacuum;
	}

	public void setSensTurntablePosVacuum(boolean sensTurntablePosVacuum) {
		this.sensTurntablePosVacuum = sensTurntablePosVacuum;
	}

	public boolean isActRotClockwise() {
		return actRotClockwise;
	}

	public void setActRotClockwise(boolean actRotClockwise) {
		this.actRotClockwise = actRotClockwise;
	}

	public boolean isSensTurntablePosSaw() {
		return sensTurntablePosSaw;
	}

	public void setSensTurntablePosSaw(boolean sensTurntablePosSaw) {
		this.sensTurntablePosSaw = sensTurntablePosSaw;
	}

	public boolean isActSaw() {
		return actSaw;
	}

	public void setActSaw(boolean actSaw) {
		this.actSaw = actSaw;
	}

	public boolean isConveyorForward() {
		return conveyorForward;
	}

	public void setConveyorForward(boolean conveyorForward) {
		this.conveyorForward = conveyorForward;
	}

	public boolean isCompressor() {
		return compressor;
	}

	public void setCompressor(boolean compressor) {
		this.compressor = compressor;
	}
}
