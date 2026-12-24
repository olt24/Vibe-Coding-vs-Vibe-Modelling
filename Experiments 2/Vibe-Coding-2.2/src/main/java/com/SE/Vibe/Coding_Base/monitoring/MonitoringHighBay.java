package com.SE.Vibe.Coding_Base.monitoring;

public class MonitoringHighBay extends MonitoringMachine {

	private boolean actDown;
	private boolean actUp;
	private boolean actCantileverForward;
	private boolean actCantileverBackward;

	public boolean isActDown() { return actDown; }
	public void setActDown(boolean v) { this.actDown = v; }
	public boolean isActUp() { return actUp; }
	public void setActUp(boolean v) { this.actUp = v; }
	public boolean isActCantileverForward() { return actCantileverForward; }
	public void setActCantileverForward(boolean v) { this.actCantileverForward = v; }
	public boolean isActCantileverBackward() { return actCantileverBackward; }
	public void setActCantileverBackward(boolean v) { this.actCantileverBackward = v; }
}
