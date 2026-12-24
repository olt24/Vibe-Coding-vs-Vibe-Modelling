package com.SE.Vibe.Coding_Base.monitoring;

import java.util.LinkedHashMap;
import java.util.Map;

/** HighBay attributes of SRS Table 3.1. */
public class MonitoringHighBay extends MonitoringMachine {

	private volatile boolean actDown;
	private volatile boolean actUp;
	private volatile boolean actCantileverForward;
	private volatile boolean actCantileverBackward;

	@Override
	public String type() {
		return "HighBay";
	}

	@Override
	public Map<String, Object> typeColumns() {
		Map<String, Object> c = new LinkedHashMap<>();
		c.put("act_down", actDown);
		c.put("act_up", actUp);
		c.put("act_cantilever_forward", actCantileverForward);
		c.put("act_cantilever_backward", actCantileverBackward);
		return c;
	}

	@Override
	public void restoreTypeColumns(Map<String, Object> c) {
		actDown = bool(c, "ACT_DOWN");
		actUp = bool(c, "ACT_UP");
		actCantileverForward = bool(c, "ACT_CANTILEVER_FORWARD");
		actCantileverBackward = bool(c, "ACT_CANTILEVER_BACKWARD");
	}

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
