package com.SE.Vibe.Coding_Base.optimization;

import java.util.Map;

/**
 * The answer to a request: for each goal its suggestion, all computed together, so that a user can
 * switch between goals without another computation (SRS OPT-4).
 */
public record Suggestions(long runId, Map<Goal, Suggestion> suggestions) {
}
