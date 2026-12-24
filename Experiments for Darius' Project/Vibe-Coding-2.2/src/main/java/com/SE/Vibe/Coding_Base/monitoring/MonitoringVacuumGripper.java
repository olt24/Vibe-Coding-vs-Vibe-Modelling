package com.SE.Vibe.Coding_Base.monitoring;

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
	/** Millimetres. */
	private int height;
	/** Millimetres (the arm; a number, unlike the conveyor belt's boolean). */
	private int forward;

	public boolean isActVerticalUp() { return actVerticalUp; }
	public void setActVerticalUp(boolean v) { this.actVerticalUp = v; }
	public boolean isActVerticalDown() { return actVerticalDown; }
	public void setActVerticalDown(boolean v) { this.actVerticalDown = v; }
	public boolean isActRotRight() { return actRotRight; }
	public void setActRotRight(boolean v) { this.actRotRight = v; }
	public boolean isActRotLeft() { return actRotLeft; }
	public void setActRotLeft(boolean v) { this.actRotLeft = v; }
	public boolean isActArmOut() { return actArmOut; }
	public void setActArmOut(boolean v) { this.actArmOut = v; }
	public boolean isActArmIn() { return actArmIn; }
	public void setActArmIn(boolean v) { this.actArmIn = v; }
	public boolean isCompressorOn() { return compressorOn; }
	public void setCompressorOn(boolean v) { this.compressorOn = v; }
	public boolean isValve() { return valve; }
	public void setValve(boolean v) { this.valve = v; }
	public double getRotation() { return rotation; }
	public void setRotation(double rotation) { this.rotation = rotation; }
	public int getHeight() { return height; }
	public void setHeight(int height) { this.height = height; }
	public int getForward() { return forward; }
	public void setForward(int forward) { this.forward = forward; }
}
