package com.SE.Vibe.Coding_Base.ingestion;

/** Messages seen since the start; every received message is either applied or ignored. */
public record MessageCounts(long received, long applied, long ignored) {
}
