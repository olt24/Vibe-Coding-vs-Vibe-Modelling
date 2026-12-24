package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.StoredRuns.parameters;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.lang.reflect.InvocationHandler;
import java.lang.reflect.Proxy;
import java.sql.SQLException;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.concurrent.CopyOnWriteArrayList;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.slf4j.Logger;
import org.slf4j.helpers.MessageFormatter;

/** The lines a run leaves in the log (MAI-1), with a clock the test moves. */
@Timeout(60)
class RunLoggingTest {

	private static final Duration NEVER = Duration.ofDays(1);

	/** Each line as "level message". */
	private final List<String> lines = new CopyOnWriteArrayList<>();

	private final Logger logger = (Logger) Proxy.newProxyInstance(Logger.class.getClassLoader(),
			new Class<?>[] { Logger.class }, (proxy, method, arguments) -> {
				if (List.of("info", "warn", "error").contains(method.getName())) {
					Object[] values = new Object[arguments.length - 1];
					System.arraycopy(arguments, 1, values, 0, values.length);
					if (values.length == 1 && values[0] instanceof Object[] several) {
						values = several;
					}
					lines.add(method.getName() + " "
							+ MessageFormatter.arrayFormat((String) arguments[0], values).getMessage());
				}
				return method.getReturnType() == boolean.class ? false : null;
			});

	private final FakeRunClock clock = new FakeRunClock();
	private final Database database = StoredRuns.memory();
	private volatile boolean storingFails;
	private final RunService service = new RunService(failingOnDemand(new RunStore(database)), clock, new Random(1),
			NEVER, logger);

	@AfterEach
	void close() {
		service.close();
		database.close();
	}

	private RunRepository failingOnDemand(RunStore store) {
		InvocationHandler handler = (proxy, method, arguments) -> {
			if (storingFails && method.getName().equals("finish")) {
				throw new SQLException("the disk is full");
			}
			return method.invoke(store, arguments);
		};
		return (RunRepository) Proxy.newProxyInstance(RunRepository.class.getClassLoader(),
				new Class<?>[] { RunRepository.class }, handler);
	}

	private void pass(Duration realTime) {
		clock.advance(realTime);
		service.tickNow();
	}

	private List<String> lines(String part) {
		return lines.stream().filter(line -> line.contains(part)).toList();
	}

	private List<String> ends() {
		return lines(" ended (");
	}

	@Test
	void aStartIsLoggedWithTheIdAndEveryParameter() {
		long id = service.start(RunParameters.parse("{\"simulationDays\":1,\"simulationHours\":2,"
				+ "\"simulationMinutes\":3,\"speedMultiplier\":37,\"packageGenerationInterval\":2.3,"
				+ "\"machinePowerMultipliers\":{\"HighBay01\":2,\"SortingLine01\":0.5,\"VacuumGripper02\":0.6,"
				+ "\"ConveyorBelt01\":0.7,\"VacuumGripper01\":0.8,\"MultiProcessing01\":0.9}}"));

		assertEquals(List.of("info Run " + id + " started: T = 1 d 2 h 3 min (1563 min), s = 37, g = 2.3, m:"
				+ " SortingLine01 0.5, VacuumGripper02 0.6, ConveyorBelt01 0.7, VacuumGripper01 0.8,"
				+ " MultiProcessing01 0.9, HighBay01 2.0"), lines);
	}

	@Test
	void aRefusedStartIsNotLoggedAsAStart() {
		service.start(parameters(10, 1, "1.0"));

		assertThrows(RunRefusedException.class, () -> service.start(parameters(10, 1, "1.0")));

		assertEquals(1, lines(" started: ").size(), lines.toString());
	}

	@Test
	void reachingTIsLoggedOnceWithBothDurations() {
		long id = service.start(parameters(10, 20, "3.0"));
		// A late tick: 10 min at s = 20 are 30 s of real time.
		pass(Duration.ofMillis(31_234));

		assertEquals(List.of("info Run " + id + " ended (reached T): real duration 31.2 s, simulated duration"
				+ " 600.000 s (0:10:00)"), ends());
	}

	@Test
	void aStopIsLoggedWithTheSimulatedTimeReached() {
		long id = service.start(parameters(600, 500, "1.0"));
		// 500 × 8.0025 s = 4001.25 simulated seconds.
		clock.advance(Duration.ofNanos(8_002_500_000L));

		service.stop();

		assertEquals(List.of("info Run " + id + " ended (stopped): real duration 8.0 s, simulated duration"
				+ " 4001.250 s (1:06:41)"), ends());
	}

	@Test
	void aStopThatArrivesWhenTHasPassedEndsARunThatReachedT() {
		long id = service.start(parameters(10, 20, "3.0"));
		clock.advance(Duration.ofSeconds(45));

		service.stop();

		assertEquals(List.of("info Run " + id + " ended (reached T): real duration 45.0 s, simulated duration"
				+ " 600.000 s (0:10:00)"), ends());
	}

	@Test
	void aShutdownIsItsOwnReason() {
		long id = service.start(parameters(600, 2, "1.0"));
		clock.advance(Duration.ofSeconds(30));

		service.close();

		assertEquals(List.of("info Run " + id + " ended (shutdown): real duration 30.0 s, simulated duration"
				+ " 60.000 s (0:01:00)"), ends());
	}

	@Test
	void aShutdownWithoutARunLogsNoEnd() {
		service.close();

		assertEquals(List.of(), ends());
	}

	@Test
	void anEndWhoseResultsCannotBeStoredIsStillLoggedAsAWarning() {
		long id = service.start(parameters(600, 2, "1.0"));
		clock.advance(Duration.ofSeconds(30));
		storingFails = true;

		assertThrows(RunRefusedException.class, service::stop);

		assertEquals(List.of("warn Run " + id + " ended (stopped): real duration 30.0 s, simulated duration"
				+ " 60.000 s (0:01:00); its results could not be stored"), ends());
		assertEquals(1, lines("error Cannot store the results of run " + id).size(), lines.toString());
	}

	@Test
	void everyOverheatingOfAc4IsLoggedWithTheRunTheMachineAndItsSimulatedTime() {
		RunParameters ac4 = parameters(60, 60, "1.5");
		// What the engine itself says of these parameters; colours play no part in the times.
		List<String> expected = new ArrayList<>();
		new SimulationEngine(ac4.toEngineParameters(), new Random(99), (machine, micros) -> expected.add(
				String.format(java.util.Locale.ROOT, "%s overheated at simulated time %.3f s", machine.machineName(),
						micros / 1e6)))
				.advanceTo(3_600_000_000L);
		long first = service.start(ac4);
		for (int second = 0; second < 61; second++) {
			if (service.status().running()) {
				pass(Duration.ofSeconds(1));
			}
		}

		List<String> logged = lines("overheated");
		assertEquals(2, logged.size(), lines.toString());
		assertEquals(2, expected.size());
		for (int i = 0; i < 2; i++) {
			assertTrue(logged.get(i).startsWith("info Run " + first + ": " + expected.get(i) + " ("), logged.get(i));
			assertTrue(logged.get(i).contains("VacuumGripper01"), logged.get(i));
		}
		// In the order of events: started, the two overheatings, ended.
		assertEquals(List.of("started", "overheated", "overheated", "ended"), lines.stream()
				.map(line -> line.replaceAll(".*?(started|overheated|ended).*", "$1")).toList());
	}
}
