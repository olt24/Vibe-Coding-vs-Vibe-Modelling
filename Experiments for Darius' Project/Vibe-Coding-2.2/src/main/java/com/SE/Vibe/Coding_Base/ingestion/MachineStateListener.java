package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;

/** Called on the ingest thread after a message changed a machine's state. */
public interface MachineStateListener {

	void onStateChanged(MonitoringMachine machine);
}
