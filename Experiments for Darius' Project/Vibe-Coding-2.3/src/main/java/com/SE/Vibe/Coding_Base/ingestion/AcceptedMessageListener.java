package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;

/** Called on the ingest thread for every accepted message (SRS ING-6, MON-5). */
public interface AcceptedMessageListener {

	void onAccepted(MonitoringMachine machine, String signal);
}
