package com.SE.Vibe.Coding_Base.analysis;

import java.util.List;

/**
 * One page of the stored runs, newest first.
 *
 * @param total the number of stored runs
 * @param page counted from 0
 */
public record RunPage(long total, int page, int size, List<RunSummary> runs) {
}
