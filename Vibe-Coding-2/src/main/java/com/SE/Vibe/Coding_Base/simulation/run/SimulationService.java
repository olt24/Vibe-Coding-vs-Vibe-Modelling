package com.SE.Vibe.Coding_Base.simulation.run;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.Random;
import java.util.concurrent.Callable;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;
import java.util.function.LongConsumer;

import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.simulation.run.RunRefusedException.Reason;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.SmartLifecycle;
import org.springframework.stereotype.Component;

/**
 * Runs at most one simulation at a time, at s times real time (SIM-3 to SIM-6),
 * and stores it. One thread of its own does all of it, so the engine is never
 * used by two threads at once, and starts, stops and ticks cannot interfere;
 * requests wait for their turn. The status is updated after every change, so
 * reading it never waits.
 */
@Component
public class SimulationService implements SmartLifecycle, RunFeed {

	/** Why a run ended, as its end line says it. */
	private static final String REACHED_T = "reached T";
	private static final String STOPPED = "stopped";
	private static final String SHUTDOWN = "shutdown";

	static final Duration TICK = Duration.ofMillis(100);
	private static final Duration RETRY_AFTER = Duration.ofSeconds(1);
	/** How long stopping waits for the end of a run to be stored. */
	private static final Duration LAST_STORE_LIMIT = Duration.ofSeconds(30);
	private static final long NANOS_PER_MICRO = 1_000;

	/**
	 * Components stop in the order of falling phases. This one is below the web
	 * server, so no request starts a run while it stops, and it stops before the
	 * database is closed, which happens after every lifecycle.
	 */
	private static final int PHASE = Integer.MAX_VALUE - 500;

	/** The run that is active; used by the run thread only. */
	private static final class ActiveRun {

		final long id;
		final RunParameters parameters;
		final SimulationEngine engine;
		final long startNanos;

		// Taken once when the simulation ends, so that every attempt stores the same.
		RunResults results;
		List<PackageView> packages;
		Instant timeEnded;
		long durationMillis;

		boolean failureReported;
		long nextAttemptNanos;

		ActiveRun(long id, RunParameters parameters, SimulationEngine engine, long startNanos) {
			this.id = id;
			this.parameters = parameters;
			this.engine = engine;
			this.startNanos = startNanos;
		}
	}

	private final RunStore store;
	private final Random random;
	private final RunClock clock;
	private final Logger log;
	private final List<LongConsumer> endListeners = new CopyOnWriteArrayList<>();

	private volatile RunStatus status = RunStatus.NONE;
	private volatile RunTracking tracking = RunTracking.NONE;
	private volatile boolean running;
	private volatile ScheduledExecutorService runThread;
	private ActiveRun active;

	@Autowired
	public SimulationService(RunStore store, Random random, RunClock clock) {
		this(store, random, clock, LoggerFactory.getLogger(SimulationService.class));
	}

	/** Visible so that a test can record what is logged. */
	SimulationService(RunStore store, Random random, RunClock clock, Logger log) {
		this.store = store;
		this.random = random;
		this.clock = clock;
		this.log = log;
	}

	/** @return the progress as last updated, at most a tick old */
	@Override
	public RunStatus status() {
		return status;
	}

	@Override
	public RunTracking tracking() {
		return tracking;
	}

	@Override
	public void addEndListener(LongConsumer listener) {
		endListeners.add(listener);
	}

	/**
	 * Starts a run.
	 *
	 * @return its ID, once the run is stored
	 * @throws RunRefusedException if a run is active or this one cannot be stored
	 */
	public long startRun(RunParameters parameters) {
		// Refused at once, also while the thread is busy storing the active run.
		if (status.running()) {
			throw new RunRefusedException(Reason.ALREADY_ACTIVE);
		}
		return onRunThread(() -> {
			// Decided again here, where starts come one after another.
			if (active != null) {
				throw new RunRefusedException(Reason.ALREADY_ACTIVE);
			}
			if (!running) {
				throw new RunRefusedException(Reason.STOPPING);
			}
			long id;
			try {
				id = store.create(clock.now(), parameters);
			} catch (SQLException | RuntimeException failure) {
				log.error("A run could not be stored and was not started", failure);
				throw new RunRefusedException(Reason.NOT_STORED, failure);
			}
			log.info("Run {} started with {}", id, parameters);
			SimulationEngine engine = new SimulationEngine(parameters.engineParameters(), random,
					(machine, micros) -> log.info("Run {}: {} overheated at {} s of simulated time", id,
							machine.machineName(), seconds(micros)));
			// Simulated time starts at 0 now, after the run is stored.
			active = new ActiveRun(id, parameters, engine, clock.nanoTime());
			updateStatus(active, true);
			return id;
		});
	}

	/**
	 * Stops the active run at the simulated time reached now.
	 *
	 * @return its ID, once its end is stored
	 * @throws RunRefusedException if no run is active or its end cannot be stored yet
	 */
	public long stopRun() {
		return onRunThread(() -> {
			ActiveRun run = active;
			if (run == null) {
				throw new RunRefusedException(Reason.NONE_ACTIVE);
			}
			endNow(run, STOPPED);
			if (!tryStore(run)) {
				throw new RunRefusedException(Reason.END_NOT_STORED);
			}
			return run.id;
		});
	}

	/** Advances the active run to the clock; the run thread does this every tick. */
	void tickNow() {
		onRunThread(() -> {
			tick();
			return null;
		});
	}

	private void tick() {
		ActiveRun run = active;
		if (run == null) {
			return;
		}
		if (run.results == null) {
			run.engine.advanceTo(simulatedMicros(run));
			updateStatus(run, true);
			if (!run.engine.ended()) {
				return;
			}
			takeEnd(run, REACHED_T);
		}
		if (!run.failureReported || clock.nanoTime() - run.nextAttemptNanos >= 0) {
			tryStore(run);
		}
	}

	/** Ends the simulation at the time reached now, unless it has ended. */
	private void endNow(ActiveRun run, String reason) {
		if (run.results == null) {
			run.engine.endAt(simulatedMicros(run));
			takeEnd(run, reason);
		}
	}

	/**
	 * Takes what a run leaves, once for each run, and logs its end: here and not where
	 * it is stored, which may be later or, at a shutdown, never.
	 *
	 * @param reason why it ends, unless it has reached T
	 */
	private void takeEnd(ActiveRun run, String reason) {
		run.durationMillis = Math.max(0, clock.nanoTime() - run.startNanos) / 1_000_000;
		run.timeEnded = clock.now();
		run.results = run.engine.results();
		run.packages = run.engine.packages();
		boolean reachedT = run.engine.nowMicros() == run.engine.parameters().durationMicros();
		log.info("Run {} ended ({}) after {} s of simulated time and {} ms of real time", run.id,
				reachedT ? REACHED_T : reason, seconds(run.engine.nowMicros()), run.durationMillis);
		updateStatus(run, true);
	}

	/** @return a simulated time in seconds, exactly and without needless zeros */
	private static String seconds(long micros) {
		return BigDecimal.valueOf(micros, 6).stripTrailingZeros().toPlainString();
	}

	/** @return the real time since the start, times s, in microseconds, at most the duration */
	private long simulatedMicros(ActiveRun run) {
		long realMicros = Math.max(0, clock.nanoTime() - run.startNanos) / NANOS_PER_MICRO;
		long duration = run.engine.parameters().durationMicros();
		int speed = run.parameters.speedMultiplier();
		// Compared first, so that the multiplication cannot overflow.
		return realMicros > duration / speed ? duration : realMicros * speed;
	}

	/** Stores the end; until that succeeds the run stays active and flagged as running. */
	private boolean tryStore(ActiveRun run) {
		try {
			store.complete(run.id, run.timeEnded, run.durationMillis, run.results, run.packages);
		} catch (SQLException | RuntimeException failure) {
			// Once for a series of failures, not at every retry.
			if (!run.failureReported) {
				run.failureReported = true;
				log.error("The end of run {} could not be stored; retrying", run.id, failure);
			}
			run.nextAttemptNanos = clock.nanoTime() + RETRY_AFTER.toNanos();
			return false;
		}
		active = null;
		updateStatus(run, false);
		if (run.failureReported) {
			log.info("The end of run {} is stored now", run.id);
		}
		tellEnd(run.id);
		return true;
	}

	private void tellEnd(long runId) {
		for (LongConsumer listener : endListeners) {
			try {
				listener.accept(runId);
			} catch (RuntimeException failure) {
				// The run is stored; what a listener does with that is not the run's concern.
				log.error("A listener failed on the end of run {}", runId, failure);
			}
		}
	}

	private void updateStatus(ActiveRun run, boolean isActive) {
		SimulationEngine engine = run.engine;
		double elapsed = engine.nowMicros() / 1e6;
		double total = engine.parameters().durationMicros() / 1e6;
		// Before the status: whoever sees that no run is active finds no packages either.
		tracking = isActive ? RunTracking.of(run.id, engine) : RunTracking.NONE;
		status = new RunStatus(isActive, run.id, run.parameters, elapsed, total, 100 * elapsed / total,
				engine.parameters().expectedPackages(), engine.generatedPackages(), engine.completedPackages(),
				engine.overheatingEvents(), engine.machines().stream().map(RunMachine::of).toList());
	}

	private <T> T onRunThread(Callable<T> task) {
		ScheduledExecutorService thread = runThread;
		if (thread == null) {
			throw new RunRefusedException(Reason.STOPPING);
		}
		try {
			return thread.submit(task).get();
		} catch (RejectedExecutionException stopped) {
			throw new RunRefusedException(Reason.STOPPING, stopped);
		} catch (ExecutionException failure) {
			if (failure.getCause() instanceof RuntimeException cause) {
				throw cause;
			}
			throw new IllegalStateException("A run task failed", failure.getCause());
		} catch (InterruptedException interrupted) {
			Thread.currentThread().interrupt();
			throw new IllegalStateException("Interrupted while waiting for the run thread", interrupted);
		}
	}

	@Override
	public synchronized void start() {
		if (running) {
			return;
		}
		running = true;
		runThread = Executors.newSingleThreadScheduledExecutor(task -> {
			Thread thread = new Thread(task, "ftdt-run");
			thread.setDaemon(true);
			return thread;
		});
		runThread.scheduleAtFixedRate(() -> {
			try {
				tick();
			} catch (Throwable failure) {
				// What escaped would silently end the ticks.
				log.error("Advancing the run failed", failure);
			}
		}, TICK.toMillis(), TICK.toMillis(), TimeUnit.MILLISECONDS);
	}

	/** Ends the active run like a stop by the user and stores it (PLAN.md I-13). */
	@Override
	public synchronized void stop() {
		if (!running) {
			return;
		}
		running = false;
		Future<?> end = runThread.submit(() -> {
			ActiveRun run = active;
			if (run != null) {
				endNow(run, SHUTDOWN);
				if (!tryStore(run)) {
					log.error("Run {} stays without results, as after a crash", run.id);
				}
			}
		});
		try {
			end.get(LAST_STORE_LIMIT.toMillis(), TimeUnit.MILLISECONDS);
		} catch (TimeoutException tooLong) {
			log.error("Storing the end of the active run did not finish within {} s", LAST_STORE_LIMIT.toSeconds());
		} catch (ExecutionException failure) {
			log.error("Ending the active run failed", failure.getCause());
		} catch (InterruptedException interrupted) {
			Thread.currentThread().interrupt();
		}
		runThread.shutdownNow();
	}

	@Override
	public boolean isRunning() {
		return running;
	}

	@Override
	public int getPhase() {
		return PHASE;
	}
}
