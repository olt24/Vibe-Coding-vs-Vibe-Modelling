package com.SE.Vibe.Coding_Base.scheduling;

/** Told after every change of the schedules; the push package implements it. */
public interface SchedulesListener {

	void onSchedulesChanged();
}
