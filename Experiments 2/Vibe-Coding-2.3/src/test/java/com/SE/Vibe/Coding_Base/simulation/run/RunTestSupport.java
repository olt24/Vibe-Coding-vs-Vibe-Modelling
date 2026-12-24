package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimMachineView;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimulationView;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.List;
import java.util.Random;
import java.util.UUID;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType;

/** Builds a service on its own in-memory database and waits for runs to end. */
final class RunTestSupport {

	static final ObjectMapper MAPPER = new ObjectMapper();

	/** AC-5: full run, 1 red and 1 blue, COLOR_SORTED, speed 100. */
	static final String AC5 = "{\"simulationName\":\"AC-5\",\"allMachines\":true,\"simulationSpeed\":100,\"redPackagesCount\":1,"
			+ "\"bluePackagesCount\":1,\"packageOrder\":\"COLOR_SORTED\"}";

	/** AC-6: partial run of sortingLine and highBay, 2 red and 3 blue, speed 10. */
	static final String AC6 = "{\"simulationName\":\"AC-6\",\"allMachines\":false,\"machineKeys\":\"sortingLine,highBay\","
			+ "\"simulationSpeed\":10,\"redPackagesCount\":2,\"bluePackagesCount\":3,\"packageOrder\":\"COLOR_SORTED\"}";

	private RunTestSupport() {
	}

	static SimulationRepository repository() {
		var db = new EmbeddedDatabaseBuilder().setType(EmbeddedDatabaseType.H2).setName("run-" + UUID.randomUUID())
				.addScript("schema.sql").build();
		return new SimulationRepository(new JdbcTemplate(db));
	}

	static SimulationService service() {
		return new SimulationService(repository(), new Random(1));
	}

	static SimulationView start(SimulationService s, String json) {
		try {
			return s.start(MAPPER.readTree(json));
		} catch (com.fasterxml.jackson.core.JsonProcessingException e) {
			throw new RuntimeException(e);
		}
	}

	/** Polls until the run is no longer RUNNING; fails after the timeout. */
	static SimulationView awaitEnd(SimulationService s, long id, long timeoutMs) {
		long deadline = System.nanoTime() + timeoutMs * 1_000_000L;
		while (System.nanoTime() < deadline) {
			SimulationView v = s.get(id);
			if (!v.state().equals("RUNNING")) {
				return v;
			}
			try {
				Thread.sleep(5);
			} catch (InterruptedException e) {
				Thread.currentThread().interrupt();
				throw new RuntimeException(e);
			}
		}
		throw new AssertionError("run " + id + " did not end within " + timeoutMs + " ms");
	}

	static SimMachineView slot(SimulationView v, String key) {
		return v.simMachines().stream().filter(m -> m.slotKey().equals(key)).findFirst().orElseThrow();
	}

	static List<String> keys(SimulationView v) {
		return v.simMachines().stream().map(SimMachineView::slotKey).toList();
	}
}
