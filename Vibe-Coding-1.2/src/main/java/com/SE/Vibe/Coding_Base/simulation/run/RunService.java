package com.SE.Vibe.Coding_Base.simulation.run;

import java.sql.SQLException;
import java.time.Duration;
import java.util.List;
import java.util.Locale;
import java.util.Random;
import java.util.Set;
import java.util.concurrent.Callable;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.Future;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.ScheduledThreadPoolExecutor;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;

import com.SE.Vibe.Coding_Base.simulation.engine.SimulationConstants;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.twin.Machine;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.DisposableBean;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 * Runs the simulation in real time, at most one run at a time: stores a run when it starts, moves its
 * simulated time forward at s times real time and stores its results when it ends. A run never touches a
 * live twin.
 *
 * <p>One thread owns the engine; it ticks every 100 ms, and starts and stops are carried out on it too, so
 * they cannot meet a tick halfway. Readers get the status the thread last set and never wait for it.
 *
 * <p>Spring destroys this before the store and the database it depends on, so that a shutdown can still
 * store the active run.
 */
@Service
public class RunService implements DisposableBean, AutoCloseable {

	private static final Duration TICK = Duration.ofMillis(100);

	/** Why a run that did not reach T was ended. */
	private enum Cause {
		STOPPED("stopped"),
		SHUTDOWN("shutdown");

		private final String word;

		Cause(String word) {
			this.word = word;
		}
	}

	private final RunRepository repository;
	private final RunClock clock;
	private final Random random;
	private final Duration tick;
	private final Logger log;
	private final ScheduledExecutorService runThread;
	private final List<RunListener> listeners = new CopyOnWriteArrayList<>();
	/** The highest run ID there was when this service was made: it has not started any run up to it. */
	private final long newestBeforeThisStart;
	/** The runs of this service that are over without stored results. */
	private final Set<Long> givenUp = ConcurrentHashMap.newKeySet();

	/** Taken from a start until its run has been stored or given up, so that there is only ever one. */
	private final AtomicBoolean slot = new AtomicBoolean();
	/** Replaced as a whole, so that the status and the machines are always of the same instant. */
	private volatile RunReport report = RunReport.idle();
	/** The package tracking of the active run, or null without one. */
	private volatile TrackingReport tracking;
	private volatile boolean shuttingDown;
	/** Used by the run thread only. */
	private ActiveRun active;

	@Autowired
	public RunService(RunRepository repository, RunClock clock, Random random) {
		this(repository, clock, random, TICK, LoggerFactory.getLogger(RunService.class));
	}

	RunService(RunRepository repository, RunClock clock, Random random, Duration tick, Logger log) {
		this.repository = repository;
		this.clock = clock;
		this.random = random;
		this.tick = tick;
		this.log = log;
		try {
			this.newestBeforeThisStart = repository.newestRunId();
		}
		catch (SQLException e) {
			throw new IllegalStateException("Cannot read the stored runs", e);
		}
		ScheduledThreadPoolExecutor executor = new ScheduledThreadPoolExecutor(1,
				task -> new Thread(task, "simulation-run"));
		executor.setRemoveOnCancelPolicy(true);
		this.runThread = executor;
	}

	/**
	 * Starts a run: simulated time begins at 0 once the run has been stored.
	 *
	 * @return the ID of the new run
	 * @throws RunRefusedException if a run is active, the run cannot be stored or FT-DT is shutting down
	 */
	public long start(RunParameters parameters) {
		// Refused here and now, also while the run thread is busy storing the previous run.
		if (!slot.compareAndSet(false, true)) {
			throw new RunRefusedException(RunRefusedException.Reason.ALREADY_RUNNING,
					"A run is already active. Stop it or wait for it to end.");
		}
		boolean started = false;
		try {
			long id = onRunThread(() -> begin(parameters));
			started = true;
			return id;
		}
		finally {
			if (!started) {
				slot.set(false);
			}
		}
	}

	/**
	 * Ends the active run at the simulated time reached now and stores it.
	 *
	 * @return the ID of the run
	 * @throws RunRefusedException if no run is active or its results cannot be stored
	 */
	public long stop() {
		return onRunThread(() -> {
			if (active == null) {
				throw new RunRefusedException(RunRefusedException.Reason.NOT_RUNNING, "No run is active.");
			}
			long id = active.id;
			stopNow(Cause.STOPPED);
			return id;
		});
	}

	/** The active run, as it was at most one tick ago. Never waits. */
	public RunStatus status() {
		return report.status();
	}

	/** The same together with the simulated machines of that moment. Never waits either. */
	public RunReport report() {
		return report;
	}

	/** The package tracking of the active run, as it was at most one tick ago, or null. Never waits. */
	public TrackingReport tracking() {
		return tracking;
	}

	/**
	 * What has become of a stored run. Ask after reading it. A run without an end is interrupted if it was
	 * left by an earlier start or given up by this one; every other one is the run going on. That holds at
	 * every moment, also while a run is starting or its results are being stored, which comparing it with the
	 * active run would not.
	 *
	 * @param ended whether the run was read with an end, that is, with its results
	 */
	public RunState stateOf(long runId, boolean ended) {
		if (ended) {
			return RunState.ENDED;
		}
		return runId <= newestBeforeThisStart || givenUp.contains(runId) ? RunState.INTERRUPTED : RunState.ACTIVE;
	}

	/** Has the listener told of every run that is over from now on. */
	public void addListener(RunListener listener) {
		listeners.add(listener);
	}

	/** One tick, carried out and waited for; for tests, which give a tick period that never passes. */
	void tickNow() {
		onRunThread(() -> {
			tick();
			return null;
		});
	}

	// ---- On the run thread ---------------------------------------------------

	private long begin(RunParameters parameters) {
		if (shuttingDown) {
			throw shuttingDownRefusal();
		}
		long id;
		try {
			id = repository.create(parameters, clock.now());
		}
		catch (SQLException e) {
			log.error("Cannot store a new run; it was not started", e);
			throw new RunRefusedException(RunRefusedException.Reason.NOT_STORED,
					"The run could not be stored and was not started.", e);
		}
		boolean going = false;
		try {
			SimulationEngine engine = new SimulationEngine(parameters.toEngineParameters(), random,
					(machine, micros) -> logOverheating(id, machine, micros));
			ActiveRun run = new ActiveRun(id, parameters, engine, clock.nanoTime());
			run.ticks = runThread.scheduleAtFixedRate(this::tick, tick.toNanos(), tick.toNanos(),
					TimeUnit.NANOSECONDS);
			active = run;
			showProgress();
			going = true;
			log.info("Run {} started: {}", id, parameters.describe());
		}
		finally {
			if (!going) {
				// The run is stored but will never get results.
				givenUp.add(id);
				release(false);
			}
		}
		return id;
	}

	private void tick() {
		if (active == null) {
			return;
		}
		try {
			long nanos = clock.nanoTime();
			active.engine.advanceTo(active.simulatedMicros(nanos));
			if (active.engine.isEnded()) {
				// It has reached T, so no cause is needed.
				finish(nanos, null);
			}
			else {
				showProgress();
			}
		}
		catch (RunRefusedException e) {
			// Already logged, and the run given up; there is no request to tell.
		}
		catch (RuntimeException | Error e) {
			// Anything leaving a tick would silently end the ticking and leave the run active for ever.
			log.error("The run {} failed and was given up", active == null ? "" : active.id, e);
			release(false);
		}
	}

	/** Stops the engine at the simulated time reached now, then stores the run. */
	private void stopNow(Cause cause) {
		long nanos = clock.nanoTime();
		try {
			// Directly to the stop: advancing there first would let happen what is due exactly then.
			active.engine.stop(active.simulatedMicros(nanos));
		}
		catch (RuntimeException e) {
			log.error("The run {} failed while stopping and was given up", active.id, e);
			release(false);
			throw new RunRefusedException(RunRefusedException.Reason.NOT_STORED,
					"The run failed while stopping; it has no results.", e);
		}
		finish(nanos, cause);
	}

	/** Stores the results of the ended run and gives up the slot, also if storing fails. */
	private void finish(long endNanos, Cause cause) {
		ActiveRun run = active;
		run.ticks.cancel(false);
		// Still running: that changes only once the results are stored.
		showProgress();
		long realMillis = Math.max(0, endNanos - run.startedNanos) / 1_000_000;
		boolean stored = false;
		try {
			repository.finish(run.id, clock.now(), realMillis,
					run.engine.results(), run.engine.packages());
			stored = true;
		}
		catch (SQLException | RuntimeException | OutOfMemoryError e) {
			log.error("Cannot store the results of run {}; it stays stored without them, like an interrupted run",
					run.id, e);
			throw new RunRefusedException(RunRefusedException.Reason.NOT_STORED,
					"The results of run " + run.id + " could not be stored.", e);
		}
		finally {
			// After the attempt, so that the line can say whether it worked; before anyone is told of the end.
			logEnd(run, cause, realMillis, stored);
			release(stored);
		}
	}

	/** One line for each run that reached an end (MAI-1). */
	private void logEnd(ActiveRun run, Cause cause, long realMillis, boolean stored) {
		long simulated = run.engine.progress().timeMicros();
		// By the simulated time: a stop that arrives when T is reached ends a run that is complete.
		String reason = cause == null || simulated >= run.parameters.durationMinutes() * 60_000_000L ? "reached T"
				: cause.word;
		String line = String.format(Locale.ROOT, "Run %d ended (%s): real duration %.1f s, simulated duration %s",
				run.id, reason, realMillis / 1000.0, simulatedTime(simulated));
		if (stored) {
			log.info(line);
		}
		else {
			log.warn(line + "; its results could not be stored");
		}
	}

	private void logOverheating(long runId, Machine machine, long simulatedMicros) {
		log.info("Run {}: {} overheated at simulated time {}", runId, machine.machineName(),
				simulatedTime(simulatedMicros));
	}

	/** Seconds from the start of the run, and the same as hours, minutes and seconds. */
	private static String simulatedTime(long micros) {
		long seconds = micros / 1_000_000;
		return String.format(Locale.ROOT, "%.3f s (%d:%02d:%02d)", micros / 1e6, seconds / 3600, seconds / 60 % 60,
				seconds % 60);
	}

	/** Gives up the active run, if there still is one, and tells the listeners. */
	private void release(boolean resultsStored) {
		ActiveRun run = active;
		if (run == null) {
			return;
		}
		if (run.ticks != null) {
			run.ticks.cancel(false);
		}
		if (!resultsStored) {
			givenUp.add(run.id);
		}
		active = null;
		// Before the slot is free, so that this cannot overwrite the status of the next run.
		report = RunReport.idle();
		tracking = null;
		slot.set(false);
		// Last: a listener finds the run over.
		for (RunListener listener : listeners) {
			try {
				listener.runOver(run.id, resultsStored);
			}
			catch (RuntimeException e) {
				log.error("A listener failed on the end of run {}", run.id, e);
			}
		}
	}

	private void showProgress() {
		report = new RunReport(RunStatus.of(active.id, active.parameters, active.engine.progress()),
				active.engine.machines().stream().map(SimulatedMachine::of).toList());
		tracking = TrackingReport.of(active.id, active.engine.tracking(SimulationConstants.MAX_PACKETS));
	}

	// ---- Threads and shutdown -----------------------------------------------

	private <T> T onRunThread(Callable<T> work) {
		Future<T> result;
		try {
			result = runThread.submit(work);
		}
		catch (RejectedExecutionException e) {
			throw shuttingDownRefusal();
		}
		boolean interrupted = false;
		try {
			// The work is carried out whether or not the caller waits, so the outcome is waited for.
			while (true) {
				try {
					return result.get();
				}
				catch (InterruptedException e) {
					interrupted = true;
				}
				catch (ExecutionException e) {
					if (e.getCause() instanceof RuntimeException cause) {
						throw cause;
					}
					if (e.getCause() instanceof Error cause) {
						throw cause;
					}
					throw new IllegalStateException(e.getCause());
				}
			}
		}
		finally {
			if (interrupted) {
				Thread.currentThread().interrupt();
			}
		}
	}

	private static RunRefusedException shuttingDownRefusal() {
		return new RunRefusedException(RunRefusedException.Reason.SHUTTING_DOWN, "FT-DT is shutting down.");
	}

	/** Refuses new runs, ends and stores the active one, then stops the run thread. */
	@Override
	public void close() {
		if (shuttingDown) {
			return;
		}
		// Set first: a start that reaches the run thread after the stop below then does nothing.
		shuttingDown = true;
		try {
			// No time limit: storing a large run takes a while, and giving up would lose its results.
			onRunThread(() -> {
				if (active != null) {
					log.info("Shutting down: stopping and storing run {}", active.id);
					stopNow(Cause.SHUTDOWN);
				}
				return null;
			});
		}
		catch (RunRefusedException e) {
			log.error("The active run could not be stored while shutting down: {}", e.getMessage());
		}
		finally {
			runThread.shutdown();
		}
	}

	@Override
	public void destroy() {
		close();
	}

	private static final class ActiveRun {

		private final long id;
		private final RunParameters parameters;
		private final SimulationEngine engine;
		private final long startedNanos;
		private ScheduledFuture<?> ticks;

		private ActiveRun(long id, RunParameters parameters, SimulationEngine engine, long startedNanos) {
			this.id = id;
			this.parameters = parameters;
			this.engine = engine;
			this.startedNanos = startedNanos;
		}

		/**
		 * Where simulated time should be: s times the real time since the start, but not beyond T. Worked
		 * out from the start every time, so that late ticks do not slow the run.
		 */
		private long simulatedMicros(long nanos) {
			long elapsed = Math.max(0, nanos - startedNanos);
			long duration = parameters.durationMinutes() * 60_000_000L;
			long speed = parameters.speedMultiplier();
			// Compared this way round, the multiplication below cannot overflow.
			return elapsed / 1_000 >= duration / speed + 1 ? duration : Math.min(duration, elapsed * speed / 1_000);
		}
	}
}
