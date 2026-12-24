package com.SE.Vibe.Coding_Base.persistence;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.sql.SQLException;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.function.BooleanSupplier;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;
import com.SE.Vibe.Coding_Base.twin.TwinState;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;

@Timeout(60)
class SnapshotWriterTest {

	/** Scheduling and the clock may shift a measured gap or delay by this much. */
	private static final Duration TOLERANCE = Duration.ofMillis(30);

	private final LiveTwins twins = new LiveTwins();
	private final RecordingRepository repository = new RecordingRepository();
	private final RecordingLogger log = new RecordingLogger();
	private SnapshotWriter writer;
	private long sequence;

	@AfterEach
	void close() {
		if (writer != null) {
			repository.release.countDown();
			writer.close();
		}
	}

	@Test
	void aSingleChangeIsStoredAtOnce() {
		start();

		long changedAt = System.nanoTime();
		changeHeight(Machine.HIGH_BAY_01, 1);

		await(() -> repository.writes.size() == 1);
		assertTrue(since(changedAt, repository.writes.get(0).at()).toMillis() < 300);
		assertEquals(twins.get(Machine.HIGH_BAY_01), repository.writes.get(0).twin());
	}

	@Test
	void aBurstIsStoredAtLeastOneSecondApartAndItsLastValueWithinASecond() throws InterruptedException {
		start();
		long lastChangeAt = 0;
		for (int height = 1; height <= 70; height++) { // about 3.5 s
			lastChangeAt = System.nanoTime();
			changeHeight(Machine.HIGH_BAY_01, height);
			Thread.sleep(50);
		}

		await(() -> !repository.writes.isEmpty() && height(last()) == 70);
		Thread.sleep(1_500); // nothing more may follow

		List<Write> writes = repository.writes;
		for (int i = 1; i < writes.size(); i++) {
			Duration gap = since(writes.get(i - 1).at(), writes.get(i).at());
			assertTrue(gap.compareTo(Duration.ofSeconds(1).minus(TOLERANCE)) >= 0, "gap " + gap.toMillis() + " ms");
		}
		assertTrue(writes.size() >= 4 && writes.size() <= 6, writes.size() + " writes");
		assertEquals(70L, height(last()));
		Duration delay = since(lastChangeAt, writes.get(writes.size() - 1).at());
		assertTrue(delay.compareTo(Duration.ofSeconds(1).plus(TOLERANCE)) <= 0, "delay " + delay.toMillis() + " ms");
	}

	@Test
	void aDelayedWriteStoresTheValuesCurrentAtThatMoment() throws InterruptedException {
		start();
		changeHeight(Machine.HIGH_BAY_01, 1);
		await(() -> repository.writes.size() == 1);

		changeHeight(Machine.HIGH_BAY_01, 2);
		Thread.sleep(100);
		changeHeight(Machine.HIGH_BAY_01, 3);
		Thread.sleep(100);
		assertEquals(1, repository.writes.size(), "the second is not over yet");
		// A later message that changes nothing still renews the timestamp.
		changeHeight(Machine.HIGH_BAY_01, 3);

		await(() -> repository.writes.size() == 2);
		assertEquals(twins.get(Machine.HIGH_BAY_01), last());
		Duration gap = since(repository.writes.get(0).at(), repository.writes.get(1).at());
		assertTrue(gap.compareTo(Duration.ofSeconds(1).minus(TOLERANCE)) >= 0, "gap " + gap.toMillis() + " ms");
		assertTrue(gap.compareTo(Duration.ofMillis(1_300)) < 0, "gap " + gap.toMillis() + " ms");
	}

	@Test
	void aValueThatChangesBackWithinTheSecondIsStoredAsItIsThen() throws InterruptedException {
		start();
		changeHeight(Machine.HIGH_BAY_01, 1);
		await(() -> repository.writes.size() == 1);

		changeHeight(Machine.HIGH_BAY_01, 2);
		changeHeight(Machine.HIGH_BAY_01, 1);

		await(() -> repository.writes.size() == 2);
		assertEquals(twins.get(Machine.HIGH_BAY_01), last());
		Thread.sleep(1_300);
		assertEquals(2, repository.writes.size());
	}

	@Test
	void aNewTimestampAloneStoresNothing() throws InterruptedException {
		start();
		changeHeight(Machine.HIGH_BAY_01, 1);
		await(() -> repository.writes.size() == 1);
		Thread.sleep(1_100);

		for (int i = 0; i < 20; i++) {
			changeHeight(Machine.HIGH_BAY_01, 1);
		}
		Thread.sleep(1_300);

		assertEquals(1, repository.writes.size());
	}

	@Test
	void eachMachineHasItsOwnInterval() {
		start();
		changeHeight(Machine.HIGH_BAY_01, 1);
		await(() -> repository.writes.size() == 1);

		long changedAt = System.nanoTime();
		change(Machine.CONVEYOR_BELT_01, "forward", true);

		await(() -> repository.writes.size() == 2);
		assertTrue(since(changedAt, repository.writes.get(1).at()).toMillis() < 300);
	}

	@Test
	void restoresTheTwinsWithoutAnnouncingAChangeOrStoringAnything() throws InterruptedException {
		TwinSnapshot stored = new TwinSnapshot("ConveyorBelt01", TwinState.RUNNING, Instant.EPOCH,
				Map.of("forward", true, "conveyorRunning", true));
		repository.stored.put(Machine.CONVEYOR_BELT_01, stored);
		List<TwinSnapshot> announced = new ArrayList<>();
		twins.addListener(announced::add);

		start();
		Thread.sleep(1_300);

		assertEquals(stored, twins.get(Machine.CONVEYOR_BELT_01));
		assertEquals(TwinSnapshot.initial(Machine.HIGH_BAY_01), twins.get(Machine.HIGH_BAY_01));
		assertEquals(List.of(), announced);
		assertEquals(List.of(), repository.writes);
	}

	@Test
	void aSlowDatabaseDoesNotHoldUpMessageProcessing() throws InterruptedException {
		repository.blocked = true;
		start();
		MessageProcessor processor = new MessageProcessor(twins);

		long begin = System.nanoTime();
		for (int i = 0; i < 2_000; i++) {
			processor.process("PLC/Island 1/HighBay/HighBay01/measurements/internal/isExecuting",
					("{\"value\": " + (i % 2 == 0) + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
		}
		Duration took = since(begin, System.nanoTime());

		assertEquals(2_000, processor.counts().applied());
		assertTrue(took.compareTo(Duration.ofSeconds(2)) < 0, "took " + took);
		assertTrue(repository.saving.await(5, TimeUnit.SECONDS), "a write is stuck meanwhile");
		assertEquals(0, repository.writes.size());

		repository.release.countDown();
		await(() -> !repository.writes.isEmpty() && last().equals(twins.get(Machine.HIGH_BAY_01)));
		// However many changes piled up, they led to very few writes.
		assertTrue(repository.writes.size() <= 2, repository.writes.size() + " writes");
	}

	@Test
	void failedWritesAreRetriedUntilTheCurrentValuesAreStoredAndLoggedOnce() {
		start();
		repository.failuresLeft = 3;

		changeHeight(Machine.HIGH_BAY_01, 1);
		await(() -> repository.attempts.size() == 2);
		changeHeight(Machine.HIGH_BAY_01, 2);

		await(() -> repository.writes.size() == 1);
		assertEquals(2L, height(last()));
		assertEquals(4, repository.attempts.size());
		for (int i = 1; i < repository.attempts.size(); i++) {
			Duration gap = since(repository.attempts.get(i - 1), repository.attempts.get(i));
			assertTrue(gap.compareTo(Duration.ofSeconds(1).minus(TOLERANCE)) >= 0, "gap " + gap.toMillis() + " ms");
		}
		assertEquals(1, log.count("error"), log.entries.toString());
		assertTrue(log.entries.stream().anyMatch(e -> e.startsWith("info Snapshots are being stored again")),
				log.entries.toString());
	}

	@Test
	void aRuntimeFailureOfTheStoreIsRetriedToo() {
		start();
		repository.runtimeFailuresLeft = 1;

		changeHeight(Machine.HIGH_BAY_01, 5);

		await(() -> repository.writes.size() == 1);
		assertEquals(5L, height(last()));
	}

	@Test
	void closingStoresAChangeThatIsStillWaitingForItsSecond() {
		start();
		changeHeight(Machine.HIGH_BAY_01, 1);
		await(() -> repository.writes.size() == 1);
		changeHeight(Machine.HIGH_BAY_01, 2);

		writer.close();

		assertEquals(2, repository.writes.size());
		assertEquals(2L, height(last()));
		Duration gap = since(repository.writes.get(0).at(), repository.writes.get(1).at());
		assertTrue(gap.compareTo(Duration.ofSeconds(1).minus(TOLERANCE)) >= 0, "gap " + gap.toMillis() + " ms");
	}

	@Test
	void closingRightAfterAChangeStoresIt() {
		for (int round = 1; round <= 50; round++) {
			repository.writes.clear();
			SnapshotWriter shortLived = new SnapshotWriter(twins, repository, log.logger);

			changeHeight(Machine.HIGH_BAY_01, round);
			shortLived.close();

			assertTrue(!repository.writes.isEmpty() && height(last()) == round, "round " + round);
			repository.stored.clear();
		}
	}

	private void start() {
		writer = new SnapshotWriter(twins, repository, log.logger);
	}

	private void changeHeight(Machine machine, long height) {
		change(machine, "height", height);
	}

	/** Replaces a twin as the message processor does: with a new, later timestamp. */
	private void change(Machine machine, String attribute, Object value) {
		Map<String, Object> attributes = new LinkedHashMap<>(twins.get(machine).attributes());
		attributes.put(attribute, value);
		twins.replace(machine, new TwinSnapshot(machine.machineName(), TwinState.IDLE,
				Instant.EPOCH.plusSeconds(++sequence), attributes));
	}

	private TwinSnapshot last() {
		return repository.writes.get(repository.writes.size() - 1).twin();
	}

	private static long height(TwinSnapshot twin) {
		return (Long) twin.attributes().get("height");
	}

	private static Duration since(long fromNanos, long toNanos) {
		return Duration.ofNanos(toNanos - fromNanos);
	}

	private static void await(BooleanSupplier condition) {
		long deadline = System.nanoTime() + Duration.ofSeconds(10).toNanos();
		while (!condition.getAsBoolean()) {
			if (System.nanoTime() > deadline) {
				throw new AssertionError("Timed out");
			}
			try {
				Thread.sleep(5);
			}
			catch (InterruptedException e) {
				throw new IllegalStateException(e);
			}
		}
	}

	private record Write(long at, TwinSnapshot twin) {
	}

	private static final class RecordingRepository implements SnapshotRepository {

		final Map<Machine, TwinSnapshot> stored = new EnumMap<>(Machine.class);
		final List<Write> writes = new CopyOnWriteArrayList<>();
		final List<Long> attempts = new CopyOnWriteArrayList<>();
		final CountDownLatch saving = new CountDownLatch(1);
		final CountDownLatch release = new CountDownLatch(1);
		volatile boolean blocked;
		volatile int failuresLeft;
		volatile int runtimeFailuresLeft;

		@Override
		public void save(TwinSnapshot twin) throws SQLException {
			long at = System.nanoTime();
			attempts.add(at);
			saving.countDown();
			if (blocked) {
				try {
					release.await();
				}
				catch (InterruptedException e) {
					throw new IllegalStateException(e);
				}
			}
			if (failuresLeft > 0) {
				failuresLeft--;
				throw new SQLException("simulated failure");
			}
			if (runtimeFailuresLeft > 0) {
				runtimeFailuresLeft--;
				throw new IllegalStateException("simulated failure");
			}
			writes.add(new Write(at, twin));
		}

		@Override
		public Map<Machine, TwinSnapshot> latestPerMachine() {
			return stored;
		}
	}
}
