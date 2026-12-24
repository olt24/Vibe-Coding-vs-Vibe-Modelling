package com.SE.Vibe.Coding_Base.live;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;
import java.util.function.BooleanSupplier;

import com.SE.Vibe.Coding_Base.twin.Machine;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

class ClientOutboxTest {

	private final ExecutorService senders = Executors.newCachedThreadPool();
	private final AtomicLong value = new AtomicLong();
	private final AtomicInteger built = new AtomicInteger();
	private final List<Exception> failures = new CopyOnWriteArrayList<>();

	/** A message names its twins and the value at the moment it was built. */
	private final ClientOutbox.Messages messages = new ClientOutbox.Messages() {
		@Override
		public String liveTwins(Set<Machine> machines) {
			built.incrementAndGet();
			return "twins " + machines + " " + value.get();
		}

		@Override
		public String activity() {
			built.incrementAndGet();
			return "activity";
		}

		@Override
		public String run() {
			built.incrementAndGet();
			return "run " + value.get();
		}

		@Override
		public String tracking() {
			built.incrementAndGet();
			return "tracking " + value.get();
		}

		@Override
		public String runEnded(long runId) {
			built.incrementAndGet();
			return "ended " + runId;
		}
	};

	@AfterEach
	void stop() {
		senders.shutdownNow();
	}

	private ClientOutbox outbox(ClientOutbox.Transport transport) {
		return new ClientOutbox(messages, transport, senders, failures::add);
	}

	@Test
	void sendsEverythingToANewClient() throws InterruptedException {
		List<String> sent = new CopyOnWriteArrayList<>();

		outbox(sent::add).everythingMissing();

		await(() -> sent.size() == 4);
		assertThat(sent).containsExactly("run 0", "twins " + EnumSet.allOf(Machine.class) + " 0", "activity",
				"tracking 0");
	}

	@Test
	void keepsOneTrackingMessageWhileASendLastsAndSendsItBeforeTheEnds() throws InterruptedException {
		List<String> sent = new CopyOnWriteArrayList<>();
		CountDownLatch release = new CountDownLatch(1);
		CountDownLatch sending = new CountDownLatch(1);
		ClientOutbox outbox = outbox(message -> {
			sending.countDown();
			awaitQuietly(release);
			sent.add(message);
		});
		outbox.trackingChanged();
		assertThat(sending.await(5, TimeUnit.SECONDS)).isTrue();

		for (int i = 1; i <= 1_000; i++) {
			value.set(i);
			outbox.trackingChanged();
		}
		outbox.runChanged(List.of(1L));
		assertThat(built).hasValue(1);
		release.countDown();

		await(() -> sent.size() == 4);
		Thread.sleep(100);
		assertThat(sent).containsExactly("tracking 0", "run 1000", "tracking 1000", "ended 1");
	}

	@Test
	void keepsOneRunMessageButEveryEndWhileASendLasts() throws InterruptedException {
		List<String> sent = new CopyOnWriteArrayList<>();
		CountDownLatch release = new CountDownLatch(1);
		CountDownLatch sending = new CountDownLatch(1);
		ClientOutbox outbox = outbox(message -> {
			sending.countDown();
			awaitQuietly(release);
			sent.add(message);
		});
		outbox.runChanged(List.of());
		assertThat(sending.await(5, TimeUnit.SECONDS)).isTrue();

		value.set(1);
		outbox.runChanged(List.of(1L));
		outbox.activityChanged();
		outbox.twinsChanged(Set.of(Machine.HIGH_BAY_01));
		value.set(2);
		outbox.runChanged(List.of(2L, 3L));
		outbox.runChanged(List.of());
		assertThat(built).hasValue(1);
		release.countDown();

		await(() -> sent.size() == 7);
		Thread.sleep(100);
		assertThat(sent).containsExactly("run 0", "run 2", "twins [HIGH_BAY_01] 2", "activity", "ended 1",
				"ended 2", "ended 3");
	}

	@Test
	void whileASendLastsItKeepsOnlyWhatIsMissingAndThenSendsTheLatestValues() throws InterruptedException {
		List<String> sent = new CopyOnWriteArrayList<>();
		CountDownLatch release = new CountDownLatch(1);
		CountDownLatch sending = new CountDownLatch(1);
		AtomicInteger atOnce = new AtomicInteger();
		AtomicInteger most = new AtomicInteger();
		ClientOutbox outbox = outbox(message -> {
			most.accumulateAndGet(atOnce.incrementAndGet(), Math::max);
			sending.countDown();
			awaitQuietly(release);
			sent.add(message);
			atOnce.decrementAndGet();
		});
		outbox.twinsChanged(Set.of(Machine.HIGH_BAY_01));
		assertThat(sending.await(5, TimeUnit.SECONDS)).isTrue();

		for (int i = 1; i <= 10_000; i++) {
			value.set(i);
			outbox.twinsChanged(Set.of(i % 2 == 0 ? Machine.HIGH_BAY_01 : Machine.CONVEYOR_BELT_01));
			outbox.activityChanged();
		}
		// Nothing was built or queued for all these changes.
		assertThat(built).hasValue(1);
		release.countDown();

		await(() -> sent.size() == 3);
		assertThat(sent).containsExactly("twins [HIGH_BAY_01] 0",
				"twins [CONVEYOR_BELT_01, HIGH_BAY_01] 10000", "activity");
		assertThat(most).hasValue(1);
	}

	@Test
	void neverSendsAnOlderValueAfterANewerOne() throws InterruptedException {
		List<Long> sent = new CopyOnWriteArrayList<>();
		ClientOutbox outbox = outbox(message -> sent.add(Long.parseLong(message.substring(message.lastIndexOf(' ') + 1))));
		ExecutorService markers = Executors.newFixedThreadPool(4);

		for (int i = 0; i < 20_000; i++) {
			markers.execute(() -> {
				value.incrementAndGet();
				outbox.twinsChanged(Set.of(Machine.HIGH_BAY_01));
			});
		}
		markers.shutdown();
		assertThat(markers.awaitTermination(30, TimeUnit.SECONDS)).isTrue();

		await(() -> !sent.isEmpty() && sent.get(sent.size() - 1) == 20_000);
		assertThat(sent).isSorted();
	}

	@Test
	void aClientThatDoesNotReadDelaysNeitherAnotherClientNorTheMarkingThread() throws InterruptedException {
		CountDownLatch never = new CountDownLatch(1);
		ClientOutbox stalled = outbox(message -> awaitQuietly(never));
		List<String> received = new CopyOnWriteArrayList<>();
		ClientOutbox healthy = outbox(received::add);
		stalled.everythingMissing();
		long started = System.nanoTime();

		List<Long> delays = new ArrayList<>();
		for (int i = 1; i <= 50; i++) {
			value.set(i);
			long marked = System.nanoTime();
			stalled.twinsChanged(Set.of(Machine.HIGH_BAY_01));
			healthy.twinsChanged(Set.of(Machine.HIGH_BAY_01));
			delays.add(System.nanoTime() - marked);
			String expected = "twins [HIGH_BAY_01] " + i;
			await(() -> received.contains(expected));
		}

		assertThat(delays).allMatch(delay -> delay < TimeUnit.MILLISECONDS.toNanos(500));
		assertThat(System.nanoTime() - started).isLessThan(TimeUnit.SECONDS.toNanos(5));
	}

	@Test
	void reportsAFailedSendOnceAndSendsNothingMore() throws InterruptedException {
		AtomicInteger attempts = new AtomicInteger();
		ClientOutbox outbox = outbox(message -> {
			attempts.incrementAndGet();
			throw new IOException("gone");
		});

		outbox.everythingMissing();
		await(() -> !failures.isEmpty());
		outbox.activityChanged();
		Thread.sleep(200);

		assertThat(failures).hasSize(1);
		assertThat(attempts).hasValue(1);
	}

	@Test
	void aClosedOutboxSendsNothing() throws InterruptedException {
		List<String> sent = new CopyOnWriteArrayList<>();
		ClientOutbox outbox = outbox(sent::add);

		outbox.close();
		outbox.everythingMissing();
		Thread.sleep(200);

		assertThat(sent).isEmpty();
	}

	private static void awaitQuietly(CountDownLatch latch) {
		try {
			latch.await();
		} catch (InterruptedException interrupted) {
			Thread.currentThread().interrupt();
		}
	}

	private static void await(BooleanSupplier condition) throws InterruptedException {
		Instant deadline = Instant.now().plusSeconds(10);
		while (!condition.getAsBoolean()) {
			assertThat(Instant.now()).as("timed out").isBefore(deadline);
			Thread.sleep(2);
		}
	}
}
