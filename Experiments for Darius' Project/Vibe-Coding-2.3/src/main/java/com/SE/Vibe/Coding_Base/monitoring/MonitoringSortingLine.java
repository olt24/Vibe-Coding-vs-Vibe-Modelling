package com.SE.Vibe.Coding_Base.monitoring;

import java.util.LinkedHashMap;
import java.util.Map;

/** SortingLine attributes of SRS Table 3.1. */
public class MonitoringSortingLine extends MonitoringMachine {

	private volatile boolean conveyorRunning;
	private volatile boolean compressorRunning;
	private volatile boolean actRedEjector;

	@Override
	public String type() {
		return "SortingLine";
	}

	@Override
	public Map<String, Object> typeColumns() {
		Map<String, Object> c = new LinkedHashMap<>();
		c.put("conveyor_running", conveyorRunning);
		c.put("compressor_running", compressorRunning);
		c.put("act_red_ejector", actRedEjector);
		return c;
	}

	@Override
	public void restoreTypeColumns(Map<String, Object> c) {
		conveyorRunning = bool(c, "CONVEYOR_RUNNING");
		compressorRunning = bool(c, "COMPRESSOR_RUNNING");
		actRedEjector = bool(c, "ACT_RED_EJECTOR");
	}

	public boolean isConveyorRunning() {
		return conveyorRunning;
	}

	public void setConveyorRunning(boolean conveyorRunning) {
		this.conveyorRunning = conveyorRunning;
	}

	public boolean isCompressorRunning() {
		return compressorRunning;
	}

	public void setCompressorRunning(boolean compressorRunning) {
		this.compressorRunning = compressorRunning;
	}

	public boolean isActRedEjector() {
		return actRedEjector;
	}

	public void setActRedEjector(boolean actRedEjector) {
		this.actRedEjector = actRedEjector;
	}
}
