package com.SE.Vibe.Coding_Base.monitoring;

/** Called on the ingest thread after a message changed a machine's state. */
public interface StateChangeListener {

	void onStateChanged(MonitoringMachine machine);
}
