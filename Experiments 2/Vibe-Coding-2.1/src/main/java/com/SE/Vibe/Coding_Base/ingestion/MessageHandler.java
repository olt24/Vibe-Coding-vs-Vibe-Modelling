package com.SE.Vibe.Coding_Base.ingestion;

/** Handles one MQTT message. */
@FunctionalInterface
public interface MessageHandler {

	void handle(String topic, byte[] payload);
}
