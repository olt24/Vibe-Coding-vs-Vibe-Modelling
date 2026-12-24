package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.List;
import java.util.Map;
import java.util.OptionalDouble;

import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * The packages of a run as the package tracking shows them: the latest ones, and figures over all of them,
 * which are the same as those of {@link RunResults}.
 *
 * @param latest the packages created last, newest first
 * @param packagesPerColour of all packages, listing every colour
 * @param averageLeadTimeSeconds from creation to completion, over all completed packages; empty without one
 * @param realThroughput packages per hour over the whole configured duration (SRS Table 4.3)
 */
public record PackageTracking(List<PackageView> latest, Map<PackageColor, Integer> packagesPerColour,
		OptionalDouble averageLeadTimeSeconds, double realThroughput) {
}
