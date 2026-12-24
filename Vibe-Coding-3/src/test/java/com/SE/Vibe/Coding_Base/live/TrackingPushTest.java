package com.SE.Vibe.Coding_Base.live;

import static com.SE.Vibe.Coding_Base.ingestion.FakeBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageColor;
import com.SE.Vibe.Coding_Base.simulation.run.RunStatus;
import com.SE.Vibe.Coding_Base.simulation.run.RunTracking;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

/** When the tracking of a run is sent, with fake clients. The tests play the part of the run service. */
class TrackingPushTest {

	private static final Duration PUSH = Duration.ofMillis(40);
	private static final Duration EVERY = Duration.ofMillis(100);
	/** No tracking is due during a test: one sent then was sent for another reason. */
	private static final Duration NEVER = Duration.ofMinutes(5);

	private static final ObjectMapper JSON = new ObjectMapper();

	private final TwinRegistry registry = new TwinRegistry();
	private final MessageProcessor processor = new MessageProcessor(registry);
	private final List<FakeClient> clients = new ArrayList<>();
	private LiveBroadcaster broadcaster;

	private void start(Duration trackingInterval) {
		broadcaster = new LiveBroadcaster(registry, processor, JSON, new LiveBroadcaster.Settings(PUSH,
				Duration.ofMinutes(5), Duration.ofSeconds(5), 1 << 20, trackingInterval));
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

	/** A status and, of an active run, its tracking, as the run service tells them. */
	private void say(boolean running, long runId, int newest) {
		broadcaster.runStatus(new RunStatus(running, runId, null, 0.0, 600L, 0.0, 4L, newest + 1, 0, 0, null));
		if (running) {
			broadcaster.runTracking(tracking(runId, newest));
		}
	}

	private static RunTracking tracking(long runId, int newest) {
		return new RunTracking(runId,
				List.of(new RunTracking.TrackedPackage(newest, PackageColor.BLUE, "VacuumGripper01", 500.0 / 7)),
				Map.of(PackageColor.BLUE, newest + 1), null, 6.5);
	}

	/** The data of the tracking messages a client has received, oldest first. */
	private static List<JsonNode> trackings(FakeClient client) {
		return client.received.stream().map(TrackingPushTest::read)
				.filter(message -> message.get("type").asText().equals("tracking"))
				.map(message -> message.get("data")).toList();
	}

	private static List<String> shortly(FakeClient client) {
		return trackings(client).stream()
				.map(data -> data.get("runId").asLong() + "/" + data.get("packages").get(0).get("id").asInt())
				.toList();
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
	void duringARunItsTrackingIsSentAtEveryInterval() {
		start(EVERY);
		FakeClient client = connect();
		say(true, 2, 0);
		await("some tracking", () -> trackings(client).size() >= 2);

		say(true, 2, 1);
		await("the new values", () -> shortly(client).contains("2/1"));
		int before = trackings(client).size();
		pause(EVERY.multipliedBy(10));

		int sent = trackings(client).size() - before;
		// Ten intervals: about ten messages, and no more than one for each.
		assertTrue(sent >= 5 && sent <= 11, "sent " + sent + " in ten intervals");
		JsonNode data = trackings(client).get(trackings(client).size() - 1);
		List<String> fields = new ArrayList<>();
		data.fieldNames().forEachRemaining(fields::add);
		assertEquals(List.of("runId", "packages", "packagesPerColour", "averageLeadTimeSeconds", "realThroughput"),
				fields);
		assertEquals("{\"id\":1,\"colour\":\"BLUE\",\"machine\":\"VacuumGripper01\",\"progressPercent\":"
				+ 500.0 / 7 + "}", data.get("packages").get(0).toString());
		assertEquals(2, data.get("packagesPerColour").get("BLUE").asInt());
		assertTrue(data.get("averageLeadTimeSeconds").isNull());
		assertEquals(6.5, data.get("realThroughput").asDouble());
	}

	@Test
	void aClientThatConnectsDuringARunGetsTheTrackingAtOnceAfterTheStatus() {
		start(NEVER);
		say(true, 3, 4);

		FakeClient client = connect();

		await("the tracking", () -> !trackings(client).isEmpty());
		assertEquals(List.of("3/4"), shortly(client));
		assertEquals(List.of("liveTwins", "activity", "run", "tracking"),
				client.received.stream().map(text -> read(text).get("type").asText()).toList().subList(0, 4));
	}

	@Test
	void withoutARunThereIsNoTrackingAlsoNotAfterOne() {
		start(EVERY);
		FakeClient early = connect();
		pause(EVERY.multipliedBy(3));
		assertEquals(List.of(), trackings(early));

		say(true, 4, 0);
		await("some tracking", () -> !trackings(early).isEmpty());
		say(false, 4, 0);
		pause(EVERY.multipliedBy(2));
		int atEnd = trackings(early).size();
		FakeClient late = connect();
		pause(EVERY.multipliedBy(4));

		assertEquals(atEnd, trackings(early).size());
		assertEquals(List.of(), trackings(late));
	}

	@Test
	void theTrackingOfAnEarlierRunIsNeverSentForANewOne() {
		start(EVERY);
		say(true, 5, 9);
		say(false, 5, 9);
		FakeClient client = connect();

		// The new run's status has arrived, its tracking not yet.
		broadcaster.runStatus(new RunStatus(true, 6L, null, 0.0, 600L, 0.0, 4L, 1, 0, 0, null));
		pause(EVERY.multipliedBy(4));
		assertEquals(List.of(), trackings(client));

		broadcaster.runTracking(tracking(6, 0));
		await("the new run's tracking", () -> !trackings(client).isEmpty());
		assertTrue(shortly(client).stream().allMatch("6/0"::equals), shortly(client).toString());
	}

	@Test
	void aSlowClientGetsOnlyTheLatestTracking() {
		start(EVERY);
		FakeClient healthy = connect();
		FakeClient slow = connect();
		await("the first messages", () -> slow.received.size() >= 3);
		slow.stall();
		say(true, 7, 0);
		await("the stalled send", slow::isSending);

		for (int newest = 1; newest <= 5; newest++) {
			say(true, 7, newest);
			pause(EVERY.multipliedBy(2));
		}
		await("the healthy client to be up to date", () -> shortly(healthy).contains("7/5"));
		slow.resume();

		await("the slow client to catch up", () -> shortly(slow).contains("7/5"));
		assertTrue(shortly(slow).stream().noneMatch(entry -> entry.matches("7/[1-4]")), shortly(slow).toString());
	}
}
