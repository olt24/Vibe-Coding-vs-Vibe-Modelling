package com.SE.Vibe.Coding_Base.monitoring;

import java.util.LinkedHashMap;
import java.util.Map;

/** MultiProcessingwithOven attributes of SRS Table 3.1. */
public class MonitoringMultiProcessing extends MonitoringMachine {

	private volatile boolean conveyorRunning;
	private volatile boolean actOvenInward;
	private volatile boolean sensOven;
	private volatile boolean ovenLight;
	private volatile boolean actGripperToOven;
	private volatile boolean sensTurntablePosVacuum;
	private volatile boolean actRotClockwise;
	private volatile boolean sensTurntablePosSaw;
	private volatile boolean actSaw;
	private volatile boolean conveyorForward;
	private volatile boolean compressor;

	@Override
	public String type() {
		return "MultiProcessingwithOven";
	}

	@Override
	public Map<String, Object> typeColumns() {
		Map<String, Object> c = new LinkedHashMap<>();
		c.put("conveyor_running", conveyorRunning);
		c.put("act_oven_inward", actOvenInward);
		c.put("sens_oven", sensOven);
		c.put("oven_light", ovenLight);
		c.put("act_gripper_to_oven", actGripperToOven);
		c.put("sens_turntable_pos_vacuum", sensTurntablePosVacuum);
		c.put("act_rot_clockwise", actRotClockwise);
		c.put("sens_turntable_pos_saw", sensTurntablePosSaw);
		c.put("act_saw", actSaw);
		c.put("conveyor_forward", conveyorForward);
		c.put("compressor", compressor);
		return c;
	}

	@Override
	public void restoreTypeColumns(Map<String, Object> c) {
		conveyorRunning = bool(c, "CONVEYOR_RUNNING");
		actOvenInward = bool(c, "ACT_OVEN_INWARD");
		sensOven = bool(c, "SENS_OVEN");
		ovenLight = bool(c, "OVEN_LIGHT");
		actGripperToOven = bool(c, "ACT_GRIPPER_TO_OVEN");
		sensTurntablePosVacuum = bool(c, "SENS_TURNTABLE_POS_VACUUM");
		actRotClockwise = bool(c, "ACT_ROT_CLOCKWISE");
		sensTurntablePosSaw = bool(c, "SENS_TURNTABLE_POS_SAW");
		actSaw = bool(c, "ACT_SAW");
		conveyorForward = bool(c, "CONVEYOR_FORWARD");
		compressor = bool(c, "COMPRESSOR");
	}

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
