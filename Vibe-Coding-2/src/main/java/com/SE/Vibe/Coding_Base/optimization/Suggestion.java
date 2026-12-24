package com.SE.Vibe.Coding_Base.optimization;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;

/**
 * The suggestion for one goal.
 *
 * @param parameters complete, so that a run can be started with them as they are
 */
public record Suggestion(OptimizationGoal goal, RunParameters parameters, Prediction predictions) {
}
