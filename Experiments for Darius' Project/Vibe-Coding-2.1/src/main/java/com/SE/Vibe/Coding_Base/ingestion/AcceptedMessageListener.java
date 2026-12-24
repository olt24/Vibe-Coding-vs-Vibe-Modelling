package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;

/** Told about every accepted message, on the ingest thread, after the machine was updated and stored. */
public interface AcceptedMessageListener {

	void accepted(MonitoringMachine machine);
}
