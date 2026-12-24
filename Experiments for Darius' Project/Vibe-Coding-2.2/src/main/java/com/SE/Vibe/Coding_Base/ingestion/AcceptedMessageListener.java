package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;

/** Called on the ingest thread once per accepted message (I-2); used for counting in later steps. */
public interface AcceptedMessageListener {

	void onAccepted(MonitoringMachine machine, String signal);
}
