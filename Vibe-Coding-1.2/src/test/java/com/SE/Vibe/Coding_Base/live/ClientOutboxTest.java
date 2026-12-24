package com.SE.Vibe.Coding_Base.live;

import static com.SE.Vibe.Coding_Base.ingestion.FakeMqttBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.springframework.web.socket.CloseStatus;

@Timeout(30)
class ClientOutboxTest {

	private static final Duration SOON = Duration.ofSeconds(5);
	private static final String ALL = "twins " + EnumSet.allOf(Machine.class);

	private final ExecutorService senders = Executors.newCachedThreadPool();
	/** Stands for the current data: every message carries the version at the time it is built. */
	private final AtomicInteger version = new AtomicInteger(1);

	/** Whether the current data has an active run. */
	private volatile boolean running = true;

	private final ClientOutbox.Messages messages = new ClientOutbox.Messages() {

		@Override
		public String liveTwins(Set<Machine> machines) {
			return "twins " + machines + " v" + version.get();
		}

		@Override
		public String activity() {
			return "activity v" + version.get();
		}

		@Override
		public ClientOutbox.RunMessage run() {
			return new ClientOutbox.RunMessage("run v" + version.get(), running);
		}

		@Override
		public ClientOutbox.RunMessage tracking() {
			return new ClientOutbox.RunMessage("tracking v" + version.get(), running);
		}

		@Override
		public String runEnded(long runId) {
			return "runEnded " + runId;
		}
	};

	@AfterEach
	void stop() {
		senders.shutdownNow();
	}

	@Test
	void aNewClientIsSentEverythingTheRunFirst() {
		FakeSession client = new FakeSession("a");

		outbox(client).wake();

		await("all sent", SOON, () -> client.sent.size() == 4);
		// The run first: it says whether what follows is what a view should show.
		assertEquals(List.of("run v1", ALL + " v1", "activity v1", "tracking v1"), client.sent);
	}

	@Test
	void sendsJustTheChangedTwinsAndNothingWithoutNews() throws InterruptedException {
		FakeSession client = new FakeSession("a");
		ClientOutbox outbox = outbox(client);
		outbox.wake();
		await("initial data", SOON, () -> client.sent.size() == 4);

		outbox.wake();
		Thread.sleep(100);
		assertEquals(4, client.sent.size());

		outbox.twinsChanged(EnumSet.of(Machine.HIGH_BAY_01, Machine.SORTING_LINE_01));
		await("change sent", SOON, () -> client.sent.size() == 5);
		assertEquals("twins [SORTING_LINE_01, HIGH_BAY_01] v1", client.sent.get(4));

		outbox.activityRecorded();
		await("activity sent", SOON, () -> client.sent.size() == 6);
		assertEquals("activity v1", client.sent.get(5));

		outbox.runProgressed();
		await("run sent", SOON, () -> client.sent.size() == 7);
		assertEquals("run v1", client.sent.get(6));
		outbox.trackingProgressed();
		await("tracking sent", SOON, () -> client.sent.size() == 8);
		assertEquals("tracking v1", client.sent.get(7));
		Thread.sleep(100);
		assertEquals(8, client.sent.size());

		// The run is over by the time of sending: that is not for a progress report to tell.
		running = false;
		outbox.runProgressed();
		outbox.trackingProgressed();
		Thread.sleep(100);
		assertEquals(8, client.sent.size());
	}

	@Test
	void theEndOfAStoredRunIsTheStatusAndThenItsId() throws InterruptedException {
		FakeSession client = new FakeSession("a");
		ClientOutbox outbox = outbox(client);
		outbox.wake();
		await("initial data", SOON, () -> client.sent.size() == 4);
		running = false;

		outbox.runOver(7L);
		await("the end", SOON, () -> client.sent.size() == 6);
		assertEquals(List.of("run v1", "runEnded 7"), client.sent.subList(4, 6));

		outbox.runOver(null);
		await("the end of a run that was not stored", SOON, () -> client.sent.size() == 7);
		Thread.sleep(100);
		assertEquals("run v1", client.sent.get(6));
		assertEquals(7, client.sent.size(), "and no ID");
	}

	@Test
	void aHeldUpClientIsSentTheLatestStatusOnceAndThenEveryEndedRun() throws InterruptedException {
		FakeSession slow = new FakeSession("slow");
		slow.block = new CountDownLatch(1);
		ClientOutbox outbox = outbox(slow);
		outbox.wake();
		assertTrue(slow.sendStarted.await(5, TimeUnit.SECONDS));

		for (int run = 1; run <= 2; run++) {
			for (int tick = 0; tick < 500; tick++) {
				version.incrementAndGet();
				outbox.runProgressed();
			}
			outbox.runOver((long) run);
		}
		slow.block.countDown();

		await("caught up", SOON, () -> slow.sent.size() == 7);
		Thread.sleep(100);
		assertEquals(List.of("run v1001", "runEnded 1", "runEnded 2"), slow.sent.subList(4, 7));
		assertEquals(7, slow.sent.size());
	}

	@Test
	void whatPilesUpForASlowClientIsMergedAndSentWithTheLatestValues() throws InterruptedException {
		FakeSession slow = new FakeSession("slow");
		slow.block = new CountDownLatch(1);
		ClientOutbox outbox = outbox(slow);
		outbox.wake();
		assertTrue(slow.sendStarted.await(5, TimeUnit.SECONDS));

		for (int i = 0; i < 1_000; i++) {
			version.incrementAndGet();
			outbox.twinsChanged(EnumSet.of(i % 2 == 0 ? Machine.HIGH_BAY_01 : Machine.CONVEYOR_BELT_01));
			outbox.activityRecorded();
		}
		slow.block.countDown();

		await("caught up", SOON, () -> slow.sent.size() == 6);
		Thread.sleep(100);
		// The blocked first message and the three that went with it, then one of each for the 2000 reports.
		assertEquals(6, slow.sent.size());
		assertEquals("twins [CONVEYOR_BELT_01, HIGH_BAY_01] v1001", slow.sent.get(4));
		assertEquals("activity v1001", slow.sent.get(5));
	}

	@Test
	void ofWhatIsDueTogetherTheRunGoesFirstAndTheEndOfARunLast() throws InterruptedException {
		FakeSession slow = new FakeSession("slow");
		slow.block = new CountDownLatch(1);
		ClientOutbox outbox = outbox(slow);
		outbox.wake();
		assertTrue(slow.sendStarted.await(5, TimeUnit.SECONDS));

		outbox.twinsChanged(EnumSet.of(Machine.HIGH_BAY_01));
		outbox.activityRecorded();
		outbox.trackingProgressed();
		outbox.runOver(7L);
		slow.block.countDown();

		await("caught up", SOON, () -> slow.sent.size() == 9);
		assertEquals(List.of("run v1", "twins [HIGH_BAY_01] v1", "activity v1", "tracking v1", "runEnded 7"),
				slow.sent.subList(4, 9));
	}

	@Test
	void neverSendsToOneClientFromTwoThreadsAtOnceAndKeepsItsOrder() {
		FakeSession client = new FakeSession("a");
		ClientOutbox outbox = outbox(client);
		List<Thread> reporters = new ArrayList<>();
		for (int t = 0; t < 4; t++) {
			reporters.add(new Thread(() -> {
				for (int i = 0; i < 2_000; i++) {
					synchronized (version) {
						version.incrementAndGet();
						outbox.activityRecorded();
					}
				}
			}));
		}
		reporters.forEach(Thread::start);
		reporters.forEach(thread -> {
			try {
				thread.join();
			}
			catch (InterruptedException e) {
				throw new IllegalStateException(e);
			}
		});

		await("the last version is sent", SOON,
				() -> !client.sent.isEmpty() && client.sent.get(client.sent.size() - 1).equals("activity v8001"));
		assertEquals(1, client.mostConcurrentSends);
		List<Integer> versions = client.sent.stream().filter(m -> m.startsWith("activity"))
				.map(m -> Integer.parseInt(m.substring("activity v".length()))).toList();
		assertEquals(versions.stream().sorted().toList(), versions, "never an older value after a newer one");
	}

	@Test
	void aBlockedClientDoesNotDelayAnother() throws InterruptedException {
		FakeSession blocked = new FakeSession("blocked");
		blocked.block = new CountDownLatch(1);
		FakeSession healthy = new FakeSession("healthy");
		ClientOutbox blockedOutbox = outbox(blocked);
		ClientOutbox healthyOutbox = outbox(healthy);
		blockedOutbox.wake();
		assertTrue(blocked.sendStarted.await(5, TimeUnit.SECONDS));

		healthyOutbox.wake();
		await("initial data of the healthy client", Duration.ofSeconds(1), () -> healthy.sent.size() == 4);
		// Both keep getting news while one of them is stuck.
		for (int round = 1; round <= 20; round++) {
			int before = healthy.sent.size();
			blockedOutbox.activityRecorded();
			healthyOutbox.twinsChanged(EnumSet.of(Machine.HIGH_BAY_01));
			await("round " + round + " reaches the healthy client", Duration.ofSeconds(1),
					() -> healthy.sent.size() == before + 1);
		}

		assertEquals(List.of(), blocked.sent);
		blocked.block.countDown();
	}

	@Test
	void aFailedSendClosesTheSessionAndStopsSending() throws InterruptedException {
		FakeSession broken = new FakeSession("broken");
		broken.failSends = true;
		ClientOutbox outbox = outbox(broken);

		outbox.wake();

		await("closed", SOON, () -> !broken.closes.isEmpty());
		assertEquals(List.of(CloseStatus.SESSION_NOT_RELIABLE), broken.closes);
		broken.failSends = false;
		outbox.activityRecorded();
		Thread.sleep(100);
		assertEquals(List.of(), broken.sent);
	}

	@Test
	void nothingIsSentAfterTheClientIsDiscarded() throws InterruptedException {
		FakeSession client = new FakeSession("a");
		ClientOutbox outbox = outbox(client);

		outbox.discard();
		outbox.wake();
		outbox.activityRecorded();
		Thread.sleep(100);

		assertEquals(List.of(), client.sent);
	}

	private ClientOutbox outbox(FakeSession client) {
		return new ClientOutbox(client.session, messages, senders);
	}
}
