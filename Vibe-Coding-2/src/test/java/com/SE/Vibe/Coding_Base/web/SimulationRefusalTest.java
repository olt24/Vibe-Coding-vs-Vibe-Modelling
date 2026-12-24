package com.SE.Vibe.Coding_Base.web;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.sql.SQLException;
import java.time.Instant;
import java.util.List;
import java.util.Random;
import java.util.concurrent.atomic.AtomicBoolean;

import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.run.RunClock;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunStore;
import com.SE.Vibe.Coding_Base.simulation.run.Runs;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

/** The answers to refusals that need a failing database or a stopping backend. */
class SimulationRefusalTest {

	private final AtomicBoolean databaseFails = new AtomicBoolean();

	private final SimulationService service = new SimulationService(new RunStore() {
		@Override
		public long create(Instant timeCreated, RunParameters parameters) throws SQLException {
			failIfAsked();
			return 1;
		}

		@Override
		public void complete(long runId, Instant timeEnded, long durationMillis, RunResults results,
				List<PackageView> packages) throws SQLException {
			failIfAsked();
		}
	}, new Random(1), RunClock.SYSTEM);

	private final MockMvc mvc = MockMvcBuilders.standaloneSetup(new SimulationController(service)).build();

	private void failIfAsked() throws SQLException {
		if (databaseFails.get()) {
			// Its text must not reach the answer.
			throw new SQLException("password=secret at internal.host");
		}
	}

	@BeforeEach
	void startService() {
		service.start();
	}

	@AfterEach
	void stopService() {
		databaseFails.set(false);
		service.stop();
	}

	private ResultActions start() throws Exception {
		return mvc.perform(post("/api/simulation/start").contentType(MediaType.APPLICATION_JSON)
				.content(Runs.body(0, 1, 0, 1, "1.0", "1.0")));
	}

	private static void expect(ResultActions answer, int code, String message) throws Exception {
		answer.andExpect(status().is(code))
				.andExpect(content().contentType(MediaType.APPLICATION_JSON))
				.andExpect(content().json("{\"message\":\"" + message + "\"}", true));
	}

	@Test
	void answers500WhenARunCannotBeStoredAtItsStart() throws Exception {
		databaseFails.set(true);

		expect(start(), 500, "The run could not be stored, so it was not started");
	}

	@Test
	void answers500WhileAStoppedRunCannotBeStoredYet() throws Exception {
		start().andExpect(status().isCreated());
		databaseFails.set(true);

		expect(mvc.perform(post("/api/simulation/stop")), 500,
				"The run has ended, but its results could not be stored yet; the backend keeps trying");
		expect(start(), 409, "A run is already active");
	}

	@Test
	void answers503WhileTheBackendStops() throws Exception {
		service.stop();

		expect(start(), 503, "The backend is stopping");
		expect(mvc.perform(post("/api/simulation/stop")), 503, "The backend is stopping");
	}
}
