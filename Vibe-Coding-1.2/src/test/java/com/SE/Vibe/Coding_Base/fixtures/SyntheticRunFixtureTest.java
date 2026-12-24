package com.SE.Vibe.Coding_Base.fixtures;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.sql.SQLException;
import java.util.HashSet;
import java.util.List;
import java.util.Random;
import java.util.Set;

import com.SE.Vibe.Coding_Base.analysis.AnalysedResults;
import com.SE.Vibe.Coding_Base.analysis.MachineAnalysis;
import com.SE.Vibe.Coding_Base.analysis.RunDetails;
import com.SE.Vibe.Coding_Base.analysis.RunReader;
import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.run.FakeRunClock;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunService;
import com.SE.Vibe.Coding_Base.simulation.run.RunState;
import com.SE.Vibe.Coding_Base.simulation.run.RunStore;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;

/** The bulk fixture writes runs that FT-DT reads like its own. */
class SyntheticRunFixtureTest {

	private static Database database() {
		return new Database(new DatabaseProperties("jdbc:h2:mem:fixture-" + System.nanoTime() + ";DB_CLOSE_DELAY=-1",
				"sa", ""));
	}

	@Test
	void everyRunReadsBackAsACompleteEndedRunWithValidParameters() throws Exception {
		try (Database database = database();
				RunService service = new RunService(new RunStore(database), new FakeRunClock(), new Random(1))) {
			List<Long> ids = SyntheticRunFixture.insert(database, 2_300, 5);
			RunReader reader = new RunReader(database, service);

			assertEquals(2_300, new HashSet<>(ids).size());
			assertEquals(2_300, reader.page(0, 50).total());
			Set<String> vectors = new HashSet<>();
			for (long id : ids.stream().filter(id -> id % 23 == 0 || id == ids.get(0)).toList()) {
				RunDetails run = reader.find(id).orElseThrow();
				assertEquals("Run " + id, run.name());
				// The reader's service started before nothing was stored: an ended run is ended all the same.
				assertEquals(RunState.ENDED, run.state());
				AnalysedResults results = run.results();
				assertEquals(results.generatedPackages(),
						results.packagesPerColour().values().stream().mapToInt(Integer::intValue).sum());
				assertEquals(results.generatedPackages() - 1, results.completedPackages());
				assertEquals(results.totalEnergy(),
						results.machines().stream().mapToDouble(MachineAnalysis::energy).sum(), 1e-9);
				assertEquals(run.parameters().durationMinutes(), results.minuteEnergy().size());
				assertTrue(results.generatedPackages() <= results.expectedPackages(), run.toString());
				// The parameters are ones a run could have been started with.
				String json = new ObjectMapper().writeValueAsString(run.parameters());
				assertEquals(run.parameters(), RunParameters.parse(json));
				vectors.add(run.parameters().parameterVector().toString());
			}
			assertTrue(vectors.size() > 90, "the parameters vary: " + vectors.size());
		}
	}

	@Test
	void writesTheSameVectorColumnsAsTheStoreDoesForTheSameParameters() throws SQLException {
		try (Database database = database();
				RunService service = new RunService(new RunStore(database), new FakeRunClock(), new Random(1))) {
			long made = SyntheticRunFixture.insert(database, 1, 9).get(0);
			RunParameters parameters = new RunReader(database, service).find(made).orElseThrow().parameters();
			long stored = new RunStore(database).create(parameters, java.time.Instant.EPOCH);

			assertEquals(com.SE.Vibe.Coding_Base.simulation.run.StoredRuns.select(database, VECTOR, made),
					com.SE.Vibe.Coding_Base.simulation.run.StoredRuns.select(database, VECTOR, stored));
		}
	}

	private static final String VECTOR = "SELECT vector_g, vector_sorting_line_01, vector_conveyor_belt_01,"
			+ " vector_vacuum_gripper_01, vector_vacuum_gripper_02, vector_multi_processing_01,"
			+ " vector_high_bay_01 FROM simulation_run WHERE id = ?";

	@Test
	void theSameSeedGivesTheSameRuns() throws SQLException {
		try (Database one = database(); Database other = database()) {
			SyntheticRunFixture.insert(one, 30, 4);
			SyntheticRunFixture.insert(other, 30, 4);
			String sql = "SELECT vector_g, vector_high_bay_01, generated_packages, total_energy FROM simulation_run"
					+ " ORDER BY id";

			assertEquals(com.SE.Vibe.Coding_Base.simulation.run.StoredRuns.select(one, sql),
					com.SE.Vibe.Coding_Base.simulation.run.StoredRuns.select(other, sql));
		}
	}
}
