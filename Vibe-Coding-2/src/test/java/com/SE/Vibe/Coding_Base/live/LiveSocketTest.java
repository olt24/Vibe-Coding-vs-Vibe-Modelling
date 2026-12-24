package com.SE.Vibe.Coding_Base.live;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.doAnswer;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.WebSocket;
import java.nio.charset.StandardCharsets;
import java.sql.SQLException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CompletionException;
import java.util.concurrent.CompletionStage;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicLong;
import java.util.function.BooleanSupplier;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.persistence.RunRepository;
import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.SpyBean;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.test.annotation.DirtiesContext;

/** {@code /ws} of the running application, seen by a real WebSocket client. */
// The tests change twins and counts. A setting of its own keeps other test classes from sharing
// the application, and every test gets a fresh one.
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = "ftdt.test.context=live-socket")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class LiveSocketTest {

	private record Received(long at, JsonNode message) {

		String type() {
			return message.get("type").textValue();
		}

		JsonNode data() {
			return message.get("data");
		}
	}

	/** A connected client that keeps everything it receives. */
	private static final class Client implements WebSocket.Listener {

		final List<Received> received = new CopyOnWriteArrayList<>();
		private final StringBuilder text = new StringBuilder();
		private final ObjectMapper json = new ObjectMapper();
		volatile boolean closed;
		WebSocket socket;

		@Override
		public CompletionStage<?> onText(WebSocket webSocket, CharSequence data, boolean last) {
			text.append(data);
			if (last) {
				try {
					received.add(new Received(System.nanoTime(), json.readTree(text.toString())));
				} catch (Exception failure) {
					throw new AssertionError(failure);
				}
				text.setLength(0);
			}
			webSocket.request(1);
			return null;
		}

		@Override
		public CompletionStage<?> onClose(WebSocket webSocket, int statusCode, String reason) {
			closed = true;
			return null;
		}

		List<Received> ofType(String type) {
			return received.stream().filter(message -> message.type().equals(type)).toList();
		}
	}

	@LocalServerPort
	private int port;

	@Autowired
	private MessageProcessor processor;

	@Autowired
	private LiveTwinStore twins;

	@Autowired
	private LivePush push;

	@Autowired
	private TestRestTemplate http;

	/** The real repository, which a test can make fail. */
	@SpyBean
	private RunRepository runs;

	private final List<Client> clients = new ArrayList<>();

	@AfterEach
	void disconnect() {
		clients.forEach(client -> client.socket.abort());
	}

	private Client connect(String... origin) {
		Client client = new Client();
		WebSocket.Builder builder = HttpClient.newHttpClient().newWebSocketBuilder();
		if (origin.length > 0) {
			builder.header("Origin", origin[0]);
		}
		client.socket = builder.buildAsync(URI.create("ws://localhost:" + port + "/ws"), client).join();
		clients.add(client);
		return client;
	}

	/** Connects and waits for the full data, so that later messages are updates. */
	private Client connectAndSettle() throws InterruptedException {
		Client client = connect();
		await(() -> !client.ofType("liveTwins").isEmpty() && !client.ofType("activity").isEmpty()
				&& !client.ofType("run").isEmpty() && !client.ofType("tracking").isEmpty());
		return client;
	}

	@Test
	void sendsAllTwinsAsTheApiShowsThemAndAllActivityOnConnect() throws Exception {
		send("SortingLine01", "command", "\"<Color.BLUE: 2>\"");
		Thread.sleep(300);

		Client client = connectAndSettle();

		JsonNode api = new ObjectMapper().readTree(http.getForObject("/api/twins", String.class));
		assertThat(client.ofType("liveTwins").get(0).data()).isEqualTo(api);
		JsonNode activity = client.ofType("activity").get(0).data();
		assertThat(activity.findValuesAsText("machineName")).containsExactly("SortingLine01", "VacuumGripper02",
				"ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01");
		assertThat(activity).allSatisfy(machine -> assertThat(machine.get("samples").isArray()).isTrue());
		assertThat(client.received.get(0).message().fieldNames()).toIterable().containsExactly("type", "data");
	}

	@Test
	void sendsAChangedTwinAloneWithinASecond() throws Exception {
		Client client = connectAndSettle();
		int before = client.ofType("liveTwins").size();
		long sentAt = System.nanoTime();

		send("HighBay01", "highbaySensHorizontalEncoderCounter", "1234");

		await(() -> client.ofType("liveTwins").size() > before);
		Received update = client.ofType("liveTwins").get(before);
		assertThat(update.at() - sentAt).isLessThan(TimeUnit.SECONDS.toNanos(1));
		assertThat(update.data()).hasSize(1);
		assertThat(update.data().get(0).get("machineName").textValue()).isEqualTo("HighBay01");
		assertThat(update.data().get(0).get("attributes").get("horizontal").asLong()).isEqualTo(1234);
	}

	@Test
	void sendsAtMostOneUpdateEvery200MillisecondsEndingWithTheFinalValueAndNeverGoingBack() throws Exception {
		Client client = connectAndSettle();
		int before = client.ofType("liveTwins").size();
		long started = System.nanoTime();
		long value = 0;
		while (System.nanoTime() - started < TimeUnit.SECONDS.toNanos(2)) {
			send("HighBay01", "highbaySensHorizontalEncoderCounter", Long.toString(++value));
			Thread.sleep(3);
		}
		long finalValue = value;

		await(() -> lastHorizontal(client) == finalValue);
		Thread.sleep(500);

		List<Received> updates = client.ofType("liveTwins").subList(before, client.ofType("liveTwins").size());
		long span = updates.get(updates.size() - 1).at() - updates.get(0).at();
		// One message per interval at most; one more for messages that arrive close together.
		assertThat((long) updates.size()).isLessThanOrEqualTo(TimeUnit.NANOSECONDS.toMillis(span) / 200 + 2)
				.isGreaterThan(3);
		assertThat(updates).extracting(update -> update.data().get(0).get("attributes").get("horizontal").asLong())
				.isSorted()
				.endsWith(finalValue);
		assertThat(value).isGreaterThan(updates.size() * 5L);
	}

	@Test
	void sendsNothingAboutAMessageThatOnlyMovesTheTimestamp() throws Exception {
		Client client = connectAndSettle();
		int before = client.ofType("liveTwins").size();

		send("HighBay01", "highbaySensHorizontalEncoderCounter", "0");
		Thread.sleep(700);

		assertThat(twins.get(Machine.HIGH_BAY_01).timestamp()).isNotNull();
		assertThat(client.ofType("liveTwins")).hasSize(before);
	}

	@Test
	void sendsActivityEverySecondWithTheRunningStateAsSample() throws Exception {
		Client client = connectAndSettle();
		send("ConveyorBelt01", "isExecuting", "true");
		int before = client.ofType("activity").size();

		await(() -> client.ofType("activity").size() >= before + 4);

		List<Received> activity = client.ofType("activity").subList(before, before + 4);
		for (int i = 1; i < activity.size(); i++) {
			assertThat(TimeUnit.NANOSECONDS.toMillis(activity.get(i).at() - activity.get(i - 1).at()))
					.isBetween(700L, 1_300L);
		}
		JsonNode samples = activity.get(3).data().get(2).get("samples");
		assertThat(samples.get(samples.size() - 1).booleanValue()).isTrue();
		assertThat(samples.get(samples.size() - 2).booleanValue()).isTrue();
		JsonNode idle = activity.get(3).data().get(0).get("samples");
		assertThat(idle.get(idle.size() - 1).booleanValue()).isFalse();
	}

	@Test
	void samplesWhileNoClientIsConnected() throws Exception {
		Thread.sleep(3_300);

		Client client = connectAndSettle();

		assertThat(client.ofType("activity").get(0).data().get(0).get("samples").size()).isBetween(3, 6);
	}

	@Test
	void acceptsItsOwnOriginAndRefusesAForeignOne() throws Exception {
		Client own = connect("http://localhost:" + port);
		await(() -> !own.ofType("liveTwins").isEmpty());

		assertThatThrownBy(() -> connect("http://other-site.example"))
				.isInstanceOf(CompletionException.class);
	}

	@Test
	void ignoresWhatAClientSends() throws Exception {
		Client client = connectAndSettle();
		var before = twins.all();

		client.socket.sendText("{\"type\":\"liveTwins\",\"data\":[]}", true).join();
		client.socket.sendText("not json", true).join();
		int activities = client.ofType("activity").size();
		await(() -> client.ofType("activity").size() > activities + 1);

		assertThat(twins.all()).isEqualTo(before);
		assertThat(client.closed).isFalse();
	}

	@Test
	void keepsIngestingAfterAllClientsHaveGone() throws Exception {
		Client first = connectAndSettle();
		Client second = connectAndSettle();
		first.socket.sendClose(WebSocket.NORMAL_CLOSURE, "done").join();
		second.socket.abort();
		await(() -> push.clientCount() == 0);

		send("ConveyorBelt01", "isExecuting", "true");

		assertThat(twins.get(Machine.CONVEYOR_BELT_01).state()).isEqualTo(TwinState.RUNNING);
		assertThat(processor.counts().applied()).isEqualTo(1);
	}

	@Test
	void sendsTheRunAsTheApiShowsItOnConnectAndNoMoreWithoutARun() throws Exception {
		Client client = connectAndSettle();

		assertThat(client.ofType("run").get(0).data()).isEqualTo(apiRun());
		assertThat(client.ofType("run").get(0).data().get("running").booleanValue()).isFalse();
		Thread.sleep(700);
		assertThat(client.ofType("run")).hasSize(1);
		assertThat(client.ofType("runEnded")).isEmpty();
	}

	@Test
	void sendsProgressAtMostEvery200MillisecondsThenTheEndAndThenThatItEnded() throws Exception {
		Client client = connectAndSettle();
		long runId = startRun(60, 10);
		await(() -> client.ofType("run").size() >= 8);

		List<Received> progress = client.ofType("run").subList(1, 8);
		assertThat(progress).allSatisfy(update -> {
			assertThat(update.data().get("running").booleanValue()).isTrue();
			assertThat(update.data().get("runId").longValue()).isEqualTo(runId);
		});
		List<Double> elapsed = progress.stream()
				.map(update -> update.data().get("elapsedSimulatedSeconds").doubleValue())
				.toList();
		assertThat(elapsed).isSorted();
		assertThat(elapsed.get(6)).isGreaterThan(elapsed.get(0));
		long span = progress.get(6).at() - progress.get(0).at();
		// Six intervals of 200 ms; one may seem shorter when a message is slow to arrive.
		assertThat(TimeUnit.NANOSECONDS.toMillis(span)).isBetween(1_000L, 3_000L);

		// A client that comes during the run gets it at once, with the API's fields.
		Client late = connectAndSettle();
		JsonNode first = late.ofType("run").get(0).data();
		JsonNode api = apiRun();
		assertThat(first.fieldNames()).toIterable().containsExactlyElementsOf(() -> api.fieldNames());
		assertThat(first.get("parameters")).isEqualTo(api.get("parameters"));
		assertThat(first.get("running").booleanValue()).isTrue();
		assertThat(client.ofType("runEnded")).isEmpty();

		assertThat(http.postForEntity("/api/simulation/stop", null, String.class).getStatusCode())
				.isEqualTo(HttpStatus.OK);

		for (Client each : List.of(client, late)) {
			await(() -> !each.ofType("runEnded").isEmpty());
		}
		Thread.sleep(700);
		for (Client each : List.of(client, late)) {
			assertThat(each.ofType("runEnded")).singleElement().satisfies(
					ended -> assertThat(ended.data()).isEqualTo(json("{\"runId\": " + runId + "}")));
			List<Received> all = runMessages(each);
			// The end is shown before it is announced, and nothing about the run follows.
			Received end = all.get(all.size() - 2);
			assertThat(end.type()).isEqualTo("run");
			assertThat(end.data()).isEqualTo(apiRun());
			assertThat(end.data().get("running").booleanValue()).isFalse();
			assertThat(all.get(all.size() - 1).type()).isEqualTo("runEnded");
		}
	}

	@Test
	void tellsOfARunThatIsShorterThanAnInterval() throws Exception {
		Client client = connectAndSettle();

		// A minute at 500 times real time: 120 ms. Several, so that some fall between two ticks.
		for (int i = 1; i <= 3; i++) {
			int expected = i;
			long runId = startRun(1, 500);
			await(() -> client.ofType("runEnded").size() == expected);

			List<Received> all = runMessages(client);
			JsonNode end = all.get(all.size() - 2).data();
			assertThat(end.get("runId").longValue()).isEqualTo(runId);
			assertThat(end.get("running").booleanValue()).isFalse();
			assertThat(end.get("elapsedSimulatedSeconds").doubleValue()).isEqualTo(60);
		}
	}

	@Test
	void saysThatARunIsActiveUntilItsEndIsStored() throws Exception {
		AtomicBoolean failing = new AtomicBoolean(true);
		AtomicLong storedAt = new AtomicLong();
		doAnswer(call -> {
			if (failing.get()) {
				throw new SQLException("disk full");
			}
			call.callRealMethod();
			storedAt.set(System.nanoTime());
			return null;
		}).when(runs).complete(anyLong(), any(), anyLong(), any(), any());
		Client client = connectAndSettle();
		startRun(1, 500);

		// Over a second after the simulation has ended, with a failed attempt each second.
		Thread.sleep(1_500);

		List<Received> meanwhile = client.ofType("run");
		assertThat(meanwhile.get(meanwhile.size() - 1).data().get("running").booleanValue()).isTrue();
		assertThat(meanwhile.get(meanwhile.size() - 1).data().get("percentDone").doubleValue()).isEqualTo(100);
		assertThat(client.ofType("runEnded")).isEmpty();
		failing.set(false);

		await(() -> !client.ofType("runEnded").isEmpty());
		assertThat(storedAt.get()).isPositive();
		assertThat(client.ofType("runEnded").get(0).at()).isGreaterThan(storedAt.get());
		List<Received> all = runMessages(client);
		assertThat(all.get(all.size() - 2).data().get("running").booleanValue()).isFalse();
	}

	@Test
	void sendsTheRunBeforeTheTwinsAndTheActivityOnConnect() throws Exception {
		assertThat(connectAndSettle().received.get(0).type()).isEqualTo("run");

		startRun(60, 1);
		Client during = connectAndSettle();

		assertThat(during.received.get(0).type()).isEqualTo("run");
		assertThat(during.received.get(0).data().get("running").booleanValue()).isTrue();
		assertThat(during.received.get(0).data().get("machines")).hasSize(6);
	}

	@Test
	void sendsTheActivityOfTheSimulatedTwinsDuringARunAndThatOfTheLiveTwinsAfterIt() throws Exception {
		// The live conveyor belt runs and the live sorting line does not. In the first
		// seconds of a run at s = 1 it is the other way round in the simulation.
		send("ConveyorBelt01", "isExecuting", "true");
		Client client = connectAndSettle();
		assertThat(client.ofType("activity")).allSatisfy(
				message -> assertThat(message.data().get(0).get("runId").isNull()).isTrue());

		apiRun();
		// Started just after a sample: the next is then a second away, and what comes
		// well before it was sent because the run started.
		Received sample = nextActivity(client);
		long first = startRun(60, 1);

		await(() -> !activitiesOfRun(client, first).isEmpty());
		Received atStart = activitiesOfRun(client, first).get(0);
		assertThat(atStart.at() - sample.at()).isLessThan(TimeUnit.MILLISECONDS.toNanos(800));
		assertThat(atStart.data().get(0).get("samples")).as("before the first sample of the run").isEmpty();
		await(() -> samples(lastActivity(client), 0).size() >= 3);
		Received during = lastActivity(client);
		assertThat(during.data()).allSatisfy(
				machine -> assertThat(machine.get("runId").longValue()).isEqualTo(first));
		assertThat(samples(during, 0)).as("simulated sorting line").containsOnly(true);
		assertThat(samples(during, 2)).as("simulated conveyor belt").containsOnly(false);

		Received lastSample = nextActivity(client);
		http.postForEntity("/api/simulation/stop", null, String.class);

		await(() -> lastActivity(client).data().get(0).get("runId").isNull());
		Received after = lastActivity(client);
		assertThat(after.at() - lastSample.at()).isLessThan(TimeUnit.MILLISECONDS.toNanos(800));
		List<Boolean> liveConveyor = samples(after, 2);
		// Sampled throughout the run too.
		assertThat(liveConveyor.size()).isGreaterThanOrEqualTo(3);
		assertThat(liveConveyor.subList(liveConveyor.size() - 3, liveConveyor.size())).containsOnly(true);
		assertThat(samples(after, 0)).containsOnly(false);

		long second = startRun(60, 1);

		await(() -> !activitiesOfRun(client, second).isEmpty());
		assertThat(samples(activitiesOfRun(client, second).get(0), 0).size())
				.as("none of the earlier run").isLessThanOrEqualTo(1);
		// Nothing but the samples of one kind after the other.
		assertThat(client.ofType("activity")).extracting(message -> message.data().get(0).get("runId").asText())
				.containsSubsequence("null", Long.toString(first), "null", Long.toString(second))
				.isSubsetOf("null", Long.toString(first), Long.toString(second));
	}

	@Test
	void sendsTrackingOnConnectAndNoMoreWithoutARun() throws Exception {
		Client client = connectAndSettle();

		assertThat(client.ofType("tracking").get(0).data()).isEqualTo(json("""
				{"runId":null,"generatedPackages":0,"packagesPerColour":{"RED":0,"BLUE":0,"WHITE":0},
				 "averageLeadTimeSeconds":null,"realThroughputPerHour":null,"packages":[]}"""));
		Thread.sleep(1_300);
		assertThat(client.ofType("tracking")).hasSize(1);
	}

	@Test
	void sendsTrackingEvery500MillisecondsDuringARunAndNoneAfterIt() throws Exception {
		Client client = connectAndSettle();
		// Ten hours with a package a minute, at 500 times real time.
		long runId = startRun(600, 500);
		await(() -> client.ofType("tracking").size() >= 7);

		List<Received> updates = client.ofType("tracking").subList(1, 7);
		long span = updates.get(5).at() - updates.get(0).at();
		// Five intervals of 500 ms.
		assertThat(TimeUnit.NANOSECONDS.toMillis(span)).isBetween(2_200L, 3_500L);
		assertThat(updates).allSatisfy(update -> {
			JsonNode data = update.data();
			assertThat(data.get("runId").longValue()).isEqualTo(runId);
			assertThat(data.get("packages").size()).isBetween(1, 100);
			int generated = data.get("generatedPackages").intValue();
			assertThat(data.get("packages").get(0).get("id").intValue()).isEqualTo(generated - 1);
			assertThat(data.get("packages").get(0).fieldNames()).toIterable()
					.containsExactly("id", "colour", "machine", "progressPercent");
		});
		Client late = connectAndSettle();
		assertThat(late.ofType("tracking").get(0).data().get("runId").longValue()).isEqualTo(runId);

		http.postForEntity("/api/simulation/stop", null, String.class);
		await(() -> !client.ofType("runEnded").isEmpty());
		// One may have been on its way.
		Thread.sleep(200);
		int afterEnd = client.ofType("tracking").size();
		Thread.sleep(1_300);

		assertThat(client.ofType("tracking")).hasSize(afterEnd);
	}

	private static Received nextActivity(Client client) throws InterruptedException {
		int before = client.ofType("activity").size();
		await(() -> client.ofType("activity").size() > before);
		return client.ofType("activity").get(before);
	}

	private static Received lastActivity(Client client) {
		List<Received> activity = client.ofType("activity");
		return activity.get(activity.size() - 1);
	}

	private static List<Received> activitiesOfRun(Client client, long runId) {
		return client.ofType("activity").stream()
				.filter(message -> message.data().get(0).get("runId").asLong() == runId)
				.toList();
	}

	private static List<Boolean> samples(Received activity, int machine) {
		List<Boolean> samples = new ArrayList<>();
		activity.data().get(machine).get("samples").forEach(sample -> samples.add(sample.booleanValue()));
		return samples;
	}

	private long startRun(int minutes, int speed) {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		String body = """
				{"simulationDays": 0, "simulationHours": 0, "simulationMinutes": %d, "speedMultiplier": %d,
				 "packageGenerationInterval": 1.0, "machinePowerMultipliers": {"SortingLine01": 1.0,
				 "VacuumGripper02": 1.0, "ConveyorBelt01": 1.0, "VacuumGripper01": 1.0, "MultiProcessing01": 1.0,
				 "HighBay01": 1.0}}""".formatted(minutes, speed);
		ResponseEntity<String> response =
				http.postForEntity("/api/simulation/start", new HttpEntity<>(body, headers), String.class);
		assertThat(response.getStatusCode()).isEqualTo(HttpStatus.CREATED);
		return json(response.getBody()).get("runId").longValue();
	}

	private JsonNode apiRun() {
		return json(http.getForObject("/api/simulation", String.class));
	}

	private static JsonNode json(String text) {
		try {
			return new ObjectMapper().readTree(text);
		} catch (JsonProcessingException failure) {
			throw new AssertionError(failure);
		}
	}

	/** The messages about runs, in the order they came. */
	private static List<Received> runMessages(Client client) {
		return client.received.stream().filter(message -> message.type().startsWith("run")).toList();
	}

	private void send(String machine, String signal, String value) {
		processor.process("PLC/Island 1/Type/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}

	private static long lastHorizontal(Client client) {
		List<Received> updates = client.ofType("liveTwins");
		JsonNode last = updates.get(updates.size() - 1).data();
		return last.size() == 1 ? last.get(0).get("attributes").get("horizontal").asLong() : -1;
	}

	private static void await(BooleanSupplier condition) throws InterruptedException {
		Instant deadline = Instant.now().plusSeconds(15);
		while (!condition.getAsBoolean()) {
			assertThat(Instant.now()).as("timed out").isBefore(deadline);
			Thread.sleep(10);
		}
	}
}
