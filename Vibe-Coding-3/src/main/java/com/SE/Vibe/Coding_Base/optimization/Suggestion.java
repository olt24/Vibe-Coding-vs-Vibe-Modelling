package com.SE.Vibe.Coding_Base.optimization;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;

/** The best candidate for a goal: a full parameter set and what is predicted for it. */
record Suggestion(Goal goal, RunParameters parameters, Predictions predictions) {
}
