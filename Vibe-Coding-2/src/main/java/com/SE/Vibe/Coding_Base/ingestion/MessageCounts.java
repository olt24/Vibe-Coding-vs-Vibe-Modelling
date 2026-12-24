package com.SE.Vibe.Coding_Base.ingestion;

/** Every received message is counted as exactly one of applied or ignored. */
public record MessageCounts(long received, long applied, long ignored) {
}
