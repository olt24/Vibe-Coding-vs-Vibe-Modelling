package com.SE.Vibe.Coding_Base.persistence;

import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.fileUrl;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.open;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.rows;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.update;
import static org.assertj.core.api.Assertions.assertThat;

import java.nio.file.Path;
import java.sql.SQLException;
import java.util.List;

import com.SE.Vibe.Coding_Base.VibeCodingBaseApplication;
import com.SE.Vibe.Coding_Base.simulation.run.Runs;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

/** A run under way when the whole application stops, on a file database (PLAN.md I-13). */
class RunShutdownApplicationTest {

	private static final String RUNS = "SELECT id, time_ended IS NOT NULL, duration_ms IS NOT NULL, "
			+ "generated_packages, total_energy_wh > 0 FROM simulation_run ORDER BY id";

	@TempDir
	Path directory;

	private ConfigurableApplicationContext start() {
		return new SpringApplicationBuilder(VibeCodingBaseApplication.class)
				.run("--server.port=0", "--ftdt.db.url=" + fileUrl(directory), "--ftdt.mqtt.enabled=false");
	}

	private List<String> stored(String sql) throws SQLException {
		try (Database database = open(fileUrl(directory))) {
			return rows(database, sql);
		}
	}

	@Test
	void endsAndStoresTheActiveRunWhenItStopsInOrder() throws Exception {
		try (ConfigurableApplicationContext application = start()) {
			// An hour of simulated time at s = 1: far from over when the application stops.
			application.getBean(SimulationService.class).startRun(Runs.parameters(60, 1, "1.0"));
			Thread.sleep(300);
		}

		assertThat(stored(RUNS)).containsExactly("1|TRUE|TRUE|1|TRUE");
		assertThat(stored("SELECT COUNT(*) FROM machine_result")).containsExactly("6");
		assertThat(stored("SELECT package_id FROM run_package")).containsExactly("0");
		assertThat(Long.parseLong(stored("SELECT duration_ms FROM simulation_run").get(0))).isBetween(300L, 10_000L);

		try (ConfigurableApplicationContext application = start()) {
			assertThat(application.getBean(SimulationService.class).status().running()).isFalse();
		}
	}

	/**
	 * The database is cut off without warning, as when the process is killed: the
	 * run keeps what was stored at its start, without end or results.
	 */
	@Test
	void keepsOnlyTheStartOfARunWhenItEndsAbruptly() throws Exception {
		try (ConfigurableApplicationContext application = start()) {
			application.getBean(SimulationService.class).startRun(Runs.parameters(60, 1, "1.0"));
			update(application.getBean(Database.class), "SHUTDOWN IMMEDIATELY");
		}

		assertThat(stored(RUNS)).containsExactly("1|FALSE|FALSE|null|null");
		assertThat(stored("SELECT run_id, simulation_minutes FROM simulation_parameters")).containsExactly("1|60");
		assertThat(stored("SELECT COUNT(*) FROM machine_result")).containsExactly("0");

		try (ConfigurableApplicationContext application = start()) {
			SimulationService service = application.getBean(SimulationService.class);
			assertThat(service.status().running()).isFalse();
			assertThat(service.status().runId()).isNull();
			assertThat(service.startRun(Runs.parameters(1, 1, "1.0"))).isGreaterThan(1);
		}
		// The interrupted run is left as it was; only the new one was ended.
		assertThat(stored(RUNS)).hasSize(2).first().isEqualTo("1|FALSE|FALSE|null|null");
	}
}
