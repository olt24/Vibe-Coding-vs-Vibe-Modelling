package com.SE.Vibe.Coding_Base.simulation.run;

import java.util.ArrayList;
import java.util.Collections;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.OptionalDouble;

import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * The packages of the active run at one moment (SIM-8): the latest of them one by
 * one, and statistics over all of them (SRS Table 4.3). Without an active run,
 * {@code runId} is null and there is nothing.
 *
 * @param averageLeadTimeSeconds over the completed packages, or null while there are none
 * @param realThroughputPerHour  packages per hour of the configured duration
 * @param packages               the latest, at most {@link #MAX_PACKETS}, newest first
 */
public record RunTracking(Long runId, int generatedPackages, Map<PackageColor, Integer> packagesPerColour,
		Double averageLeadTimeSeconds, Double realThroughputPerHour, List<TrackedPackage> packages) {

	/** The most recent packages shown (SRS chapter 2). */
	public static final int MAX_PACKETS = 100;

	/** Stands for the machine of a package that has left the line (PLAN.md I-19). */
	private static final String COMPLETED = "completed";

	static final RunTracking NONE = new RunTracking(null, 0, noPackages(), null, null, List.of());

	/**
	 * @param machine         the machine that holds it, or "completed"
	 * @param progressPercent how far along the package path it is (PLAN.md I-19)
	 */
	public record TrackedPackage(int id, PackageColor colour, String machine, double progressPercent) {

		static TrackedPackage of(PackageView view) {
			double progress = view.completed() ? 100 : view.position() * 100.0 / PackageView.PATH.size();
			return new TrackedPackage(view.id(), view.colour(),
					view.machine().map(Machine::machineName).orElse(COMPLETED), progress);
		}
	}

	/** To be called by the thread that owns the engine. */
	static RunTracking of(long runId, SimulationEngine engine) {
		List<TrackedPackage> newestFirst = new ArrayList<>();
		List<PackageView> latest = engine.latestPackages(MAX_PACKETS);
		for (int i = latest.size() - 1; i >= 0; i--) {
			newestFirst.add(TrackedPackage.of(latest.get(i)));
		}
		OptionalDouble leadTime = engine.averageLeadTimeSeconds();
		return new RunTracking(runId, engine.generatedPackages(), engine.packagesPerColour(),
				leadTime.isPresent() ? leadTime.getAsDouble() : null, engine.realThroughputPerHour(),
				Collections.unmodifiableList(newestFirst));
	}

	private static Map<PackageColor, Integer> noPackages() {
		Map<PackageColor, Integer> none = new EnumMap<>(PackageColor.class);
		for (PackageColor colour : PackageColor.values()) {
			none.put(colour, 0);
		}
		return Collections.unmodifiableMap(none);
	}
}
