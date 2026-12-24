package com.SE.Vibe.Coding_Base.live;

import static com.SE.Vibe.Coding_Base.ingestion.FakeBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.StreamSupport;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.simulation.run.RunStatus;
import com.SE.Vibe.Coding_Base.simulation.run.SimulatedMachine;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

/**
 * Which activity is sent while a run is active and after it, with fake clients. The tests play the part
 * of the run service.
 */
class SimulatedActivityPushTest {

	private static final Duration PUSH = Duration.ofMillis(40);
	private static final Duration SAMPLE = Duration.ofMillis(100);
	/** No sample is due during a test: every activity sent then was sent for another reason. */
	private static final Duration NEVER = Duration.ofMinutes(5);

	private static final int SORTING_LINE = Machine.SORTING_LINE_01.ordinal();
	private static final int CONVEYOR = Machine.CONVEYOR_BELT_01.ordinal();
	private static final int HIGH_BAY = Machine.HIGH_BAY_01.ordinal();

	private static final ObjectMapper JSON = new ObjectMapper().registerModule(new JavaTimeModule());

	private final TwinRegistry registry = new TwinRegistry();
	private final MessageProcessor processor = new MessageProcessor(registry);
	private final List<FakeClient> clients = new ArrayList<>();
	private LiveBroadcaster broadcaster;

	private void start(Duration sample) {
		broadcaster = new LiveBroadcaster(registry, processor, JSON,
				new LiveBroadcaster.Settings(PUSH, sample, Duration.ofSeconds(5), 1 << 20));
		broadcaster.start();
	}

	@AfterEach
	void stop() {
		broadcaster.stop();
	}

	private FakeClient connect() {
		FakeClient client = new FakeClient();
		clients.add(client);
		broadcaster.connect(client.session);
		return client;
	}

	/** The status of a run in which exactly the given simulated machine is running. */
	private void say(boolean running, long runId, Machine busy) {
		List<SimulatedMachine> machines = Arrays.stream(Machine.values())
				.map(machine -> new SimulatedMachine(machine.machineName(),
						machine == busy ? MachineState.RUNNING : MachineState.IDLE, "any", null, 0, 0, 0))
				.toList();
		broadcaster.runStatus(new RunStatus(running, runId, null, 0.0, 600L, 0.0, 4L, 1, 0, 0, machines));
	}

	/** The data of the activity messages a client has received, oldest first. */
	private static List<JsonNode> activities(FakeClient client) {
		return client.received.stream().map(SimulatedActivityPushTest::read)
				.filter(message -> message.get("type").asText().equals("activity"))
				.map(message -> message.get("data")).toList();
	}

	private static JsonNode latest(FakeClient client) {
		List<JsonNode> all = activities(client);
		return all.get(all.size() - 1);
	}

	/** The run an activity is of, or null if it is that of the live twins; the same for all six entries. */
	private static Long runOf(JsonNode activity) {
		assertEquals(Arrays.stream(Machine.values()).map(Machine::machineName).toList(),
				StreamSupport.stream(activity.spliterator(), false).map(entry -> entry.get("machineName").asText())
						.toList());
		Long first = activity.get(0).has("runId") ? activity.get(0).get("runId").asLong() : null;
		for (JsonNode entry : activity) {
			assertEquals(first == null ? 2 : 3, entry.size(), entry.toString());
			assertEquals(first, entry.has("runId") ? entry.get("runId").asLong() : null);
		}
		return first;
	}

	private static List<Boolean> samples(JsonNode activity, int machine) {
		return StreamSupport.stream(activity.get(machine).get("samples").spliterator(), false)
				.map(JsonNode::asBoolean).toList();
	}

	private static JsonNode read(String text) {
		try {
			return JSON.readTree(text);
		}
		catch (IOException ex) {
			throw new UncheckedIOException(ex);
		}
	}

	private static void pause(Duration time) {
		try {
			Thread.sleep(time.toMillis());
		}
		catch (InterruptedException ex) {
			throw new AssertionError(ex);
		}
	}

	private void liveConveyorRunning(boolean running) {
		processor.process(
				"PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting",
				("{\"value\": " + running + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}

	@Test
	void theActivityThatAppliesIsSentWhenARunStartsAndWhenItEndsWithoutWaitingForASample() {
		start(NEVER);
		FakeClient client = connect();
		await("the first activity", () -> activities(client).size() == 1);
		assertEquals(null, runOf(latest(client)));

		say(true, 3, Machine.SORTING_LINE_01);

		await("the activity of the run", () -> activities(client).size() == 2);
		assertEquals(3L, runOf(latest(client)));
		assertEquals(List.of(), samples(latest(client), SORTING_LINE));
		// Further statuses of the same run send none.
		say(true, 3, Machine.SORTING_LINE_01);
		pause(PUSH.multipliedBy(5));
		assertEquals(2, activities(client).size());

		say(false, 3, Machine.SORTING_LINE_01);

		await("the live activity again", () -> activities(client).size() == 3);
		assertEquals(null, runOf(latest(client)));
		pause(PUSH.multipliedBy(5));
		assertEquals(3, activities(client).size());
	}

	@Test
	void duringARunTheSamplesAreThoseOfItsSimulatedTwinsAlsoForANewClient() {
		start(SAMPLE);
		liveConveyorRunning(true);
		say(true, 5, Machine.HIGH_BAY_01);
		pause(SAMPLE.multipliedBy(5));

		FakeClient client = connect();

		await("an activity", () -> !activities(client).isEmpty());
		JsonNode first = activities(client).get(0);
		assertEquals(5L, runOf(first));
		List<Boolean> highBay = samples(first, HIGH_BAY);
		assertTrue(highBay.size() >= 3, "samples taken before it connected: " + highBay);
		assertTrue(highBay.stream().allMatch(sample -> sample), highBay.toString());
		// The live conveyor is running, the simulated one is not.
		assertTrue(samples(first, CONVEYOR).stream().noneMatch(sample -> sample), first.toString());
	}

	@Test
	void aNewRunStartsWithNoSamplesOfTheOneBefore() {
		start(SAMPLE);
		FakeClient client = connect();
		say(true, 1, Machine.SORTING_LINE_01);
		await("samples of the first run", () -> !activities(client).isEmpty() && latest(client).get(0).has("runId")
				&& samples(latest(client), SORTING_LINE).size() >= 3);
		say(false, 1, Machine.SORTING_LINE_01);

		say(true, 2, Machine.HIGH_BAY_01);
		await("samples of the second run", () -> latest(client).get(0).has("runId")
				&& latest(client).get(0).get("runId").asLong() == 2 && samples(latest(client), HIGH_BAY).size() >= 2);

		for (JsonNode activity : activities(client)) {
			if (Long.valueOf(2).equals(runOf(activity))) {
				assertTrue(samples(activity, SORTING_LINE).stream().noneMatch(sample -> sample), activity.toString());
				assertTrue(samples(activity, HIGH_BAY).stream().allMatch(sample -> sample), activity.toString());
			}
		}
	}

	@Test
	void theLiveHistoryGoesOnDuringARun() {
		start(SAMPLE);
		FakeClient client = connect();
		say(true, 9, Machine.SORTING_LINE_01);
		await("the run's activity", () -> !activities(client).isEmpty() && latest(client).get(0).has("runId"));

		liveConveyorRunning(true);
		pause(SAMPLE.multipliedBy(6));
		liveConveyorRunning(false);
		say(false, 9, Machine.SORTING_LINE_01);

		await("the live activity", () -> !latest(client).get(0).has("runId"));
		JsonNode live = latest(client);
		assertTrue(samples(live, CONVEYOR).stream().filter(sample -> sample).count() >= 4,
				"samples taken during the run: " + samples(live, CONVEYOR));
		assertTrue(samples(live, SORTING_LINE).stream().noneMatch(sample -> sample), "none of the simulated ones");
	}
}
