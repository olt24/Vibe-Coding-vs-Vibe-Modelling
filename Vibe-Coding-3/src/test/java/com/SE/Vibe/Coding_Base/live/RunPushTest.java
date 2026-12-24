package com.SE.Vibe.Coding_Base.live;

import static com.SE.Vibe.Coding_Base.ingestion.FakeBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.simulation.run.RunStatus;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

/**
 * The messages about runs, with fake clients. The tests play the part of the run service and say
 * directly what the runs do.
 */
class RunPushTest {

	private static final Duration PUSH = Duration.ofMillis(50);
	/** Long enough for several things to happen between two pushes. */
	private static final Duration SLOW_PUSH = Duration.ofMillis(400);

	private static final ObjectMapper JSON = new ObjectMapper();

	private final TwinRegistry registry = new TwinRegistry();
	private final MessageProcessor processor = new MessageProcessor(registry);
	private final List<FakeClient> clients = new ArrayList<>();
	private LiveBroadcaster broadcaster;

	private void start(Duration push) {
		broadcaster = new LiveBroadcaster(registry, processor, JSON,
				new LiveBroadcaster.Settings(push, Duration.ofMinutes(5), Duration.ofSeconds(5), 1 << 20));
		broadcaster.start();
	}

	@AfterEach
	void stop() {
		clients.forEach(FakeClient::resume);
		broadcaster.stop();
	}

	private FakeClient connect() {
		FakeClient client = new FakeClient();
		clients.add(client);
		broadcaster.connect(client.session);
		return client;
	}

	/** A status with the given ID; the generated packages tell the statuses of a run apart. */
	private static RunStatus status(boolean running, long id, int generated) {
		return new RunStatus(running, id, null, 1.0 * generated, 600L, 0.0, 4L, generated, 0, 0, null);
	}

	private void say(boolean running, long id, int generated) {
		broadcaster.runStatus(status(running, id, generated));
	}

	/** The messages about runs a client has received, in short. */
	private static List<String> runMessages(FakeClient client) {
		List<String> messages = new ArrayList<>();
		for (String text : client.received) {
			JsonNode message = read(text);
			JsonNode data = message.get("data");
			if (message.get("type").asText().equals("run")) {
				messages.add(data.get("runId").isNull() ? "no run"
						: (data.get("running").asBoolean() ? "running " : "end ") + data.get("runId").asLong() + "/"
								+ data.get("generatedPackages").asInt());
			}
			else if (message.get("type").asText().equals("runEnded")) {
				assertEquals(1, data.size());
				messages.add("ended " + data.get("runId").asLong());
			}
		}
		return messages;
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

	@Test
	void aNewClientGetsTheStatusOfTheRunsAfterTheTwinsAndTheActivityEvenWithoutARun() {
		start(PUSH);
		FakeClient client = connect();

		await("three messages", () -> client.received.size() >= 3);
		pause(PUSH.multipliedBy(5));

		assertEquals(List.of("liveTwins", "activity", "run"),
				client.received.stream().map(text -> read(text).get("type").asText()).toList());
		JsonNode data = read(client.received.get(2)).get("data");
		assertEquals(false, data.get("running").asBoolean());
		assertEquals(11, data.size(), "the shape of GET /api/simulation");
		assertEquals(List.of("no run"), runMessages(client), "nothing more without a run");
	}

	@Test
	void aClientThatConnectsDuringARunLearnsOfItAtOnce() {
		start(SLOW_PUSH);
		say(true, 7, 2);

		FakeClient client = connect();

		await("the status", () -> !runMessages(client).isEmpty());
		assertEquals("running 7/2", runMessages(client).get(0));
	}

	@Test
	void anActiveRunIsSentAtEveryPushWithItsLatestValues() {
		start(PUSH);
		FakeClient client = connect();
		await("the first status", () -> runMessages(client).size() == 1);

		say(true, 1, 1);
		await("several sends of it", () -> runMessages(client).size() >= 6);
		say(true, 1, 2);
		await("the new values", () -> runMessages(client).contains("running 1/2"));

		long sent = runMessages(client).stream().filter(message -> message.startsWith("running")).count();
		pause(PUSH.multipliedBy(10));
		long later = runMessages(client).stream().filter(message -> message.startsWith("running")).count();
		// Ten more pushes: about ten more messages, and no more than one for each.
		assertTrue(later - sent >= 4 && later - sent <= 11, "sent " + (later - sent) + " in ten pushes");
	}

	@Test
	void theEndOfARunIsSentOnceFollowedByRunEndedAndThenNothingMore() {
		start(PUSH);
		FakeClient client = connect();
		say(true, 3, 1);
		await("the run", () -> runMessages(client).contains("running 3/1"));

		say(false, 3, 4);
		await("the end", () -> runMessages(client).contains("ended 3"));
		pause(PUSH.multipliedBy(6));

		List<String> messages = runMessages(client);
		assertEquals(List.of("end 3/4", "ended 3"), messages.subList(messages.size() - 2, messages.size()));
		assertEquals(1, messages.stream().filter("end 3/4"::equals).count());
		assertEquals(1, messages.stream().filter("ended 3"::equals).count());
	}

	@Test
	void aRunThatStartsAndEndsBetweenTwoPushesStillArrives() {
		start(SLOW_PUSH);
		FakeClient client = connect();
		await("the first status", () -> runMessages(client).size() == 1);

		say(true, 4, 1);
		say(false, 4, 1);

		await("the end", () -> runMessages(client).contains("ended 4"));
		assertEquals(List.of("no run", "end 4/1", "ended 4"), runMessages(client));
	}

	@Test
	void theEndsOfRunsArriveInTheirOrderBeforeTheStatusOfALaterOne() {
		start(SLOW_PUSH);
		FakeClient client = connect();
		await("the first status", () -> runMessages(client).size() == 1);

		say(true, 5, 1);
		say(false, 5, 2);
		say(true, 6, 1);
		say(false, 6, 3);
		say(true, 7, 1);

		await("the third run", () -> runMessages(client).contains("running 7/1"));
		assertEquals(List.of("no run", "end 5/2", "ended 5", "end 6/3", "ended 6", "running 7/1"),
				runMessages(client).subList(0, 6));
	}

	@Test
	void aClientThatConnectsWhileAnEndWaitsToBePushedGetsItOnce() {
		start(SLOW_PUSH);
		say(true, 8, 1);
		say(false, 8, 2);

		FakeClient client = connect();

		await("the end", () -> runMessages(client).contains("ended 8"));
		pause(SLOW_PUSH.multipliedBy(2));
		assertEquals(List.of("end 8/2", "ended 8"), runMessages(client));
	}

	@Test
	void aSlowClientMissesNoEndAndGetsOnlyTheLatestStatusOfTheActiveRun() {
		start(PUSH);
		FakeClient healthy = connect();
		FakeClient slow = connect();
		await("the first messages", () -> slow.received.size() >= 3);
		slow.stall();
		say(true, 1, 1);
		await("the stalled send", slow::isSending);

		for (int run = 1; run <= 3; run++) {
			say(true, run, 1);
			say(false, run, run + 10);
			pause(PUSH.multipliedBy(3));
		}
		for (int generated = 1; generated <= 5; generated++) {
			say(true, 4, generated);
			pause(PUSH.multipliedBy(3));
		}
		await("the healthy client to be up to date", () -> runMessages(healthy).contains("running 4/5"));
		slow.resume();

		await("the slow client to catch up", () -> runMessages(slow).contains("running 4/5"));
		List<String> ends = runMessages(slow).stream().filter(message -> message.startsWith("end")).toList();
		assertEquals(List.of("end 1/11", "ended 1", "end 2/12", "ended 2", "end 3/13", "ended 3"), ends);
		// Of the fourth run, nothing that was replaced while it could not be sent.
		assertEquals(0, runMessages(slow).stream()
				.filter(message -> message.startsWith("running 4/") && !message.equals("running 4/5")).count(),
				runMessages(slow).toString());
	}
}
