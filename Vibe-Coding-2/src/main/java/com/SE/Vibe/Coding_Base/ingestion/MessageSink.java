package com.SE.Vibe.Coding_Base.ingestion;

import java.time.Instant;

/** Takes the messages that arrive from the broker, one at a time and in order. */
@FunctionalInterface
interface MessageSink {

	void accept(String topic, byte[] payload, Instant arrivalTime);
}
