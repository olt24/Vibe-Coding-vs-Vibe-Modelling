package com.SE.Vibe.Coding_Base.analysis;

import java.util.List;

/**
 * One page of the stored runs.
 *
 * @param total how many runs are stored
 * @param page counted from 0
 * @param runs the runs of this page, newest first
 */
public record RunPage(long total, int page, int size, List<RunSummary> runs) {
}
