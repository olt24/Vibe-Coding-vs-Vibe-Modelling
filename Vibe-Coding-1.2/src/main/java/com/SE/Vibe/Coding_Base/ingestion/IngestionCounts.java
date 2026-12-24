package com.SE.Vibe.Coding_Base.ingestion;

/**
 * Messages handled since the start. Each received message ends up either applied or ignored.
 *
 * @param applied messages that passed all filters, whether or not they changed a value
 */
public record IngestionCounts(long received, long applied, long ignored) {
}
