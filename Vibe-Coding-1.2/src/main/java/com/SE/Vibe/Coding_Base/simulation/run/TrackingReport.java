package com.SE.Vibe.Coding_Base.simulation.run;

import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.simulation.engine.PackageTracking;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * The package tracking of the active run (SIM-8), the data of a {@code tracking} message.
 *
 * @param packages the latest {@code MAX_PACKETS} at most, newest first
 * @param packagesPerColour of all packages of the run, listing every colour
 * @param averageLeadTimeSeconds in simulated seconds over all completed packages, or null without one
 * @param realThroughput packages per hour over the whole configured duration
 */
public record TrackingReport(long runId, List<Tracked> packages, Map<PackageColor, Integer> packagesPerColour,
		Double averageLeadTimeSeconds, double realThroughput) {

	private static final String COMPLETED = "completed";

	/**
	 * @param machine the name of the machine holding it, or "completed"
	 * @param progressPercent how far along the package path it is (PLAN.md I-19)
	 */
	public record Tracked(int id, PackageColor colour, String machine, double progressPercent) {

		private static Tracked of(PackageView view) {
			return new Tracked(view.id(), view.colour(),
					view.isCompleted() ? COMPLETED : view.currentMachine().machineName(), view.progressPercent());
		}
	}

	static TrackingReport of(long runId, PackageTracking tracking) {
		return new TrackingReport(runId, tracking.latest().stream().map(Tracked::of).toList(),
				tracking.packagesPerColour(),
				tracking.averageLeadTimeSeconds().isPresent() ? tracking.averageLeadTimeSeconds().getAsDouble() : null,
				tracking.realThroughput());
	}
}
