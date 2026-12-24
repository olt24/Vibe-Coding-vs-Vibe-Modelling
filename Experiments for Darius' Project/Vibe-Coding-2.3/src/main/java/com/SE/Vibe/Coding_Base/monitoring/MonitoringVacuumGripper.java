package com.SE.Vibe.Coding_Base.monitoring;

import java.util.LinkedHashMap;
import java.util.Map;

/** VacuumGripper attributes of SRS Table 3.1. */
public class MonitoringVacuumGripper extends MonitoringMachine {

	private volatile boolean actVerticalUp;
	private volatile boolean actVerticalDown;
	private volatile boolean actRotRight;
	private volatile boolean actRotLeft;
	private volatile boolean actArmOut;
	private volatile boolean actArmIn;
	private volatile boolean compressorOn;
	private volatile boolean valve;
	private volatile double rotation;
	private volatile int height;
	private volatile int forward;

	@Override
	public String type() {
		return "VacuumGripper";
	}

	@Override
	public Map<String, Object> typeColumns() {
		Map<String, Object> c = new LinkedHashMap<>();
		c.put("act_vertical_up", actVerticalUp);
		c.put("act_vertical_down", actVerticalDown);
		c.put("act_rot_right", actRotRight);
		c.put("act_rot_left", actRotLeft);
		c.put("act_arm_out", actArmOut);
		c.put("act_arm_in", actArmIn);
		c.put("compressor_on", compressorOn);
		c.put("valve", valve);
		c.put("rotation", rotation);
		c.put("height", height);
		c.put("forward_mm", forward);
		return c;
	}

	@Override
	public void restoreTypeColumns(Map<String, Object> c) {
		actVerticalUp = bool(c, "ACT_VERTICAL_UP");
		actVerticalDown = bool(c, "ACT_VERTICAL_DOWN");
		actRotRight = bool(c, "ACT_ROT_RIGHT");
		actRotLeft = bool(c, "ACT_ROT_LEFT");
		actArmOut = bool(c, "ACT_ARM_OUT");
		actArmIn = bool(c, "ACT_ARM_IN");
		compressorOn = bool(c, "COMPRESSOR_ON");
		valve = bool(c, "VALVE");
		rotation = decimal(c, "ROTATION");
		height = integer(c, "HEIGHT");
		forward = integer(c, "FORWARD_MM");
	}

	public boolean isActVerticalUp() {
		return actVerticalUp;
	}

	public void setActVerticalUp(boolean actVerticalUp) {
		this.actVerticalUp = actVerticalUp;
	}

	public boolean isActVerticalDown() {
		return actVerticalDown;
	}

	public void setActVerticalDown(boolean actVerticalDown) {
		this.actVerticalDown = actVerticalDown;
	}

	public boolean isActRotRight() {
		return actRotRight;
	}

	public void setActRotRight(boolean actRotRight) {
		this.actRotRight = actRotRight;
	}

	public boolean isActRotLeft() {
		return actRotLeft;
	}

	public void setActRotLeft(boolean actRotLeft) {
		this.actRotLeft = actRotLeft;
	}

	public boolean isActArmOut() {
		return actArmOut;
	}

	public void setActArmOut(boolean actArmOut) {
		this.actArmOut = actArmOut;
	}

	public boolean isActArmIn() {
		return actArmIn;
	}

	public void setActArmIn(boolean actArmIn) {
		this.actArmIn = actArmIn;
	}

	public boolean isCompressorOn() {
		return compressorOn;
	}

	public void setCompressorOn(boolean compressorOn) {
		this.compressorOn = compressorOn;
	}

	public boolean isValve() {
		return valve;
	}

	public void setValve(boolean valve) {
		this.valve = valve;
	}

	public double getRotation() {
		return rotation;
	}

	public void setRotation(double rotation) {
		this.rotation = rotation;
	}

	public int getHeight() {
		return height;
	}

	public void setHeight(int height) {
		this.height = height;
	}

	public int getForward() {
		return forward;
	}

	public void setForward(int forward) {
		this.forward = forward;
	}
}
