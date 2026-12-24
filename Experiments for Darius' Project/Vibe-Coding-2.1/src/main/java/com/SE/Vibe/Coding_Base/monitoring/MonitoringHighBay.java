package com.SE.Vibe.Coding_Base.monitoring;

/** The high bay. */
public class MonitoringHighBay extends MonitoringMachine {

	private boolean actDown;
	private boolean actUp;
	private boolean actCantileverForward;
	private boolean actCantileverBackward;

	public boolean isActDown() {
		return actDown;
	}

	public void setActDown(boolean actDown) {
		this.actDown = actDown;
	}

	public boolean isActUp() {
		return actUp;
	}

	public void setActUp(boolean actUp) {
		this.actUp = actUp;
	}

	public boolean isActCantileverForward() {
		return actCantileverForward;
	}

	public void setActCantileverForward(boolean actCantileverForward) {
		this.actCantileverForward = actCantileverForward;
	}

	public boolean isActCantileverBackward() {
		return actCantileverBackward;
	}

	public void setActCantileverBackward(boolean actCantileverBackward) {
		this.actCantileverBackward = actCantileverBackward;
	}
}
