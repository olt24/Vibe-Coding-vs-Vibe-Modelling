package com.SE.Vibe.Coding_Base.persistence;

import static com.SE.Vibe.Coding_Base.ingestion.FakeBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.mockingDetails;

import java.sql.SQLException;
import java.time.Duration;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.Twin;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.slf4j.Logger;

/** The timing rules with real time and the real interval of one second. */
class SnapshotWriterTest {

	private static final Duration INTERVAL = Duration.ofSeconds(1);
	/** How late a write may start: scheduling on a busy build machine. */
	private static final long SLACK_MILLIS = 250;

	private record Saved(Twin twin, long nanos, Thread thread) {
	}

	private final TwinRegistry registry = new TwinRegistry();
	private final List<Saved> saves = new CopyOnWriteArrayList<>();
	private final Logger log = mock(Logger.class);
	private SnapshotWriter.Save behaviour = twin -> {
	};
	private final SnapshotWriter writer = new SnapshotWriter(registry::get, twin -> {
		long started = System.nanoTime();
		behaviour.save(twin);
		saves.add(new Saved(twin, started, Thread.currentThread()));
	}, INTERVAL, log);

	@AfterEach
	void close() {
		writer.close();
	}

	@Test
	void aFirstChangeIsSavedAtOnceAndNotOnTheCallingThread() {
		long changedAt = change(Machine.HIGH_BAY_01, 1);

		await("a save", () -> saves.size() == 1);

		assertTrue(millisBetween(changedAt, saves.get(0).nanos()) < SLACK_MILLIS);
		assertNotSame(Thread.currentThread(), saves.get(0).thread());
		assertEquals("snapshot-writer", saves.get(0).thread().getName());
	}

	@Test
	void aBurstIsSavedAtLeastASecondApartAndItsLastValueWithinAboutASecond() throws InterruptedException {
		long firstChange = System.nanoTime();
		long lastChange = 0;
		// Changes about every 10 ms; how long a sleep really takes depends on the system.
		for (long value = 1; value <= 340; value++) {
			lastChange = change(Machine.HIGH_BAY_01, value);
			Thread.sleep(10);
		}
		await("the last value", () -> !saves.isEmpty() && value(saves.get(saves.size() - 1)) == 340);
		Thread.sleep(INTERVAL.toMillis() + SLACK_MILLIS);

		// One at once, then one for each interval that passes during the burst, and one for its end.
		long intervals = (lastChange - firstChange) / INTERVAL.toNanos();
		assertTrue(intervals >= 3, "the burst was too short to mean anything");
		assertTrue(saves.size() >= intervals && saves.size() <= intervals + 2,
				saves.size() + " saves in " + intervals + " whole seconds");
		for (int i = 1; i < saves.size(); i++) {
			long gap = saves.get(i).nanos() - saves.get(i - 1).nanos();
			assertTrue(gap >= INTERVAL.toNanos(), "only " + gap / 1_000_000 + " ms apart");
			// While changes keep coming, the next write is exactly when the interval ends.
			assertTrue(gap < INTERVAL.toNanos() + SLACK_MILLIS * 1_000_000, gap / 1_000_000 + " ms apart");
		}
		Saved last = saves.get(saves.size() - 1);
		assertEquals(340, value(last));
		assertTrue(millisBetween(lastChange, last.nanos()) <= INTERVAL.toMillis() + SLACK_MILLIS,
				millisBetween(lastChange, last.nanos()) + " ms after the last change");
	}

	@Test
	void aChangeAfterAQuietSecondIsAgainSavedAtOnce() throws InterruptedException {
		change(Machine.HIGH_BAY_01, 1);
		await("the first save", () -> saves.size() == 1);
		Thread.sleep(INTERVAL.toMillis() + 100);

		long changedAt = change(Machine.HIGH_BAY_01, 2);
		await("the second save", () -> saves.size() == 2);

		assertTrue(millisBetween(changedAt, saves.get(1).nanos()) < SLACK_MILLIS);
	}

	@Test
	void machinesDoNotDelayEachOther() {
		change(Machine.HIGH_BAY_01, 1);
		await("the first save", () -> saves.size() == 1);

		long changedAt = System.nanoTime();
		registry.put(registry.get(Machine.CONVEYOR_BELT_01).withAttribute("forward", true));
		writer.changed(Machine.CONVEYOR_BELT_01);
		await("the other machine", () -> saves.size() == 2);

		assertTrue(millisBetween(changedAt, saves.get(1).nanos()) < SLACK_MILLIS);
		assertEquals(Machine.CONVEYOR_BELT_01, saves.get(1).twin().machine());
	}

	@Test
	void aSlowSaveDelaysNeitherTheCallerNorLosesAChangeMadeMeanwhile() throws InterruptedException {
		CountDownLatch inSave = new CountDownLatch(1);
		CountDownLatch release = new CountDownLatch(1);
		behaviour = twin -> {
			inSave.countDown();
			release.await(10, TimeUnit.SECONDS);
		};
		change(Machine.HIGH_BAY_01, 1);
		assertTrue(inSave.await(5, TimeUnit.SECONDS));

		// The writer thread is stuck; the callers must not notice.
		assertTimeoutPreemptively(Duration.ofMillis(500), () -> {
			for (long value = 2; value <= 1_000; value++) {
				change(Machine.HIGH_BAY_01, value);
			}
		});
		release.countDown();

		await("the change made during the save", () -> saves.size() == 2);
		assertEquals(1_000, value(saves.get(1)));
	}

	@Test
	void aFailedSaveIsRetriedUntilItSucceedsAndLoggedOnce() {
		AtomicInteger attempts = new AtomicInteger();
		behaviour = twin -> {
			if (attempts.incrementAndGet() <= 3) {
				throw new SQLException("database unavailable");
			}
		};

		long changedAt = change(Machine.HIGH_BAY_01, 7);
		await("the successful save", () -> saves.size() == 1);

		assertEquals(4, attempts.get());
		assertEquals(7, value(saves.get(0)));
		assertTrue(millisBetween(changedAt, saves.get(0).nanos()) >= 3 * INTERVAL.toMillis(),
				"retries must keep the interval");
		await("the recovery message", () -> logged("info") == 1);
		assertEquals(1, logged("error"));
	}

	@Test
	void anErrorFromSavingDoesNotStopTheWriter() {
		AtomicInteger attempts = new AtomicInteger();
		behaviour = twin -> {
			if (attempts.incrementAndGet() == 1) {
				throw new AssertionError("unexpected");
			}
		};

		change(Machine.HIGH_BAY_01, 1);

		await("a later success", () -> saves.size() == 1);
	}

	@Test
	void closingSavesAWaitingChangeButKeepsTheInterval() {
		change(Machine.HIGH_BAY_01, 1);
		await("the first save", () -> saves.size() == 1);
		change(Machine.HIGH_BAY_01, 2);

		assertTimeoutPreemptively(Duration.ofSeconds(3), writer::close);

		assertEquals(2, saves.size(), "the waiting change must be saved before close returns");
		assertEquals(2, value(saves.get(1)));
		assertTrue(saves.get(1).nanos() - saves.get(0).nanos() >= INTERVAL.toNanos());
	}

	@Test
	void closingWhileTheDatabaseFailsGivesUpAndSaysSo() {
		behaviour = twin -> {
			throw new SQLException("database unavailable");
		};
		change(Machine.HIGH_BAY_01, 1);
		await("the first failure", () -> logged("error") == 1);

		assertTimeoutPreemptively(Duration.ofSeconds(3), writer::close);

		assertEquals(2, logged("error"));
		assertEquals(0, saves.size());
	}

	@Test
	void changesAfterCloseAreIgnored() throws InterruptedException {
		writer.close();

		change(Machine.HIGH_BAY_01, 1);
		Thread.sleep(200);

		assertEquals(0, saves.size());
	}

	/** Sets a value in the registry, reports the change and returns the time of doing so. */
	private long change(Machine machine, long value) {
		registry.put(registry.get(machine).withAttribute("horizontal", value));
		long now = System.nanoTime();
		writer.changed(machine);
		return now;
	}

	private long logged(String level) {
		return mockingDetails(log).getInvocations().stream()
				.filter(call -> call.getMethod().getName().equals(level)).count();
	}

	private static long value(Saved saved) {
		return (long) saved.twin().attribute("horizontal");
	}

	private static long millisBetween(long from, long to) {
		return (to - from) / 1_000_000;
	}
}
