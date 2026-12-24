package com.SE.Vibe.Coding_Base.live;

import static com.SE.Vibe.Coding_Base.ingestion.FakeBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;

import java.time.Duration;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;

import com.SE.Vibe.Coding_Base.simulation.run.RunStatus;
import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

class ClientChannelTest {

	private final ExecutorService senders = Executors.newCachedThreadPool();
	private final FakeClient client = new FakeClient();
	private final AtomicInteger version = new AtomicInteger();
	private final AtomicInteger sendersStarted = new AtomicInteger();
	private final List<ClientChannel> failed = new CopyOnWriteArrayList<>();

	/** What there is to track; null if nothing. */
	private volatile String tracked;

	/** A message names the machines and the version of the values at the time it is made. */
	private final ClientChannel.Content content = new ClientChannel.Content() {

		@Override
		public String liveTwins(Set<Machine> machines) {
			return "twins " + machines + " v" + version.get();
		}

		@Override
		public String activity() {
			return "activity v" + version.get();
		}

		@Override
		public String run(RunStatus status) {
			return (status.running() ? "running " : "ended ") + status.runId() + " at " + status.generatedPackages();
		}

		@Override
		public String runEnded(long runId) {
			return "runEnded " + runId;
		}

		@Override
		public String tracking() {
			return tracked == null ? null : tracked + " v" + version.get();
		}
	};

	private final ClientChannel channel = new ClientChannel(client.session, content, task -> {
		sendersStarted.incrementAndGet();
		senders.execute(task);
	}, 5_000, 1 << 20, failed::add);

	@AfterEach
	void stop() {
		client.resume();
		senders.shutdownNow();
	}

	@Test
	void aNewClientGetsAllTwinsAndThenTheActivity() {
		channel.offerEverything(null);

		await("two messages", () -> client.received.size() == 2);

		assertEquals(List.of("twins " + EnumSet.allOf(Machine.class) + " v0", "activity v0"), client.received);
	}

	@Test
	void trackingIsMadeWhenSentAndNotAtAllWhenThereIsNone() {
		channel.offerTracking();
		channel.offerActivity();
		await("the activity", () -> client.received.size() == 1);
		assertEquals(List.of("activity v0"), client.received);

		tracked = "tracking";
		client.stall();
		channel.offerActivity();
		await("the stalled send", client::isSending);
		for (int i = 1; i <= 5; i++) {
			version.set(i);
			channel.offerTracking();
		}
		client.resume();

		await("the tracking", () -> client.received.size() == 3);
		assertEquals(List.of("activity v0", "activity v0", "tracking v5"), client.received);
	}

	@Test
	void offeringNothingSendsNothing() throws InterruptedException {
		channel.offerTwins(Set.of());
		Thread.sleep(100);

		assertEquals(0, sendersStarted.get());
		assertEquals(List.of(), client.received);
	}

	@Test
	void whileAClientAcceptsNothingUpdatesCollapseIntoTheLatestValues() {
		client.stall();
		channel.offerTwins(EnumSet.of(Machine.HIGH_BAY_01));
		await("the first send", client::isSending);

		// None of this may block, queue up messages or start another sender.
		assertTimeoutPreemptively(Duration.ofSeconds(2), () -> {
			for (int i = 1; i <= 10_000; i++) {
				version.set(i);
				channel.offerTwins(EnumSet.of(i % 2 == 0 ? Machine.HIGH_BAY_01 : Machine.CONVEYOR_BELT_01));
				channel.offerActivity();
			}
		});
		assertEquals(1, sendersStarted.get());
		client.resume();

		await("the collapsed updates", () -> client.received.size() == 3);
		// The first message was made before the send blocked; everything later became these two.
		assertEquals(List.of("twins [HIGH_BAY_01] v0", "twins [CONVEYOR_BELT_01, HIGH_BAY_01] v10000",
				"activity v10000"), client.received);
		assertEquals(1, client.concurrentSends.get());
	}

	@Test
	void offersAfterTheSenderFinishedStartANewOne() {
		channel.offerActivity();
		await("the first", () -> client.received.size() == 1);
		version.set(1);

		channel.offerActivity();

		await("the second", () -> client.received.size() == 2);
		assertEquals(List.of("activity v0", "activity v1"), client.received);
	}

	@Test
	void aFailedSendReportsTheChannelAndSendsNothingMore() throws InterruptedException {
		client.breakConnection();

		channel.offerEverything(null);
		await("the failure", () -> failed.size() == 1);
		channel.offerActivity();
		Thread.sleep(100);

		assertEquals(List.of(channel), failed);
		assertEquals(1, sendersStarted.get());
	}

	@Test
	void aStoppedChannelSendsNothing() throws InterruptedException {
		channel.stop();

		channel.offerEverything(null);
		Thread.sleep(100);

		assertEquals(List.of(), client.received);
	}

	@Test
	void tellsHowLongTheCurrentSendHasTaken() throws InterruptedException {
		assertEquals(0, channel.currentSendMillis());
		client.stall();
		channel.offerActivity();
		await("the send", client::isSending);
		Thread.sleep(300);

		assertEquals(true, channel.currentSendMillis() >= 250, channel.currentSendMillis() + " ms");
		client.resume();
		await("the end of the send", () -> channel.currentSendMillis() == 0);
	}
}
