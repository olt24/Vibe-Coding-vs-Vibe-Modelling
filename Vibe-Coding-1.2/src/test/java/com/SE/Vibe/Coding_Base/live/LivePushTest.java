package com.SE.Vibe.Coding_Base.live;

import static com.SE.Vibe.Coding_Base.ingestion.FakeMqttBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.simulation.run.RunListener;
import com.SE.Vibe.Coding_Base.simulation.run.RunReport;
import com.SE.Vibe.Coding_Base.simulation.run.RunService;
import com.SE.Vibe.Coding_Base.simulation.run.RunStatus;
import com.SE.Vibe.Coding_Base.simulation.run.SimulatedMachine;
import com.SE.Vibe.Coding_Base.simulation.run.TrackingReport;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.mockito.ArgumentCaptor;

/** The push service with simulated clients: stalled and vanishing ones must not matter. */
@Timeout(30)
class LivePushTest {

	private final LiveTwins twins = new LiveTwins();
	private final MessageProcessor processor = new MessageProcessor(twins);
	private static final RunStatus IDLE = new RunStatus(false, null, null, null, null, null, null, null, null, null);
	private static final String IDLE_MESSAGE = "{\"type\":\"run\",\"data\":{\"running\":false,\"runId\":null,"
			+ "\"parameters\":null,\"elapsedSimulatedSeconds\":null,\"totalSimulatedSeconds\":null,"
			+ "\"percentage\":null,\"expectedPackages\":null,\"generatedPackages\":null,"
			+ "\"completedPackages\":null,\"overheatingEvents\":null,\"machines\":null}}";

	private final RunService runs = idleRuns();
	private final LivePush push = new LivePush(twins, runs, new ObjectMapper().registerModule(new JavaTimeModule()));

	private static RunService idleRuns() {
		RunService service = mock(RunService.class);
		when(service.status()).thenReturn(IDLE);
		when(service.report()).thenReturn(new RunReport(IDLE, null));
		return service;
	}

	/** From now on the run service shows this run, or none. */
	private void show(RunStatus status, List<SimulatedMachine> machines) {
		when(runs.report()).thenReturn(new RunReport(status, machines));
		when(runs.status()).thenReturn(status);
	}

	@AfterEach
	void stop() {
		push.destroy();
	}

	@Test
	void aStalledClientDelaysNeitherTheOthersNorIngestion() throws InterruptedException {
		FakeSession stalled = new FakeSession("stalled");
		stalled.block = new CountDownLatch(1);
		FakeSession healthy = new FakeSession("healthy");
		push.connect(stalled.session);
		assertTrue(stalled.sendStarted.await(5, TimeUnit.SECONDS));
		push.connect(healthy.session);
		await("initial data", Duration.ofSeconds(5), () -> healthy.sent.size() >= 3);

		long begin = System.nanoTime();
		for (int i = 0; i < 5_000; i++) {
			send("highbaySensVerticalEncoderCounter", Integer.toString(i));
		}
		assertTrue(System.nanoTime() - begin < Duration.ofSeconds(2).toNanos(), "ingestion was held up");

		await("the latest value reaches the healthy client", Duration.ofSeconds(1),
				() -> healthy.sent.stream().anyMatch(message -> message.contains("\"height\":4999")));
		long activityBefore = healthy.count("activity");
		await("activity keeps coming", Duration.ofSeconds(3), () -> healthy.count("activity") >= activityBefore + 2);
		assertEquals(0, stalled.sent.size());
		stalled.block.countDown();
	}

	@Test
	void ingestionGoesOnAfterAllClientsHaveLeft() throws InterruptedException {
		FakeSession client = new FakeSession("a");
		push.connect(client.session);
		await("initial data", Duration.ofSeconds(5), () -> client.sent.size() >= 3);

		push.disconnect("a");
		int sentWhenItLeft = client.sent.size();
		send("isExecuting", "true");
		Thread.sleep(1_300);

		assertEquals(0, push.clientCount());
		assertEquals(1, processor.counts().applied());
		assertEquals(sentWhenItLeft, client.sent.size());
	}

	// ---- The run ------------------------------------------------------------------

	@Test
	void withoutARunAClientIsToldSoOnceWhenItConnects() throws InterruptedException {
		FakeSession client = new FakeSession("a");
		push.connect(client.session);
		await("initial data", Duration.ofSeconds(5), () -> client.count("run") == 1);

		Thread.sleep(1_000);

		assertEquals(List.of(IDLE_MESSAGE), runMessages(client));
	}

	@Test
	void whileARunIsActiveItsLatestStatusIsSentEvery200Milliseconds() throws InterruptedException {
		FakeSession client = new FakeSession("a");
		push.connect(client.session);
		await("initial data", Duration.ofSeconds(5), () -> client.count("run") == 1);

		show(running(1.5), machines(TwinState.RUNNING));
		await("progress", Duration.ofSeconds(1), () -> client.count("run") >= 2);
		long before = client.count("run");
		Thread.sleep(2_000);
		long during = client.count("run") - before;

		// Also when nothing moved: the cadence does not depend on the figures.
		assertTrue(during >= 8 && during <= 12, during + " run messages in 2 s");
		show(running(2.5), machines(TwinState.RUNNING));
		await("the new figures", Duration.ofSeconds(1),
				() -> runMessages(client).stream().anyMatch(m -> m.contains("\"elapsedSimulatedSeconds\":2.5")));
	}

	@Test
	void theEndOfARunReachesEveryClientAsItsStatusAndThenItsId() throws InterruptedException {
		RunListener listener = listener();
		FakeSession one = new FakeSession("one");
		FakeSession two = new FakeSession("two");
		push.connect(one.session);
		push.connect(two.session);
		await("initial data", Duration.ofSeconds(5), () -> one.count("run") == 1 && two.count("run") == 1);

		// Over before the 200 ms timer has seen it as active.
		listener.runOver(12, true);

		for (FakeSession client : List.of(one, two)) {
			await("the end", Duration.ofSeconds(1), () -> client.count("runEnded") == 1);
			int ended = client.sent.indexOf("{\"type\":\"runEnded\",\"data\":{\"runId\":12}}");
			assertEquals(IDLE_MESSAGE, client.sent.get(ended - 1));
		}
		Thread.sleep(500);
		assertEquals(2, one.count("run"));
		assertEquals(1, one.count("runEnded"));

		FakeSession later = new FakeSession("later");
		push.connect(later.session);
		await("initial data", Duration.ofSeconds(5), () -> later.count("run") == 1);
		Thread.sleep(300);
		assertEquals(0, later.count("runEnded"));
	}

	@Test
	void aRunWhoseResultsWereNotStoredHasItsStatusSentButNoRunEnded() throws InterruptedException {
		RunListener listener = listener();
		FakeSession client = new FakeSession("a");
		push.connect(client.session);
		await("initial data", Duration.ofSeconds(5), () -> client.count("run") == 1);

		listener.runOver(12, false);

		await("the status", Duration.ofSeconds(1), () -> client.count("run") == 2);
		Thread.sleep(500);
		assertEquals(0, client.count("runEnded"));
		assertEquals(2, client.count("run"));
	}

	@Test
	void aRunEndingBetweenTheTimersLookAndTheSendDoesNotGetItsEndSentTwice() throws InterruptedException {
		RunListener listener = listener();
		FakeSession client = new FakeSession("a");
		push.connect(client.session);
		await("initial data", Duration.ofSeconds(5), () -> client.count("run") == 1);

		// The timer finds the run active; by the time the message is built it is over: the status says running,
		// the report that the message is built from does not. Once before the listener has been told, and once
		// more as when the timer reports its stale finding only afterwards.
		when(runs.status()).thenReturn(running(1.0), IDLE);
		Thread.sleep(500);
		listener.runOver(12, true);
		await("the end", Duration.ofSeconds(1), () -> client.count("runEnded") == 1);
		when(runs.status()).thenReturn(running(1.0), IDLE);
		Thread.sleep(500);

		assertEquals(List.of(IDLE_MESSAGE, IDLE_MESSAGE), runMessages(client), "on connect and at the end");
	}

	@Test
	void theSimulatedMachinesAreSentWithTheRunAndSampledForItsActivity() {
		FakeSession client = new FakeSession("a");
		push.connect(client.session);
		await("initial data", Duration.ofSeconds(5), () -> client.count("run") == 1);

		show(running(1.5), machines(TwinState.RUNNING));

		await("the machines", Duration.ofSeconds(1), () -> runMessages(client).stream()
				.anyMatch(m -> m.contains("\"running\":true") && m.contains("\"machines\":[{\"machineName\":"
						+ "\"SortingLine01\",\"state\":\"RUNNING\",\"stateName\":\"Running\",\"heldPackage\":"
						+ "{\"id\":4,\"colour\":\"BLUE\"},\"heatLevel\":7,\"overloadPercent\":35.0,"
						+ "\"overheatingCounter\":1}")));
		await("two simulated samples", Duration.ofSeconds(4), () -> client.sent.stream()
				.anyMatch(m -> m.contains("\"simulated\":{\"runId\":12,\"running\":[true,true]}")));
		// The live samples are the live twin's, which is idle all along.
		assertTrue(client.sent.stream().noneMatch(m -> m.contains("\"SortingLine01\",\"running\":[true")),
				String.join("\n", client.sent));

		show(IDLE, null);
		long before = client.count("activity");
		await("activity after the run", Duration.ofSeconds(3), () -> client.count("activity") >= before + 2);
		String latest = client.sent.stream().filter(m -> m.startsWith("{\"type\":\"activity\""))
				.reduce((first, second) -> second).orElseThrow();
		assertTrue(latest.contains("\"simulated\":null") && !latest.contains("\"runId\""), latest);
	}

	private static List<SimulatedMachine> machines(TwinState first) {
		return List.of(
				new SimulatedMachine("SortingLine01", first, "Running", new SimulatedMachine.HeldPackage(4,
						PackageColor.BLUE), 7, 35.0, 1),
				idle("VacuumGripper02"), idle("ConveyorBelt01"), idle("VacuumGripper01"), idle("MultiProcessing01"),
				idle("HighBay01"));
	}

	private static SimulatedMachine idle(String machine) {
		return new SimulatedMachine(machine, TwinState.IDLE, "Idle", null, 0, 0, 0);
	}

	// ---- Package tracking ---------------------------------------------------------

	@Test
	void theTrackingIsSentOnConnectAndEvery500MillisecondsWhileARunIsActive() throws InterruptedException {
		RunListener listener = listener();
		FakeSession client = new FakeSession("a");
		push.connect(client.session);
		await("initial data", Duration.ofSeconds(5), () -> client.count("tracking") == 1);
		Thread.sleep(700);
		assertEquals(List.of("{\"type\":\"tracking\",\"data\":null}"), trackingMessages(client), "without a run");

		when(runs.tracking()).thenReturn(new TrackingReport(12,
				List.of(new TrackingReport.Tracked(4, PackageColor.BLUE, "VacuumGripper01", 50.5)),
				new java.util.EnumMap<>(java.util.Map.of(PackageColor.RED, 2, PackageColor.BLUE, 3, PackageColor.WHITE,
						0)), null, 13.0));
		show(running(1.5), machines(TwinState.RUNNING));
		await("tracking of the run", Duration.ofSeconds(2), () -> client.count("tracking") >= 2);
		assertEquals("{\"type\":\"tracking\",\"data\":{\"runId\":12,\"packages\":[{\"id\":4,\"colour\":\"BLUE\","
				+ "\"machine\":\"VacuumGripper01\",\"progressPercent\":50.5}],\"packagesPerColour\":{\"RED\":2,"
				+ "\"BLUE\":3,\"WHITE\":0},\"averageLeadTimeSeconds\":null,\"realThroughput\":13.0}}",
				trackingMessages(client).get(1));
		long before = client.count("tracking");
		Thread.sleep(2_500);
		long during = client.count("tracking") - before;
		assertTrue(during >= 4 && during <= 6, during + " tracking messages in 2.5 s");

		when(runs.tracking()).thenReturn(null);
		show(IDLE, null);
		listener.runOver(12, true);
		await("the end", Duration.ofSeconds(1), () -> client.count("runEnded") == 1);
		long atTheEnd = client.count("tracking");
		Thread.sleep(1_200);
		assertEquals(atTheEnd, client.count("tracking"), "nothing more without a run");
	}

	private static List<String> trackingMessages(FakeSession client) {
		return client.sent.stream().filter(message -> message.startsWith("{\"type\":\"tracking\"")).toList();
	}

	private RunListener listener() {
		ArgumentCaptor<RunListener> listener = ArgumentCaptor.forClass(RunListener.class);
		verify(runs).addListener(listener.capture());
		return listener.getValue();
	}

	private static RunStatus running(double elapsed) {
		return new RunStatus(true, 12L, null, elapsed, 600L, 0.25, 10L, 1, 0, 0);
	}

	private static List<String> runMessages(FakeSession client) {
		return client.sent.stream().filter(message -> message.startsWith("{\"type\":\"run\",")).toList();
	}

	private void send(String signal, String value) {
		processor.process("PLC/Island 1/HighBay/HighBay01/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}
}
