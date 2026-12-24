/**
 * The simulation model of Chapter 4: a self-contained library without threads, database or REST. The durations of the
 * processes are modelling choices (AS-2). All randomness derives from the run's seed (SIM-11). Waiting goes through a
 * {@link com.SE.Vibe.Coding_Base.simulation.Pacer}, so tests run instantly and the run service of a later step paces
 * the same model in real time.
 */
package com.SE.Vibe.Coding_Base.simulation;
