package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;

/** Called after a machine changed and was persisted (by a message or by applied maintenance dates). */
public interface MachineChangeListener {

	void onMachineChanged(MonitoringMachine machine, boolean stateChanged);
}
