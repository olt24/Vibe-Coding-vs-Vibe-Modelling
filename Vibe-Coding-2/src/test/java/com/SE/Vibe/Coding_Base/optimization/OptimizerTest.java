package com.SE.Vibe.Coding_Base.optimization;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Random;
import java.util.Set;
import java.util.TreeSet;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.IntStream;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

/** SRS OPT-3: the candidates (step 1) and the choice for each goal (step 4). */
class OptimizerTest {

	/** Different multipliers, so that a mix-up of machines shows. */
	private static final RunParameters RUN = RunParameters.parse("""
			{"simulationDays":1,"simulationHours":2,"simulationMinutes":3,"speedMultiplier":7,
			 "packageGenerationInterval":3.5,"machinePowerMultipliers":{"SortingLine01":1.1,
			 "VacuumGripper02":1.2,"ConveyorBelt01":1.3,"VacuumGripper01":1.4,"MultiProcessing01":1.5,
			 "HighBay01":1.6}}""");

	/** g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01. */
	private static final int[] VECTOR = { 35, 11, 13, 14, 12, 15, 16 };

	private static final FixedValues NOTHING = new FixedValues(false, Set.of());

	private static List<int[]> candidates(boolean[] kept, long seed) {
		Random random = new Random(seed);
		return IntStream.range(0, 1000).mapToObj(i -> Optimizer.candidate(VECTOR, kept, random)).toList();
	}

	@Test
	void drawsEveryFreeValueInTheOrderOfTheVectorAndRoundsItToATenth() {
		int[] candidate = Optimizer.candidate(VECTOR, new boolean[7], new Random(5));

		Random same = new Random(5);
		assertThat(candidate[0]).isEqualTo((int) Math.round(10 + same.nextDouble() * 40));
		for (int place = 1; place < 7; place++) {
			assertThat(candidate[place]).as("place %d", place)
					.isEqualTo((int) Math.round(5 + same.nextDouble() * 15));
		}
	}

	/** PREDICTION_RANDOM_SAMPLES candidates, however many values each of them draws. */
	@Test
	void draws1000CandidatesForARequestFromTheGivenGenerator() {
		AtomicInteger draws = new AtomicInteger();
		Random counting = new Random(1) {
			@Override
			public double nextDouble() {
				draws.incrementAndGet();
				return super.nextDouble();
			}
		};

		Optimizer.optimize(RUN, NOTHING, List.of(), counting);
		assertThat(draws).hasValue(1000 * 7);

		draws.set(0);
		Optimizer.optimize(RUN, new FixedValues(true, Set.of(Machine.HIGH_BAY_01)), List.of(), counting);
		assertThat(draws).hasValue(1000 * 5);
	}

	@Test
	void takesNoDrawForAKeptValue() {
		boolean[] kept = { true, false, true, false, false, false, false };

		int[] candidate = Optimizer.candidate(VECTOR, kept, new Random(5));

		Random same = new Random(5);
		assertThat(candidate[0]).isEqualTo(35);
		// The first draw goes to the first free value.
		assertThat(candidate[1]).isEqualTo((int) Math.round(5 + same.nextDouble() * 15));
		assertThat(candidate[2]).isEqualTo(13);
		assertThat(candidate[3]).isEqualTo((int) Math.round(5 + same.nextDouble() * 15));
	}

	@Test
	void drawsTheWholeOfEachRangeWithBothEnds() {
		List<int[]> candidates = new ArrayList<>(candidates(new boolean[7], 1));
		candidates.addAll(candidates(new boolean[7], 2));
		candidates.addAll(candidates(new boolean[7], 3));

		for (int place = 0; place < 7; place++) {
			int at = place;
			Set<Integer> drawn = new TreeSet<>(candidates.stream().map(candidate -> candidate[at]).toList());
			assertThat(drawn).as("place %d", place).containsExactlyElementsOf(
					IntStream.rangeClosed(place == 0 ? 10 : 5, place == 0 ? 50 : 20).boxed().toList());
		}
	}

	@ParameterizedTest
	@CsvSource({ "SortingLine01,1", "ConveyorBelt01,2", "VacuumGripper01,3", "VacuumGripper02,4",
			"MultiProcessing01,5", "HighBay01,6" })
	void keepsTheMultiplierOfAFixedMachineAtItsPlaceInTheVector(String name, int place) {
		boolean[] kept = Optimizer.kept(new FixedValues(false, Set.of(Machine.byName(name).orElseThrow())));

		boolean[] expected = new boolean[7];
		expected[place] = true;
		assertThat(kept).containsExactly(expected);

		for (Suggestion suggestion : Optimizer.optimize(RUN,
				new FixedValues(false, Set.of(Machine.byName(name).orElseThrow())), List.of(), new Random(1))) {
			assertThat(suggestion.parameters().machinePowerMultipliers().get(name))
					.isEqualTo(RUN.machinePowerMultipliers().get(name));
		}
	}

	/** AC-9. */
	@Test
	void keepsTheDurationTheSpeedAndTheFixedValuesInEverySuggestion() {
		List<PastRun> past = pastRuns(50, 3);

		List<Suggestion> suggestions = Optimizer.optimize(RUN,
				new FixedValues(true, Set.of(Machine.HIGH_BAY_01)), past, new Random(9));

		assertThat(suggestions).extracting(Suggestion::goal).containsExactly(
				OptimizationGoal.MAX_PACKAGES_PER_HOUR, OptimizationGoal.MIN_ENERGY_PER_HOUR,
				OptimizationGoal.MIN_ENERGY_PER_PACKAGE);
		assertThat(suggestions).allSatisfy(suggestion -> {
			RunParameters parameters = suggestion.parameters();
			assertThat(parameters.simulationDays()).isEqualTo(1);
			assertThat(parameters.simulationHours()).isEqualTo(2);
			assertThat(parameters.simulationMinutes()).isEqualTo(3);
			assertThat(parameters.speedMultiplier()).isEqualTo(7);
			assertThat(parameters.packageGenerationInterval()).isEqualTo(new BigDecimal("3.5"));
			assertThat(parameters.machinePowerMultipliers()).containsEntry("HighBay01", new BigDecimal("1.6"));
			assertThat(parameters.machinePowerMultipliers().keySet())
					.containsExactlyElementsOf(Arrays.stream(Machine.values()).map(Machine::machineName).toList());
			assertThat(parameters.machinePowerMultipliers().values()).allSatisfy(multiplier -> {
				assertThat(multiplier).isBetween(new BigDecimal("0.5"), new BigDecimal("2.0"));
				assertThat(multiplier.scale()).isEqualTo(1);
			});
		});
	}

	/** Without a stored run every candidate is predicted the same, so the first wins every goal. */
	@Test
	void takesTheEarlierOfEquallyGoodCandidates() {
		List<Suggestion> suggestions = Optimizer.optimize(RUN, NOTHING, List.of(), new Random(4));

		int[] first = Optimizer.candidate(VECTOR, new boolean[7], new Random(4));
		assertThat(suggestions).allSatisfy(suggestion -> {
			assertThat(Tenths.of(suggestion.parameters().vector())).containsExactly(first);
			assertThat(suggestion.predictions()).isEqualTo(new Prediction(0, 0, 0));
		});
	}

	/** Checked against all 1,000 candidates, predicted one by one. */
	@Test
	void givesForEachGoalTheFirstOfTheBestCandidatesAndItsPredictions() {
		int tied = 0;
		for (long seed = 1; seed <= 5; seed++) {
			// Few runs, so that many candidates share their neighbours and tie.
			List<PastRun> past = pastRuns(8, seed);
			List<int[]> candidates = candidates(new boolean[7], seed);
			NearestRuns nearest = new NearestRuns(past);
			List<Prediction> predictions = candidates.stream().map(nearest::predict).toList();

			List<Suggestion> suggestions = Optimizer.optimize(RUN, NOTHING, past, new Random(seed));

			double[] best = {
					predictions.stream().mapToDouble(Prediction::packagesPerHour).max().orElseThrow(),
					predictions.stream().mapToDouble(Prediction::energyPerHourWh).min().orElseThrow(),
					predictions.stream().mapToDouble(Prediction::energyPerPackageWh).min().orElseThrow() };
			for (OptimizationGoal goal : OptimizationGoal.values()) {
				double wanted = best[goal.ordinal()];
				int expected = IntStream.range(0, 1000)
						.filter(i -> value(goal, predictions.get(i)) == wanted)
						.findFirst()
						.orElseThrow();
				Suggestion suggestion = suggestions.get(goal.ordinal());
				assertThat(Tenths.of(suggestion.parameters().vector())).as("seed %d, %s", seed, goal)
						.containsExactly(candidates.get(expected));
				assertThat(suggestion.predictions()).isEqualTo(predictions.get(expected));
				if (IntStream.range(0, 1000).filter(i -> value(goal, predictions.get(i)) == wanted).count() > 1) {
					tied++;
				}
			}
		}
		assertThat(tied).as("cases of 15 in which a tie had to be decided").isGreaterThanOrEqualTo(10);
	}

	@Test
	void readsAWellFormedRequest() {
		assertThat(FixedValues.parse("{\"fixG\":true,\"fixedMachines\":[]}"))
				.isEqualTo(new FixedValues(true, Set.of()));
		assertThat(FixedValues.parse("{\"fixedMachines\":[\"HighBay01\",\"SortingLine01\",\"HighBay01\"],"
				+ "\"fixG\":false}"))
				.isEqualTo(new FixedValues(false, Set.of(Machine.SORTING_LINE_01, Machine.HIGH_BAY_01)));
	}

	@ParameterizedTest
	@CsvSource(delimiter = '|', value = {
			"[] | The body must be one JSON object with fixG and fixedMachines",
			"nonsense | The body must be one JSON object with fixG and fixedMachines",
			"{\"fixG\":true,\"fixedMachines\":[]} x | The body must be one JSON object with fixG and fixedMachines",
			"{\"fixG\":true,\"fixG\":false,\"fixedMachines\":[]} | The body must be one JSON object with fixG and fixedMachines",
			"{\"fixedMachines\":[]} | fixG is missing",
			"{\"fixG\":true} | fixedMachines is missing",
			"{\"fixG\":\"true\",\"fixedMachines\":[]} | fixG must be true or false",
			"{\"fixG\":null,\"fixedMachines\":[]} | fixG must be true or false",
			"{\"fixG\":true,\"fixedMachines\":\"HighBay01\"} | fixedMachines must be a list of machine names",
			"{\"fixG\":true,\"fixedMachines\":[1]} | fixedMachines must be a list of machine names",
			"{\"fixG\":true,\"fixedMachines\":[\"highbay01\"]} | Unknown machine in fixedMachines: highbay01",
			"{\"fixG\":true,\"fixedMachines\":[],\"fixS\":true} | Unknown field: fixS" })
	void refusesAnyOtherRequestAndSaysWhy(String body, String message) {
		assertThatThrownBy(() -> FixedValues.parse(body))
				.isInstanceOf(InvalidOptimizationRequestException.class)
				.hasMessage(message);
	}

	private static double value(OptimizationGoal goal, Prediction prediction) {
		return switch (goal) {
			case MAX_PACKAGES_PER_HOUR -> prediction.packagesPerHour();
			case MIN_ENERGY_PER_HOUR -> prediction.energyPerHourWh();
			case MIN_ENERGY_PER_PACKAGE -> prediction.energyPerPackageWh();
		};
	}

	/** Runs with random vectors and results. */
	private static List<PastRun> pastRuns(int count, long seed) {
		Random random = new Random(1000 + seed);
		return IntStream.range(0, count).mapToObj(id -> {
			int[] vector = new int[7];
			vector[0] = 10 + random.nextInt(41);
			for (int place = 1; place < 7; place++) {
				vector[place] = 5 + random.nextInt(16);
			}
			return new PastRun(id + 1, vector, 10 + random.nextInt(40), 200 + random.nextInt(200));
		}).toList();
	}
}
