package com.SE.Vibe.Coding_Base.simulation;

import java.time.Clock;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.locks.ReentrantLock;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.SE.Vibe.Coding_Base.push.PushHandler;

/**
 * An active run: a coordinator thread, and one thread per active slot. Slots of a full run work one after
 * another (SRS MOD-2), those of a partial run side by side (MOD-3). Whenever the run is stored, its progress
 * is pushed too; it is stored at least at the end of every slot and of the run.
 * <p>
 * What may happen at the same moment, a slot ending, the next one starting and a stop, is decided under one
 * lock. Messages are queued under it as well, so they cannot overtake each other.
 */
final class RunExecution {

	static final String STOPPED_BY_USER = "Stopped by user";

	private static final long STOP_MILLIS = 1_000;

	private static final Logger LOG = LoggerFactory.getLogger(RunExecution.class);

	private final Simulation stored;
	private final List<SlotExecution> slots;
	private final SimulationRepository repository;
	private final PushHandler push;
	private final CountDownLatch stop = new CountDownLatch(1);
	private final CountDownLatch done = new CountDownLatch(1);
	/** Guards the fields below and orders writes. Not synchronized, which would pin virtual threads. */
	private final ReentrantLock lock = new ReentrantLock();
	private final long startNanos = System.nanoTime();

	/** The slots that are working or about to. */
	private final Set<SlotExecution> working = new LinkedHashSet<>();
	/** The next slot of a full run; a partial run has none left from the start. */
	private int next;
	private SlotExecution lastEnded;
	private SlotOutcome lastOutcome;
	private boolean stoppedByUser;
	/** The working slot that is to log the stop. */
	private SlotExecution stopLogger;
	private RunState state = RunState.RUNNING;
	private String failureReason;
	private long endSeconds;
	/** Whether nothing is to be written any more. */
	private boolean closed;

	/**
	 * @param stored  the run as first stored, with its identifiers
	 * @param batch   the workpieces; read-only and shared by the slots
	 */
	RunExecution(Simulation stored, List<Workpiece> batch, SimulationParameters parameters,
			SimulationRepository repository, PushHandler push, Clock clock) {
		this.stored = stored;
		this.repository = repository;
		this.push = push;
		this.slots = stored.machines().stream()
				.map(machine -> new SlotExecution(machine, SlotType.byKey(machine.slotKey()).orElseThrow(), batch,
						parameters, stored.config().speedModifier(), stop, clock))
				.collect(Collectors.toList());
		this.next = stored.fullSimulation() ? 1 : slots.size();
		working.addAll(slots.subList(0, next));
	}

	long id() {
		return stored.simulationId();
	}

	/** Announces and starts the run. */
	void start() {
		List<SlotExecution> first = List.copyOf(working);
		push.broadcast("simulation", stored.withoutLogs());
		Thread.ofVirtual().name("run-" + id()).start(() -> coordinate(first));
	}

	/**
	 * Stops the run (SRS MOD-7, I-13) and waits shortly for its end.
	 *
	 * @return false if the run was already over, so that nothing was stopped
	 */
	boolean stop() throws InterruptedException {
		lock.lock();
		try {
			if (state != RunState.RUNNING || working.isEmpty() && !moreToCome()) {
				return false;
			}
			if (!stoppedByUser) {
				stoppedByUser = true;
				if (working.isEmpty()) {
					// Between two slots of a full run: the last started one logs the stop.
					lastEnded.logStop();
				} else {
					stopLogger = working.stream().max(Comparator.comparingInt(slot -> slot.type().lineIndex()))
							.orElseThrow();
				}
				stop.countDown();
			}
		} finally {
			lock.unlock();
		}
		done.await(STOP_MILLIS, TimeUnit.MILLISECONDS);
		return true;
	}

	/**
	 * Ends all waiting and waits shortly for the threads; used when the backend shuts down. Nothing is written
	 * any more: the database is in memory and may already be closing.
	 */
	void shutDown() throws InterruptedException {
		lock.lock();
		try {
			closed = true;
		} finally {
			lock.unlock();
		}
		stop.countDown();
		done.await(2, TimeUnit.SECONDS);
	}

	/** Writes and pushes the run as it is now, unless its final state has already been written. */
	void persist() {
		lock.lock();
		try {
			if (!closed) {
				Simulation current = current();
				repository.update(current);
				closed = state != RunState.RUNNING;
				push.broadcast("simulation", current.withoutLogs());
			}
		} finally {
			lock.unlock();
		}
	}

	/** Pushes the log window of every slot that has new lines. */
	void flushLogs() {
		lock.lock();
		try {
			slots.forEach(this::flushLog);
		} finally {
			lock.unlock();
		}
	}

	/** Whether the final state has been written, so the run needs no further attention. */
	boolean closed() {
		lock.lock();
		try {
			return closed;
		} finally {
			lock.unlock();
		}
	}

	private void coordinate(List<SlotExecution> first) {
		List<Ended> ended = new ArrayList<>();
		try {
			if (stored.fullSimulation()) {
				for (SlotExecution slot = first.get(0); slot != null; slot = following()) {
					Slot running = startSlot(slot);
					running.thread().join();
					ended.add(running.ended());
				}
			} else {
				List<Slot> running = first.stream().map(this::startSlot).collect(Collectors.toList());
				for (Slot slot : running) {
					slot.thread().join();
					ended.add(slot.ended());
				}
			}
			end(ended);
		} catch (InterruptedException interrupted) {
			Thread.currentThread().interrupt();
		} catch (RuntimeException failure) {
			LOG.error("Run {} could not be completed", id(), failure);
		} finally {
			done.countDown();
		}
	}

	private Slot startSlot(SlotExecution slot) {
		SlotOutcome[] outcome = new SlotOutcome[1];
		Thread thread = Thread.ofVirtual().name("run-" + id() + "-" + slot.type().key()).start(() -> {
			outcome[0] = slot.run();
			slotEnded(slot, outcome[0]);
			tryToPersist();
		});
		return new Slot(slot, thread, outcome);
	}

	private void slotEnded(SlotExecution slot, SlotOutcome outcome) {
		lock.lock();
		try {
			working.remove(slot);
			lastEnded = slot;
			lastOutcome = outcome;
			if (slot == stopLogger) {
				slot.logStop();
			}
			flushLog(slot);
		} finally {
			lock.unlock();
		}
	}

	/** The next slot of a full run, or null if the run is over. */
	private SlotExecution following() {
		lock.lock();
		try {
			if (stoppedByUser || stop.getCount() == 0 || !moreToCome()) {
				return null;
			}
			SlotExecution slot = slots.get(next++);
			working.add(slot);
			return slot;
		} finally {
			lock.unlock();
		}
	}

	/** Whether a full run still has a slot to start; a failure ends it at once (SRS MOD-2). */
	private boolean moreToCome() {
		return next < slots.size() && (lastOutcome == null || lastOutcome.kind() == SlotOutcome.Kind.FINISHED);
	}

	/**
	 * Failed if stopped, with that as the reason even if a slot had failed before (I-13), or if any slot failed,
	 * with the reason of the failure earliest in model time (SRS MOD-3, I-12).
	 */
	private void end(List<Ended> ended) {
		Comparator<Ended> earliest = Comparator.<Ended>comparingLong(slot -> slot.execution().modelTimeMs())
				.thenComparingInt(slot -> slot.execution().type().lineIndex());
		String firstFailure = ended.stream()
				.filter(slot -> slot.outcome().kind() == SlotOutcome.Kind.FAILED)
				.min(earliest)
				.map(slot -> slot.outcome().failureReason())
				.orElse(null);
		boolean allFinished = ended.size() == slots.size()
				&& ended.stream().allMatch(slot -> slot.outcome().kind() == SlotOutcome.Kind.FINISHED);
		lock.lock();
		try {
			failureReason = stoppedByUser ? STOPPED_BY_USER : firstFailure;
			state = !stoppedByUser && allFinished ? RunState.FINISHED : RunState.FAILED;
			endSeconds = Math.max(1, elapsedSeconds());
			slots.forEach(this::flushLog);
			tryToPersist();
		} finally {
			lock.unlock();
		}
	}

	/** A failed write is logged; the next tick writes again. */
	private void tryToPersist() {
		try {
			persist();
		} catch (RuntimeException failure) {
			LOG.error("Run {} could not be stored", id(), failure);
		}
	}

	private void flushLog(SlotExecution slot) {
		List<String> lines = slot.unsentLog();
		if (lines != null) {
			push.broadcast("simulationLog", new LogWindow(id(), slot.type().key(), lines));
		}
	}

	private Simulation current() {
		boolean running = state == RunState.RUNNING;
		List<SimMachineData> machines = slots.stream().map(SlotExecution::data).collect(Collectors.toList());
		long total = machines.stream().filter(machine -> machine.result() != null)
				.mapToLong(machine -> machine.result().consumption()).sum();
		// All slots of the run while it runs, afterwards those that started (SRS Table 5.1).
		int count = running ? slots.size() : (int) slots.stream().filter(SlotExecution::started).count();
		return new Simulation(id(), stored.name(), state, failureReason, stored.fullSimulation(), stored.machineKeys(),
				stored.startTime(), running ? elapsedSeconds() : endSeconds, total, count == 0 ? 0 : total / count,
				count, stored.config(), machines);
	}

	private long elapsedSeconds() {
		return TimeUnit.NANOSECONDS.toSeconds(System.nanoTime() - startNanos);
	}

	/** The data of a {@code simulationLog} message. */
	record LogWindow(long simulationId, String slotKey, List<String> actionLog) {
	}

	private record Slot(SlotExecution execution, Thread thread, SlotOutcome[] outcome) {

		/** Valid once the thread has been joined. */
		Ended ended() {
			return new Ended(execution, outcome[0]);
		}
	}

	private record Ended(SlotExecution execution, SlotOutcome outcome) {
	}
}
