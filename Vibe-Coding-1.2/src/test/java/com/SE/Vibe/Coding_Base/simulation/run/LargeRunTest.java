package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.StoredRuns.count;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.util.Locale;
import java.util.Map;
import java.util.Random;

import com.SE.Vibe.Coding_Base.analysis.AnalysedResults;
import com.SE.Vibe.Coding_Base.analysis.RunReader;
import com.SE.Vibe.Coding_Base.persistence.Database;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.junit.jupiter.api.io.TempDir;
import org.slf4j.LoggerFactory;

/**
 * The largest run there can be: 365 days with a package every simulated minute, and machines fast enough
 * to take them all, stored in a database file. The test runs with Gradle's default heap for tests, which
 * is smaller than what the deployed backend has.
 */
@Timeout(300)
class LargeRunTest {

	/** The grace period that stopping the deployed system allows. */
	private static final Duration GRACE = Duration.ofMinutes(2);

	@TempDir
	Path directory;

	@Test
	void aYearOfPackagesIsStoredCompletelyWellWithinTheGracePeriod() throws Exception {
		RunParameters year = RunParameters.parse(StoredRuns.json(525_600, 1, "1.0")
				.replaceAll("(\"(SortingLine01|VacuumGripper0[12]|ConveyorBelt01|MultiProcessing01|HighBay01)\":)1\\.0",
						"$12.0"));
		String url = "jdbc:h2:file:" + directory.resolve("year") + ";DB_CLOSE_ON_EXIT=FALSE";
		FakeRunClock clock = new FakeRunClock();
		long id;
		double stopSeconds;
		try (Database database = StoredRuns.open(url);
				RunService service = new RunService(new RunStore(database), clock, new Random(1), Duration.ofDays(1),
						LoggerFactory.getLogger(RunService.class))) {
			id = service.start(year);
			clock.advance(Duration.ofMinutes(525_600));
			long begin = System.nanoTime();
			// Computes the whole year and stores it.
			service.tickNow();
			stopSeconds = (System.nanoTime() - begin) / 1e9;
			assertEquals(RunStatus.idle(), service.status());
		}

		long begin = System.nanoTime();
		try (Database reopened = StoredRuns.open(url)) {
			Map<String, Object> run = StoredRuns.run(reopened, id);
			int generated = (Integer) run.get("generated_packages");
			long stored = count(reopened, "SELECT COUNT(*) FROM run_package WHERE run_id = ?", id);
			System.out.printf(Locale.ROOT, "LARGE_RUN %d packages computed and stored in %.1f s, database %d MB,"
					+ " reopened and counted in %.1f s, heap limit %d MB%n", stored, stopSeconds,
					Files.size(directory.resolve("year.mv.db")) / 1_000_000, (System.nanoTime() - begin) / 1e9,
					Runtime.getRuntime().maxMemory() / (1024 * 1024));
			assertEquals(525_600, generated);
			assertEquals(generated, stored);
			assertEquals(8_760, ((String) run.get("hourly_energy")).split(",").length);
			assertEquals(300, ((String) run.get("minute_energy")).split(",").length);
			assertEquals(6, count(reopened, "SELECT COUNT(*) FROM machine_result WHERE run_id = ?", id));

			// As the run view asks for it, the figures worked out from all the packages.
			try (RunService later = new RunService(new RunStore(reopened), clock, new Random(1))) {
				RunReader reader = new RunReader(reopened, later);
				long readFrom = System.nanoTime();
				AnalysedResults results = reader.find(id).orElseThrow().results();
				double readSeconds = (System.nanoTime() - readFrom) / 1e9;
				System.out.printf(Locale.ROOT, "LARGE_RUN read with its results in %.2f s%n", readSeconds);
				assertEquals(525_600, results.packagesPerColour().values().stream().mapToInt(Integer::intValue).sum());
				assertEquals(count(reopened,
						"SELECT COUNT(*) FROM run_package WHERE run_id = ? AND completed_at_micros IS NOT NULL", id),
						results.completedPackages());
				assertTrue(results.completedPackages() > 500_000);
				assertEquals(8_760, results.hourlyEnergy().size());
				assertEquals(8_760, results.packagesPerHour().size());
				// Far above what it takes, to fail only on something much worse.
				assertTrue(readSeconds < 20, "took " + readSeconds + " s");
			}
		}
		assertTrue(stopSeconds < GRACE.toSeconds() / 2.0, "took " + stopSeconds + " s");
	}
}
