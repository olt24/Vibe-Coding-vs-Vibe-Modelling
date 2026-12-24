package com.SE.Vibe.Coding_Base.persistence;

import static org.assertj.core.api.Assertions.assertThat;

import java.lang.reflect.Proxy;
import java.sql.SQLException;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.BooleanSupplier;
import java.util.stream.Stream;

import com.SE.Vibe.Coding_Base.twin.LiveTwin;
import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.slf4j.Logger;
import org.slf4j.helpers.MessageFormatter;

/** With the real interval of one second and a real clock. */
class SnapshotWriterTest {

	private static final Duration INTERVAL = Duration.ofSeconds(1);
	private static final long MILLIS = 1_000_000;
	/** Allowance for scheduling on a busy machine. */
	private static final long SLACK = 300 * MILLIS;

	private record Write(long at, LiveTwin twin, String thread) {
	}

	private final LiveTwinStore store = new LiveTwinStore();
	private final List<Write> writes = new CopyOnWriteArrayList<>();
	private final List<String> logged = new CopyOnWriteArrayList<>();
	private SnapshotWriter writer;

	private SnapshotWriter start(SnapshotWriter.Sink sink) {
		writer = new SnapshotWriter(store::read, sink, INTERVAL, recordingLogger());
		store.addListener(twin -> writer.changed(Machine.byName(twin.machineName()).orElseThrow()));
		return writer;
	}

	private SnapshotWriter start() {
		return start(this::record);
	}

	private void record(LiveTwin twin) {
		writes.add(new Write(System.nanoTime(), twin, Thread.currentThread().getName()));
	}

	@AfterEach
	void stop() {
		if (writer != null) {
			writer.stop(Duration.ofSeconds(5));
		}
	}

	@Test
	void writesASingleChangeAtOnce() throws InterruptedException {
		start();
		long changedAt = System.nanoTime();

		count(Machine.HIGH_BAY_01, 1);

		await(() -> writes.size() == 1);
		assertThat(writes.get(0).at() - changedAt).isLessThan(SLACK);
		assertThat(horizontal(writes.get(0))).isEqualTo(1L);
	}

	@Test
	void writesABurstAtLeastASecondApartAndStoresTheFinalValueWithinASecond() throws InterruptedException {
		start();
		long lastChangeAt = 0;
		long value = 0;
		long end = System.nanoTime() + 3_500 * MILLIS;
		while (System.nanoTime() < end) {
			count(Machine.HIGH_BAY_01, ++value);
			lastChangeAt = System.nanoTime();
			Thread.sleep(7);
		}
		long finalValue = value;

		await(() -> !writes.isEmpty() && horizontal(writes.get(writes.size() - 1)) == finalValue);

		assertThat(writes).hasSizeBetween(4, 5);
		for (int i = 1; i < writes.size(); i++) {
			assertThat(writes.get(i).at() - writes.get(i - 1).at()).as("gap before write %d", i)
					.isGreaterThanOrEqualTo(1_000 * MILLIS)
					.isLessThan(1_000 * MILLIS + SLACK);
		}
		assertThat(writes.get(writes.size() - 1).at() - lastChangeAt).isLessThan(1_000 * MILLIS + SLACK);
		// Nothing more follows once the final value is stored.
		int count = writes.size();
		Thread.sleep(1_500);
		assertThat(writes).hasSize(count);
	}

	@Test
	void writesTheValuesCurrentWhenTheIntervalEnds() throws InterruptedException {
		start();
		count(Machine.HIGH_BAY_01, 1);
		await(() -> writes.size() == 1);

		count(Machine.HIGH_BAY_01, 2);
		count(Machine.HIGH_BAY_01, 3);
		// A later message that repeats the value moves only the timestamp, which the write then carries.
		Instant repeatedAt = Instant.parse("2030-01-01T00:00:00Z");
		store.update(Machine.HIGH_BAY_01, repeatedAt, draft -> draft.set("horizontal", 3L));

		await(() -> writes.size() == 2);
		assertThat(horizontal(writes.get(1))).isEqualTo(3L);
		assertThat(writes.get(1).twin().timestamp()).isEqualTo(repeatedAt);
	}

	/**
	 * A second change that arrives while the writer is about to read the twin must
	 * not lead to two snapshots of the same values. A slow listener keeps the store
	 * busy at exactly that moment; many twins at once make the case certain to occur.
	 */
	@Test
	void neverStoresTheSameTwinTwiceWhenChangesFollowEachOtherClosely() throws InterruptedException {
		List<List<LiveTwin>> perWriter = new ArrayList<>();
		List<SnapshotWriter> writers = new ArrayList<>();
		for (int i = 0; i < 40; i++) {
			LiveTwinStore twins = new LiveTwinStore();
			List<LiveTwin> stored = new CopyOnWriteArrayList<>();
			SnapshotWriter each = new SnapshotWriter(twins::read, stored::add, INTERVAL, recordingLogger());
			twins.addListener(twin -> each.changed(Machine.HIGH_BAY_01));
			twins.addListener(twin -> pause(2));
			perWriter.add(stored);
			writers.add(each);

			twins.update(Machine.HIGH_BAY_01, Instant.now(), draft -> draft.set("horizontal", 111L));
			twins.update(Machine.HIGH_BAY_01, Instant.now(), draft -> draft.set("horizontal", 222L));
		}

		Thread.sleep(1_800);
		writers.forEach(each -> each.stop(Duration.ofSeconds(5)));

		assertThat(perWriter).allSatisfy(stored -> {
			assertThat(stored).doesNotHaveDuplicates();
			assertThat(stored.get(stored.size() - 1).attributes()).containsEntry("horizontal", 222L);
		});
	}

	private static void pause(long millis) {
		try {
			Thread.sleep(millis);
		} catch (InterruptedException interrupted) {
			Thread.currentThread().interrupt();
		}
	}

	@Test
	void writesNothingForATimestampAlone() throws InterruptedException {
		start();

		store.update(Machine.HIGH_BAY_01, Instant.now(), draft -> draft.set("horizontal", 0L));

		Thread.sleep(500);
		assertThat(writes).isEmpty();
	}

	@Test
	void doesNotMakeOneMachineWaitForAnother() throws InterruptedException {
		start();
		long changedAt = System.nanoTime();

		for (Machine machine : Machine.values()) {
			store.update(machine, Instant.now(), draft -> draft.setState(TwinState.RUNNING));
		}

		await(() -> writes.size() == 6);
		assertThat(writes).allSatisfy(write -> assertThat(write.at() - changedAt).isLessThan(SLACK));
	}

	@Test
	void writesOnItsOwnThread() throws InterruptedException {
		start();

		count(Machine.HIGH_BAY_01, 1);

		await(() -> writes.size() == 1);
		assertThat(writes.get(0).thread()).isEqualTo("ftdt-snapshot-writer")
				.isNotEqualTo(Thread.currentThread().getName());
	}

	@Test
	void aHangingWriteDoesNotDelayTheTwins() throws InterruptedException {
		CountDownLatch writing = new CountDownLatch(1);
		CountDownLatch release = new CountDownLatch(1);
		start(twin -> {
			writing.countDown();
			release.await();
			record(twin);
		});
		count(Machine.HIGH_BAY_01, 1);
		assertThat(writing.await(5, TimeUnit.SECONDS)).isTrue();
		long started = System.nanoTime();

		for (long value = 2; value <= 10_000; value++) {
			count(Machine.HIGH_BAY_01, value);
			count(Machine.VACUUM_GRIPPER_01, value);
		}

		assertThat(System.nanoTime() - started).isLessThan(2_000 * MILLIS);
		assertThat(store.get(Machine.HIGH_BAY_01).attributes()).containsEntry("horizontal", 10_000L);
		release.countDown();
	}

	@Test
	void retriesAfterAFailureUntilTheCurrentValueIsStoredAndLogsTheSeriesOnce() throws InterruptedException {
		AtomicInteger attempts = new AtomicInteger();
		start(twin -> {
			if (attempts.incrementAndGet() <= 2) {
				throw new SQLException("the disk is full");
			}
			record(twin);
		});
		count(Machine.HIGH_BAY_01, 1);
		await(() -> attempts.get() == 1);

		count(Machine.HIGH_BAY_01, 2);

		await(() -> writes.size() == 1);
		assertThat(horizontal(writes.get(0))).isEqualTo(2L);
		assertThat(attempts).hasValue(3);
		assertThat(logged).containsExactly("A snapshot of HighBay01 could not be stored; retrying",
				"Snapshots are being stored again");
	}

	@Test
	void survivesAnErrorFromTheDatabaseCode() throws InterruptedException {
		AtomicInteger attempts = new AtomicInteger();
		start(twin -> {
			if (attempts.incrementAndGet() == 1) {
				throw new AssertionError("broken");
			}
			record(twin);
		});

		count(Machine.HIGH_BAY_01, 1);

		await(() -> writes.size() == 1);
	}

	@Test
	void storesAPendingChangeAtStopWithoutBreakingTheInterval() throws InterruptedException {
		SnapshotWriter stopping = start();
		count(Machine.HIGH_BAY_01, 1);
		await(() -> writes.size() == 1);
		count(Machine.HIGH_BAY_01, 2);
		assertThat(writes).hasSize(1);

		boolean finished = stopping.stop(Duration.ofSeconds(5));

		assertThat(finished).isTrue();
		assertThat(writes).hasSize(2);
		assertThat(horizontal(writes.get(1))).isEqualTo(2L);
		assertThat(writes.get(1).at() - writes.get(0).at()).isGreaterThanOrEqualTo(1_000 * MILLIS);
	}

	@Test
	void stopsAndSaysSoWhenTheLastWriteKeepsFailing() throws InterruptedException {
		SnapshotWriter stopping = start(twin -> {
			throw new SQLException("gone");
		});
		count(Machine.HIGH_BAY_01, 1);
		await(() -> !logged.isEmpty());

		long started = System.nanoTime();
		stopping.stop(Duration.ofSeconds(5));

		assertThat(System.nanoTime() - started).isLessThan(2_000 * MILLIS);
		assertThat(logged).contains("A change of HighBay01 cannot be stored: the snapshot writer has stopped");
	}

	private void count(Machine machine, long value) {
		String attribute = machine == Machine.HIGH_BAY_01 ? "horizontal" : "height";
		store.update(machine, Instant.now(), draft -> draft.set(attribute, value));
	}

	private static long horizontal(Write write) {
		return (long) write.twin().attributes().get("horizontal");
	}

	/** Collects the formatted messages of level info and above. */
	private Logger recordingLogger() {
		return (Logger) Proxy.newProxyInstance(Logger.class.getClassLoader(), new Class<?>[] { Logger.class },
				(proxy, method, arguments) -> {
					if (List.of("info", "warn", "error").contains(method.getName())) {
						Object[] values = Arrays.stream(arguments).skip(1)
								.flatMap(value -> value instanceof Object[] several
										? Arrays.stream(several)
										: Stream.of(value))
								.toArray();
						logged.add(MessageFormatter.arrayFormat((String) arguments[0], values).getMessage());
					}
					return method.getReturnType() == boolean.class ? Boolean.FALSE : null;
				});
	}

	private static void await(BooleanSupplier condition) throws InterruptedException {
		Instant deadline = Instant.now().plusSeconds(10);
		while (!condition.getAsBoolean()) {
			assertThat(Instant.now()).as("timed out").isBefore(deadline);
			Thread.sleep(5);
		}
	}
}
