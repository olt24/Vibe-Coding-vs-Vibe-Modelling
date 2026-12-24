package com.SE.Vibe.Coding_Base.monitoring;

import java.util.LinkedHashMap;
import java.util.Map;

/** ConveyorBelt attributes of SRS Table 3.1. */
public class MonitoringConveyorBelt extends MonitoringMachine {

	private volatile boolean forward;
	private volatile boolean conveyorRunning;
	// latest conveyorActForward / conveyorActBackward values (SRS Table 3.1, I-5); not part of the API
	private volatile boolean latestForward;
	private volatile boolean latestBackward;

	@Override
	public String type() {
		return "ConveyorBelt";
	}

	@Override
	public Map<String, Object> typeColumns() {
		Map<String, Object> c = new LinkedHashMap<>();
		c.put("forward_flag", forward);
		c.put("conveyor_running", conveyorRunning);
		return c;
	}

	@Override
	public void restoreTypeColumns(Map<String, Object> c) {
		forward = bool(c, "FORWARD_FLAG");
		conveyorRunning = bool(c, "CONVEYOR_RUNNING");
	}

	/** conveyorActForward arrived: forward = value, running = forward OR backward. */
	public void updateForwardSignal(boolean value) {
		latestForward = value;
		forward = value;
		conveyorRunning = latestForward || latestBackward;
	}

	/** conveyorActBackward arrived: running = forward OR backward. */
	public void updateBackwardSignal(boolean value) {
		latestBackward = value;
		conveyorRunning = latestForward || latestBackward;
	}

	public boolean isForward() {
		return forward;
	}

	public void setForward(boolean forward) {
		this.forward = forward;
	}

	public boolean isConveyorRunning() {
		return conveyorRunning;
	}

	public void setConveyorRunning(boolean conveyorRunning) {
		this.conveyorRunning = conveyorRunning;
	}
}
