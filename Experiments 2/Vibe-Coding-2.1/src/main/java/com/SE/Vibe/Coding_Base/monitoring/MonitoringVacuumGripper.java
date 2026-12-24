package com.SE.Vibe.Coding_Base.monitoring;

/** A vacuum gripper. */
public class MonitoringVacuumGripper extends MonitoringMachine {

	private boolean actVerticalUp;
	private boolean actVerticalDown;
	private boolean actRotRight;
	private boolean actRotLeft;
	private boolean actArmOut;
	private boolean actArmIn;
	private boolean compressorOn;
	private boolean valve;
	/** Degrees in [0, 360). */
	private double rotation;
	/** Vertical position in mm. */
	private int height;
	/** Arm position in mm. */
	private int forward;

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
