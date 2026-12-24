package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.MINUTE;
import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.SECOND;
import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.parameters;
import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.picture;
import static org.assertj.core.api.Assertions.assertThat;

import java.util.ArrayList;
import java.util.EnumMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;

import com.SE.Vibe.Coding_Base.twin.Machine;
import org.assertj.core.data.Offset;
import org.junit.jupiter.api.Test;

/** What holds for any parameters, however time is advanced and whatever the colours. */
class SimulationPropertiesTest {

	/** Parameters within SRS Table 3.2, each machine with its own multiplier. */
	private static SimulationParameters randomParameters(Random random, int maximumMinutes) {
		Map<Machine, Integer> multipliers = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			multipliers.put(machine, 5 + random.nextInt(16));
		}
		return new SimulationParameters(1 + random.nextInt(maximumMinutes), 10 + random.nextInt(41), multipliers);
	}

	/** A simulation that notes the overheating events it reports. */
	private static SimulationEngine reporting(SimulationParameters parameters, long seed, List<String> events) {
		return new SimulationEngine(parameters, new Random(seed),
				(machine, micros) -> events.add(machine.machineName() + " at " + micros));
	}

	@Test
	void givesTheSameAtAnyTimeHoweverItWasReached() {
		Random choose = new Random(7);
		int eventsSeen = 0;
		for (int run = 0; run < 40; run++) {
			SimulationParameters parameters = randomParameters(choose, 300);
			List<String> eventsInSteps = new ArrayList<>();
			SimulationEngine inSteps = reporting(parameters, run, eventsInSteps);
			long time = 0;
			// Steps from a microsecond to some minutes, with a stop at a few of them to compare.
			while (!inSteps.ended()) {
				for (int step = 0; step < 200; step++) {
					time += switch (choose.nextInt(4)) {
						case 0 -> 1;
						case 1 -> 10_000L * (1 + choose.nextInt(100));
						case 2 -> SECOND + choose.nextInt((int) (10 * SECOND));
						default -> choose.nextInt((int) (3 * MINUTE));
					};
					inSteps.advanceTo(time);
				}
				List<String> eventsAtOnce = new ArrayList<>();
				SimulationEngine atOnce = reporting(parameters, run, eventsAtOnce);
				atOnce.advanceTo(time);

				assertThat(picture(inSteps)).as("run %d with %s at %d", run, parameters, time)
						.isEqualTo(picture(atOnce));
				assertThat(eventsInSteps).isEqualTo(eventsAtOnce);
			}
			eventsSeen += eventsInSteps.size();
		}
		assertThat(eventsSeen).as("overheating events in these runs").isGreaterThan(20);
	}

	@Test
	void givesTheSameWhenSteppedAsARunIsPaced() {
		SimulationParameters parameters = parameters(30, 1.5, 1.3);
		SimulationEngine paced = new SimulationEngine(parameters, new Random(3));

		// Every 100 ms of real time at 500 times the speed.
		for (long time = 50 * SECOND; !paced.ended(); time += 50 * SECOND) {
			paced.advanceTo(time);
		}

		assertThat(picture(paced)).isEqualTo(picture(Simulations.finished(parameters, 3)));
	}

	@Test
	void changesOnlyTheColoursWithAnotherRandomGenerator() {
		Random choose = new Random(11);
		boolean coloursDiffered = false;
		int eventsSeen = 0;
		for (int run = 0; run < 25; run++) {
			SimulationParameters parameters = randomParameters(choose, 400);
			List<String> eventsOfOne = new ArrayList<>();
			List<String> eventsOfOther = new ArrayList<>();
			SimulationEngine one = reporting(parameters, 1, eventsOfOne);
			SimulationEngine other = reporting(parameters, 2_000 + run, eventsOfOther);
			for (long time = 0; !one.ended(); time += 37 * SECOND) {
				one.advanceTo(time);
				other.advanceTo(time);

				assertThat(withoutColours(picture(one))).isEqualTo(withoutColours(picture(other)));
				coloursDiffered |= !picture(one).equals(picture(other));
			}
			assertThat(eventsOfOne).isEqualTo(eventsOfOther);
			eventsSeen += eventsOfOne.size();
		}
		assertThat(eventsSeen).as("overheating events in these runs").isPositive();
		assertThat(coloursDiffered).as("the generators drew different colours").isTrue();
	}

	/** Removes the colours, also from the names of the sorting line's states and the counts per colour. */
	private static String withoutColours(String picture) {
		return picture.replaceAll("packagesPerColour=\\{[^}]*\\}", "")
				.replaceAll("RED|BLUE|WHITE|Red|Blue|White", "?");
	}

	@Test
	void keepsTheLineConsistentForManyParameterSets() {
		Random choose = new Random(5);
		int overheated = 0;
		for (int run = 0; run < 200; run++) {
			SimulationParameters parameters = randomParameters(choose, 600);
			List<String> events = new ArrayList<>();
			SimulationEngine engine = reporting(parameters, run, events);
			while (!engine.ended()) {
				engine.advanceTo(engine.nowMicros() + 1 + choose.nextInt((int) (20 * MINUTE)));
				assertConsistent(engine);
				assertThat(engine.machines().stream().mapToInt(MachineStatus::overheatingCounter).sum())
						.isEqualTo(events.size());
			}
			overheated += events.isEmpty() ? 0 : 1;
		}
		assertThat(overheated).as("runs in which a machine overheated").isGreaterThan(30);
	}

	@Test
	void keepsTheLineConsistentAtTheExtremes() {
		for (SimulationParameters parameters : List.of(parameters(300, 1.0, 0.5), parameters(300, 1.0, 2.0),
				parameters(300, 5.0, 0.5), parameters(300, 0.1, 2.0), parameters(1, 5.0, 1.0))) {
			SimulationEngine engine = new SimulationEngine(parameters, new Random(1));
			for (long time = 0; !engine.ended(); time += 7 * SECOND) {
				engine.advanceTo(time);
				assertConsistent(engine);
			}
		}
	}

	private static void assertConsistent(SimulationEngine engine) {
		SimulationParameters parameters = engine.parameters();
		List<PackageView> packages = engine.packages();
		RunResults results = engine.results();
		String when = parameters + " at " + engine.nowMicros();

		for (MachineStatus machine : engine.machines()) {
			assertThat(machine.heatLevel()).as(when).isBetween(0, ModelConstants.HEAT_THRESHOLD);
			// Overheating starts on a receipt, and the package stays until the restart is over.
			if (machine.thermalPhase() != ThermalPhase.NONE) {
				assertThat(machine.held()).as(when).isPresent();
				assertThat(machine.overheatingCounter()).as(when).isPositive();
			}
		}
		// A new package brings no heat, and no transfer leads to the sorting line.
		assertThat(engine.status(Machine.SORTING_LINE_01).heatLevel()).as(when).isZero();
		assertThat(engine.status(Machine.SORTING_LINE_01).overheatingCounter()).as(when).isZero();

		// Each package in the line is held by the machine at its place, and no machine holds two.
		Set<Integer> held = new HashSet<>();
		for (MachineStatus machine : engine.machines()) {
			machine.held().ifPresent(parcel -> {
				assertThat(parcel.machine()).as(when).contains(machine.machine());
				assertThat(held.add(parcel.id())).as(when).isTrue();
			});
		}
		List<Integer> inLine = packages.stream().filter(p -> !p.completed()).map(PackageView::id).toList();
		assertThat(held).as(when).containsExactlyInAnyOrderElementsOf(inLine);
		assertThat(inLine.size()).as(when).isLessThanOrEqualTo(6);

		for (int i = 0; i < packages.size(); i++) {
			assertThat(packages.get(i).id()).as(when).isEqualTo(i);
			if (i > 0) {
				assertThat(packages.get(i).createdMicros() - packages.get(i - 1).createdMicros()).as(when)
						.isGreaterThanOrEqualTo(parameters.generationIntervalMicros());
			}
			assertThat(packages.get(i).createdMicros()).as(when).isLessThan(parameters.durationMicros());
		}
		if (parameters.generationIntervalTenths() >= 10) {
			assertThat((long) packages.size()).as(when).isLessThanOrEqualTo(results.expectedPackages());
		}
		assertThat(results.completedPackages() + inLine.size()).as(when).isEqualTo(results.generatedPackages());
		assertThat(results.packagesPerHour().stream().mapToInt(Integer::intValue).sum()).as(when)
				.isEqualTo(results.generatedPackages());
		assertThat(results.packagesPerColour().values().stream().mapToInt(Integer::intValue).sum()).as(when)
				.isEqualTo(results.generatedPackages());

		// A machine has received every package that has reached one of its places.
		int[] receipts = new int[Machine.values().length];
		for (PackageView parcel : packages) {
			for (int position = 0; position <= parcel.position(); position++) {
				receipts[PackageView.PATH.get(position).ordinal()]++;
			}
		}
		assertThat(results.machines().stream().mapToInt(RunResults.MachineResult::processedSteps).toArray()).as(when)
				.containsExactly(receipts);

		// The line never stands still: with one package in it, the longest pass takes under 12 minutes.
		packages.stream().filter(p -> !p.completed()).forEach(parcel -> assertThat(
				engine.nowMicros() - parcel.createdMicros()).as(when + " " + parcel).isLessThan(30 * MINUTE));

		double seconds = engine.nowMicros() / 1e6;
		results.machines().forEach(machine -> assertThat(machine.energyWh()).as(when)
				// Between nothing, as while overheated, and an activity throughout.
				.isBetween(0.0, 120 * seconds / 3600 + 1e-9));
		assertThat(results.energyPerHourWh().stream().mapToDouble(Double::doubleValue).sum()).as(when)
				.isCloseTo(results.totalEnergyWh(), Offset.offset(1e-6));
		assertThat(results.energyPerMinuteWh().size()).as(when)
				.isEqualTo((int) Math.min(300, (engine.nowMicros() + MINUTE - 1) / MINUTE));
	}

	@Test
	void runsTheLongestDurationToItsEnd() {
		long started = System.nanoTime();

		RunResults results = Simulations.finished(parameters(525_600, 1.0, 1.0), 1).results();

		int events = results.machines().stream().mapToInt(RunResults.MachineResult::overheatingCounter).sum();
		System.out.println("365 days: " + results.generatedPackages() + " packages, " + results.completedPackages()
				+ " completed, " + events + " overheating events, " + (System.nanoTime() - started) / 1_000_000
				+ " ms");
		assertThat(events).isPositive();
		assertThat(results.expectedPackages()).isEqualTo(525_600);
		assertThat(results.generatedPackages() - results.completedPackages()).isBetween(0, 6);
		// A package at least every 5 minutes right to the end: the line never stalled.
		assertThat(results.generatedPackages()).isGreaterThan(525_600 / 5);
		assertThat(results.packagesPerHour()).hasSize(8_760).allMatch(count -> count > 10);
		assertThat(results.energyPerHourWh()).hasSize(8_760);
		assertThat(results.energyPerMinuteWh()).hasSize(300);
	}

	@Test
	void changesNothingOnceTheDurationIsReached() {
		SimulationEngine engine = Simulations.finished(parameters(20, 1.0, 1.0), 4);
		String before = picture(engine);
		List<String> after = new ArrayList<>();

		for (long time : new long[] { 0, 20 * MINUTE, 21 * MINUTE, Long.MAX_VALUE }) {
			engine.advanceTo(time);
			after.add(picture(engine));
			engine.endAt(time);
			after.add(picture(engine));
		}

		assertThat(after).containsOnly(before);
	}
}
