package com.SE.Vibe.Coding_Base.monitoring;

/** Called on the ingest thread after a message changed any attribute of a machine. */
public interface MachineChangeListener {

	void onMachineChanged(MonitoringMachine machine, boolean stateChanged);
}
