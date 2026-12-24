package com.SE.Vibe.Coding_Base.simulation.run;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.sql.SQLException;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.Random;
import java.util.List;
import java.util.Objects;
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
import java.util.function.LongSupplier;

import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.simulation.run.RunException.Reason;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.SmartLifecycle;
import org.springframework.stereotype.Component;

/**
 * Runs the simulation in real time, one run at a time (SRS SIM-3 to SIM-6 and SIM-9).
 *
 * <p>One thread owns the active run: starting, stopping, every step in time and the end happen on it,
 * one after the other. So there is never more than one run, and the engine is never used by two
 * threads. Callers wait for their request to be done. {@link #status()} does not wait: it returns what
 * that thread published last, also while it is busy writing a large run.
 *
 * <p>Simulated time is s times the real time since the start, measured anew at every step, so delays do
 * not add up. A run is flagged as running until its end is in the database; if writing fails, it stays
 * flagged and is written again later.
 *
 * <p>The log has each run's start with its parameters, each overheating event and each run's end with
 * its reason (SRS MAI-1).
 */
@Component
public class RunService implements SmartLifecycle {

	/** The times; tests use their own. */
	record Settings(Duration tickInterval, Duration retryInterval, int shutdownAttempts,
			Duration shutdownPause) {

		static final Settings STANDARD = new Settings(Duration.ofMillis(100), Duration.ofSeconds(2), 3,
				Duration.ofSeconds(1));
	}

	/** After the web server has stopped taking requests, and before it stops starting to. */
	private static final int PHASE = SmartLifecycle.DEFAULT_PHASE - 2_048;

	private static final Logger LOG = LoggerFactory.getLogger(RunService.class);

	/** Why a run ended, in the words of the log (SRS MAI-1). */
	enum EndReason {

		REACHED_T("reached T"), STOPPED("stopped"), SHUTDOWN("shutdown");

		final String words;

		EndReason(String words) {
			this.words = words;
		}
	}

	/** The run being worked on; only the run thread touches it. */
	private static final class ActiveRun {

		private final long id;
		private final RunParameters parameters;
		private final SimulationEngine engine;
		private final long startNanos;
		/** Set once the simulation has ended; from then on the run only waits to be stored. */
		private Ending ending;
		private boolean storingFailed;
		private long retryAtNanos;

		ActiveRun(long id, RunParameters parameters, SimulationEngine engine, long startNanos) {
			this.id = id;
			this.parameters = parameters;
			this.engine = engine;
			this.startNanos = startNanos;
		}
	}

	private record Ending(Instant at, long durationMillis, RunResults results) {
	}

	private final RunStore store;
	private final Random random;
	private final LongSupplier nanoTime;
	private final Clock clock;
	private final Settings settings;
	private final ScheduledExecutorService executor;
	private final List<RunListener> listeners = new CopyOnWriteArrayList<>();
	/** The runs this backend has started. Read by any thread. */
	private final Set<Long> startedRuns = ConcurrentHashMap.newKeySet();

	private volatile RunStatus status = RunStatus.NO_RUN;

	// Only on the run thread.
	private ActiveRun active;
	private boolean closing;

	private ScheduledFuture<?> ticking;
	private boolean running;

	@Autowired
	public RunService(RunStore store, Random random) {
		this(store, random, System::nanoTime, Clock.systemUTC(), Settings.STANDARD);
	}

	RunService(RunStore store, Random random, LongSupplier nanoTime, Clock clock, Settings settings) {
		this.store = store;
		this.random = random;
		this.nanoTime = nanoTime;
		this.clock = clock;
		this.settings = settings;
		this.executor = new ScheduledThreadPoolExecutor(1, task -> {
			Thread thread = new Thread(task, "simulation-run");
			thread.setDaemon(true);
			return thread;
		});
	}

	// ---- Requests ----

	public RunStatus status() {
		return status;
	}

	/**
	 * Whether this backend started the run. True from before the run's row can be read, and for good: a
	 * run without an end is the active one if this is true, and was interrupted otherwise.
	 */
	public boolean startedHere(long runId) {
		return startedRuns.contains(runId);
	}

	/** Tells the listener of every status from now on. */
	public void addListener(RunListener listener) {
		listeners.add(Objects.requireNonNull(listener));
	}

	/**
	 * Starts a run and returns its ID, once it is stored.
	 *
	 * @throws RunException if a run is active, it cannot be stored, or the backend is shutting down
	 */
	public long start(RunParameters parameters) {
		RunStatus current = status;
		if (current.running()) {
			// Refused at once, also while that run is being stored.
			throw alreadyActive(current.runId());
		}
		return onRunThread(() -> begin(parameters));
	}

	/**
	 * Ends the active run at its current simulated time and returns its ID, once its results are stored.
	 *
	 * @throws RunException if no run is active or it cannot be stored (it then stays active and is stored
	 * later)
	 */
	public long stopRun() {
		return onRunThread(this::endNow);
	}

	/** One step now; the ticks do this by themselves. For tests with their own clock. */
	void tick() {
		onRunThread(() -> {
			step();
			return null;
		});
	}

	// ---- On the run thread ----

	private long begin(RunParameters parameters) {
		if (closing) {
			throw shuttingDown();
		}
		if (active != null) {
			throw alreadyActive(active.id);
		}
		long runId;
		long[] given = new long[1];
		try {
			runId = store.insertStarted(parameters, clock.instant(), id -> {
				given[0] = id;
				startedRuns.add(id);
			});
		}
		catch (SQLException | RuntimeException ex) {
			// IDs start at 1, so 0 stands for none given.
			startedRuns.remove(given[0]);
			LOG.error("A run could not be stored at its start", ex);
			throw new RunException(Reason.NOT_STORED, "The run could not be stored, so it was not started", ex);
		}
		long started = runId;
		SimulationEngine engine = new SimulationEngine(parameters.engineParameters(), random,
				(machine, atMicros) -> LOG.info("Run {}: {} overheated at {} s of simulated time", started,
						machine.machineName(), seconds(atMicros)));
		// Simulated time 0 is now.
		active = new ActiveRun(runId, parameters, engine, nanoTime.getAsLong());
		showStatus(active, engine.results(), true);
		LOG.info("Run {} started: T = {} min (simulationDays={}, simulationHours={}, simulationMinutes={}), "
				+ "speedMultiplier={}, packageGenerationInterval={}, machinePowerMultipliers={}", runId,
				parameters.durationMinutes(), parameters.simulationDays(), parameters.simulationHours(),
				parameters.simulationMinutes(), parameters.speedMultiplier(),
				RunParameters.decimal(parameters.packageIntervalTenths()), parameters.multipliersByName());
		return runId;
	}

	private void step() {
		if (active == null) {
			return;
		}
		if (active.ending != null) {
			if (nanoTime.getAsLong() - active.retryAtNanos >= 0) {
				tryToStore();
			}
			return;
		}
		active.engine.advanceTo(simulatedMicros(active));
		if (active.engine.ended()) {
			end(EndReason.REACHED_T);
		}
		else {
			showStatus(active, active.engine.results(), true);
		}
	}

	/** s times the real time since the start, at most T. */
	private long simulatedMicros(ActiveRun run) {
		long elapsed = (nanoTime.getAsLong() - run.startNanos) / 1_000;
		long end = run.engine.durationMicros();
		int speed = run.parameters.speedMultiplier();
		// Compared before multiplying, which could overflow after a very long pause of the host.
		return elapsed > end / speed ? end : Math.min(end, elapsed * speed);
	}

	private long endNow() {
		if (active == null) {
			throw new RunException(Reason.NO_ACTIVE_RUN, "No run is active");
		}
		long runId = active.id;
		if (active.ending == null) {
			active.engine.endAt(simulatedMicros(active));
			end(EndReason.STOPPED);
		}
		else {
			tryToStore();
		}
		if (active != null) {
			throw new RunException(Reason.NOT_STORED, "Run " + runId + " has ended but could not be stored yet. "
					+ "It stays active, and storing is tried again.");
		}
		return runId;
	}

	/**
	 * The simulation has ended: say so in the log and store it. The end is logged now and not once it is
	 * stored, which may be much later or, at a shutdown, never.
	 *
	 * @param asked what ended it; if its time is T, it ended because it got there
	 */
	private void end(EndReason asked) {
		long durationMillis = TimeUnit.NANOSECONDS.toMillis(nanoTime.getAsLong() - active.startNanos);
		long simulated = active.engine.timeMicros();
		long whole = active.engine.durationMicros();
		LOG.info("Run {} ended: {}; real duration {} ms, simulated duration {} s of {} s", active.id,
				reason(asked, simulated, whole).words, durationMillis, seconds(simulated),
				seconds(whole));
		active.ending = new Ending(clock.instant(), durationMillis, active.engine.results());
		showStatus(active, active.ending.results(), true);
		tryToStore();
	}

	/** Only after the end is in the database does the run stop being flagged as running. */
	private void tryToStore() {
		ActiveRun run = active;
		try {
			store.complete(run.id, run.ending.at(), run.ending.durationMillis(), run.ending.results(),
					run.engine.packages());
		}
		catch (Throwable ex) {
			// Also an error such as too little memory: the run must not be given up.
			if (run.storingFailed) {
				LOG.debug("Still cannot store the end of run {}", run.id, ex);
			}
			else {
				run.storingFailed = true;
				LOG.error("Could not store the end of run {}; it stays active until it is stored", run.id, ex);
			}
			run.retryAtNanos = nanoTime.getAsLong() + settings.retryInterval().toNanos();
			return;
		}
		active = null;
		showStatus(run, run.ending.results(), false);
		LOG.info("Run {} is stored", run.id);
	}

	/**
	 * A run whose simulated time is T ended because it got there, also if a stop or the shutdown was what
	 * made the backend look.
	 */
	static EndReason reason(EndReason asked, long simulatedMicros, long durationMicros) {
		return simulatedMicros >= durationMicros ? EndReason.REACHED_T : asked;
	}

	/** A simulated time in seconds with three decimals, the same in every language of the host. */
	private static String seconds(long micros) {
		return BigDecimal.valueOf(micros, 6).setScale(3, RoundingMode.DOWN).toPlainString();
	}

	private void showStatus(ActiveRun run, RunResults results, boolean stillRunning) {
		long time = run.engine.timeMicros();
		long total = run.engine.durationMicros();
		status = new RunStatus(stillRunning, run.id, run.parameters.view(),
				(double) time / SimulationEngine.MICROS_PER_SECOND, total / SimulationEngine.MICROS_PER_SECOND,
				100.0 * time / total, results.expectedPackages(), results.generatedPackages(),
				results.completedPackages(),
				results.overheatingEvents().values().stream().mapToInt(Integer::intValue).sum(),
				run.engine.machines().stream().map(SimulatedMachine::of).toList());
		RunTracking tracking = stillRunning ? RunTracking.of(run.id, run.engine, results) : null;
		for (RunListener listener : listeners) {
			try {
				listener.runStatus(status);
				if (tracking != null) {
					listener.runTracking(tracking);
				}
			}
			catch (Throwable ex) {
				// A run goes on whatever happens to those who watch it.
				LOG.error("A listener of the runs failed", ex);
			}
		}
	}

	// ---- Lifecycle ----

	@Override
	public synchronized void start() {
		if (running) {
			return;
		}
		running = true;
		long interval = settings.tickInterval().toNanos();
		ticking = executor.scheduleAtFixedRate(() -> {
			try {
				step();
			}
			catch (Throwable ex) {
				// A task that throws would not be run again.
				LOG.error("A step of the simulation failed", ex);
			}
		}, interval, interval, TimeUnit.NANOSECONDS);
	}

	/**
	 * Ends and stores an active run, as a stop would (PLAN.md I-13), and starts no further one. The
	 * database is still open: it closes only after every bean has stopped.
	 */
	@Override
	public synchronized void stop() {
		if (!running) {
			return;
		}
		running = false;
		ticking.cancel(false);
		try {
			onRunThread(() -> {
				closing = true;
				endForShutdown();
				return null;
			});
		}
		catch (RuntimeException ex) {
			LOG.error("The active run could not be ended at shutdown", ex);
		}
		executor.shutdown();
	}

	private void endForShutdown() {
		if (active == null) {
			return;
		}
		if (active.ending == null) {
			active.engine.endAt(simulatedMicros(active));
			end(EndReason.SHUTDOWN);
		}
		else {
			tryToStore();
		}
		for (int attempt = 1; active != null && attempt < settings.shutdownAttempts(); attempt++) {
			try {
				Thread.sleep(settings.shutdownPause().toMillis());
			}
			catch (InterruptedException ex) {
				Thread.currentThread().interrupt();
				break;
			}
			tryToStore();
		}
		if (active != null) {
			LOG.error("Giving up: the results of run {} are lost, and it will show as interrupted", active.id);
		}
	}

	@Override
	public synchronized boolean isRunning() {
		return running;
	}

	@Override
	public int getPhase() {
		return PHASE;
	}

	// ---- Plumbing ----

	private <T> T onRunThread(Callable<T> task) {
		Future<T> future;
		try {
			future = executor.submit(task);
		}
		catch (RejectedExecutionException ex) {
			throw shuttingDown();
		}
		try {
			return future.get();
		}
		catch (ExecutionException ex) {
			if (ex.getCause() instanceof RuntimeException cause) {
				throw cause;
			}
			if (ex.getCause() instanceof Error error) {
				throw error;
			}
			throw new IllegalStateException(ex.getCause());
		}
		catch (InterruptedException ex) {
			Thread.currentThread().interrupt();
			throw new IllegalStateException("Interrupted while waiting for the simulation", ex);
		}
	}

	private static RunException alreadyActive(Long runId) {
		return new RunException(Reason.RUN_ACTIVE, "Run " + runId + " is active. Stop it before starting another.");
	}

	private static RunException shuttingDown() {
		return new RunException(Reason.SHUTTING_DOWN, "The backend is shutting down");
	}
}
