package com.SE.Vibe.Coding_Base.logging;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;

/** MAI-1: the log lines of runs, read from what the application prints. */
class RunLoggingTest {

	private static AppProcess application() throws Exception {
		return new AppProcess(List.of(), "--ftdt.mqtt.enabled=false",
				"--ftdt.db.url=jdbc:h2:mem:logging-" + UUID.randomUUID());
	}

	private static void start(AppProcess application, int minutes, int speed, String interval) throws Exception {
		StringBuilder multipliers = new StringBuilder();
		for (Machine machine : Machine.values()) {
			multipliers.append(multipliers.length() == 0 ? "" : ",").append('"').append(machine.machineName())
					.append("\":1.0");
		}
		var response = application.request("POST", "/api/simulation/start",
				"{\"simulationDays\":0,\"simulationHours\":0,\"simulationMinutes\":" + minutes
						+ ",\"speedMultiplier\":" + speed + ",\"packageGenerationInterval\":" + interval
						+ ",\"machinePowerMultipliers\":{" + multipliers + "}}");
		assertEquals(201, response.statusCode(), response.body());
	}

	/** The one line with this text, which is logged at INFO or WARN. */
	private static String theOne(AppProcess application, String pattern) {
		List<String> lines = application.matching(pattern);
		assertEquals(1, lines.size(), () -> pattern + " in:\n" + application.output());
		assertTrue(lines.get(0).matches(".*\\b(INFO|WARN)\\b.*RunService.*"), lines.get(0));
		return lines.get(0);
	}

	/** The parameters of AC-4 at speed 500: its start, its two overheating events and its end. */
	@Test
	void aRunLogsItsStartEachOverheatingEventAndItsEnd() throws Exception {
		try (AppProcess application = application()) {
			start(application, 60, 500, "1.5");
			application.await("Run 1 is stored");

			String started = theOne(application, "Run 1 started");
			assertTrue(started.endsWith("Run 1 started: T = 60 min (simulationDays=0, simulationHours=0, "
					+ "simulationMinutes=60), speedMultiplier=500, packageGenerationInterval=1.5, "
					+ "machinePowerMultipliers={SortingLine01=1.0, VacuumGripper02=1.0, ConveyorBelt01=1.0, "
					+ "VacuumGripper01=1.0, MultiProcessing01=1.0, HighBay01=1.0}"), started);

			// One line for each event of the stored results.
			JsonNode machines = new ObjectMapper()
					.readTree(application.request("GET", "/api/runs/1", null).body()).get("results").get("machines");
			Map<String, Integer> stored = new LinkedHashMap<>();
			machines.forEach(machine -> {
				if (machine.get("overheatingEvents").asInt() > 0) {
					stored.put(machine.get("machineName").asText(), machine.get("overheatingEvents").asInt());
				}
			});
			assertEquals(Map.of("VacuumGripper01", 2), stored);
			List<String> overheated = application.matching("overheated at");
			assertEquals(2, overheated.size(), application.output());
			Pattern line = Pattern.compile("INFO.*RunService - Run 1: VacuumGripper01 overheated at "
					+ "(\\d+\\.\\d{3}) s of simulated time$");
			double before = 0;
			for (String one : overheated) {
				Matcher found = line.matcher(one);
				assertTrue(found.find(), one);
				double at = Double.parseDouble(found.group(1));
				assertTrue(at > before && at < 3_600, one);
				before = at;
			}

			String ended = theOne(application, "Run 1 ended");
			Matcher end = Pattern.compile("Run 1 ended: reached T; real duration (\\d+) ms, "
					+ "simulated duration 3600\\.000 s of 3600\\.000 s$").matcher(ended);
			assertTrue(end.find(), ended);
			// 3,600 simulated seconds at speed 500 are 7.2 real ones.
			long real = Long.parseLong(end.group(1));
			assertTrue(real >= 7_200 && real < 30_000, ended);

			assertTrue(application.indexOf("Run 1 started") < application.indexOf("overheated at")
					&& application.indexOf("overheated at") < application.indexOf("Run 1 ended"),
					application.output());
			assertEquals(0, application.quit(), application.output());
			assertEquals(1, application.matching("Run 1 ended").size(), "logged again at the shutdown");
		}
	}

	@Test
	void aStopAndAShutdownAreGivenAsTheReason() throws Exception {
		try (AppProcess application = application()) {
			start(application, 150, 60, "1.0");
			assertEquals(200, application.request("POST", "/api/simulation/stop", null).statusCode());
			application.await("Run 1 is stored");
			String stopped = theOne(application, "Run 1 ended");
			assertTrue(stopped.matches(".*Run 1 ended: stopped; real duration \\d+ ms, "
					+ "simulated duration \\d+\\.\\d{3} s of 9000\\.000 s$"), stopped);

			start(application, 150, 60, "1.0");
			application.await("Run 2 started");
			assertEquals(0, application.quit(), application.output());

			String shutDown = theOne(application, "Run 2 ended");
			assertTrue(shutDown.matches(".*Run 2 ended: shutdown; real duration \\d+ ms, "
					+ "simulated duration \\d+\\.\\d{3} s of 9000\\.000 s$"), shutDown);
			theOne(application, "Run 2 is stored");
		}
	}

	/** The end is logged when the run ends, whatever becomes of storing it, and only then. */
	@Test
	void anEndThatCannotBeStoredAtOnceIsLoggedOnceWhenItHappens() throws Exception {
		try (AppProcess application = application()) {
			application.origin();
			application.command("break");
			start(application, 1, 500, "1.0");

			application.await("Could not store the end of run 1");
			theOne(application, "Run 1 ended: reached T");
			// Long enough for storing to be tried again.
			Thread.sleep(2_500);
			assertEquals(List.of(), application.matching("Run 1 is stored"));
			application.command("mend");
			application.await("Run 1 is stored");

			theOne(application, "Run 1 ended");
			assertEquals(0, application.quit(), application.output());
		}
	}
}
