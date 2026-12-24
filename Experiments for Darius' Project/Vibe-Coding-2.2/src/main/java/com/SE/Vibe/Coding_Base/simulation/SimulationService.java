package com.SE.Vibe.Coding_Base.simulation;

import com.SE.Vibe.Coding_Base.simulation.ActiveRun.SlotRunner;
import com.SE.Vibe.Coding_Base.simulation.SimulationViews.ConfigView;
import com.SE.Vibe.Coding_Base.simulation.SimulationViews.Details;
import com.SE.Vibe.Coding_Base.simulation.SimulationViews.MachineView;
import com.SE.Vibe.Coding_Base.simulation.SimulationViews.Summary;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ThreadLocalRandom;
import java.util.concurrent.TimeUnit;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 * Creates and runs simulation runs in real time (MOD-2, MOD-3, MOD-4, MOD-8). One virtual thread coordinates a run and
 * one works per active slot; a full run works slot after slot, a partial run in parallel. A 250 ms tick and the ends of
 * slots and runs persist progress. The service knows nothing about the monitored machines (ING-7).
 */
@Service
public class SimulationService {

	private static final Logger log = LoggerFactory.getLogger(SimulationService.class);
	private static final long TICK_MS = 250;
	private static final long LOG_PUSH_NANOS = 1_000_000_000L;

	private final SimulationRepository repository;
	private final Map<Long, ActiveRun> active = new ConcurrentHashMap<>();
	private volatile PacerFactory pacerFactory = PacerFactory.REAL;
	private ScheduledExecutorService ticker;

	private final List<SimulationListener> listeners;

	public SimulationService(SimulationRepository repository) {
		this(repository, List.of());
	}

	@Autowired
	public SimulationService(SimulationRepository repository, ObjectProvider<SimulationListener> listeners) {
		this(repository, listeners.orderedStream().toList());
	}

	SimulationService(SimulationRepository repository, List<SimulationListener> listeners) {
		this.repository = repository;
		this.listeners = listeners;
	}

	/** For tests: replaces how slots are paced. */
	void setPacerFactory(PacerFactory factory) {
		this.pacerFactory = factory;
	}

	@PostConstruct
	void start() {
		ticker = Executors.newSingleThreadScheduledExecutor(r -> {
			Thread t = new Thread(r, "simulation-tick");
			t.setDaemon(true);
			return t;
		});
		ticker.scheduleWithFixedDelay(this::tick, TICK_MS, TICK_MS, TimeUnit.MILLISECONDS);
	}

	@PreDestroy
	void stop() {
		ticker.shutdownNow();
		List<ActiveRun> runs = new ArrayList<>(active.values());
		runs.forEach(r -> r.stop.countDown()); // release every waiting slot
		for (ActiveRun r : runs) {
			try {
				if (r.thread != null) {
					r.thread.join(2000);
				}
			} catch (InterruptedException e) {
				Thread.currentThread().interrupt();
				break;
			}
		}
	}

	// ---- API ----

	/** Creates a run, starts it at once and returns it in state RUNNING. */
	public Details create(RunRequest request) {
		long seed = request.seed() == 0 ? 1 + ThreadLocalRandom.current().nextLong(Integer.MAX_VALUE) : request.seed();
		SimConfig config = new SimConfig(request.speed(), request.errorChancePercent(),
				request.nonRecoverableErrorChancePercent(), request.maxRetries(), request.recoverySec(), request.red(),
				request.blue(), request.order(), seed, request.verbose());
		List<SlotDefinition> selected = request.full() ? Slots.ALL
				: Slots.ALL.stream().filter(s -> request.slotKeys().contains(s.key())).toList();

		long id = repository.insertSimulation(request.name(), request.full(), request.machineKeys(), LocalDateTime.now());
		repository.insertConfig(id, null, configView(config, null));
		ActiveRun run = new ActiveRun(id, config, request.full(), System.nanoTime(),
				Batch.create(config.redPackagesCount(), config.bluePackagesCount(), config.packageOrder(), seed));
		for (SlotDefinition def : selected) {
			long machineId = repository.insertMachine(id, def.key(), def.machineName(), def.lineIndex());
			repository.insertConfig(null, machineId, configView(config, def.processName()));
			run.slots.add(new SlotRunner(def, machineId));
		}
		repository.updateSimulation(id, "RUNNING", "", 0, 0, 0, selected.size());
		Details initial = repository.findDetails(id).orElseThrow();

		active.put(id, run);
		run.thread = Thread.ofVirtual().name("simulation-" + id).start(() -> execute(run));
		publishRun(id);
		return initial;
	}

	/**
	 * Stops a RUNNING run (SIM-6) and returns it once its slots have ended, which takes well under a second at any
	 * speed because every wait ends when the run's latch is released.
	 */
	public Details stop(long id) {
		ActiveRun run = active.get(id);
		if (run == null) {
			if (repository.findSummary(id).isEmpty()) {
				throw new NotFoundException("No simulation with the id " + id);
			}
			throw new ConflictException("The simulation has ended");
		}
		synchronized (run) {
			if (run.ended) {
				throw new ConflictException("The simulation has ended");
			}
			run.stopRequested = true;
		}
		run.stop.countDown();
		try {
			run.thread.join(2000);
		} catch (InterruptedException e) {
			Thread.currentThread().interrupt();
		}
		return repository.findDetails(id).orElseThrow();
	}

	/** Starts a new run with the name, parameters and actual seed of an ended one (SIM-7); the old run stays. */
	public Details restart(long id) {
		Details old = repository.findDetails(id, false)
				.orElseThrow(() -> new NotFoundException("No simulation with the id " + id));
		if ("RUNNING".equals(old.state())) {
			throw new ConflictException("The simulation is still running");
		}
		ConfigView c = old.config();
		List<String> slotKeys = old.fullSimulation() ? List.of() : old.machines().stream().map(MachineView::slotKey).toList();
		return create(new RunRequest(old.name(), c.speedModifier(), old.fullSimulation(), old.machineKeys(), slotKeys,
				percent(c.errorChance()), percent(c.nonRecoverableErrorChance()), c.maxRetriesPerPackage(),
				(int) (c.errorRecoveryTimeMs() / 1000), c.redPackagesCount(), c.bluePackagesCount(),
				PackageOrder.valueOf(c.packageOrder()), c.randomSeed(), c.verboseLog()));
	}

	private static int percent(double chance) {
		return (int) Math.round(chance * 100);
	}

	// ---- push ----

	private void publishRun(long id) {
		if (listeners.isEmpty()) {
			return;
		}
		repository.findDetails(id, false).ifPresent(d -> listeners.forEach(l -> notify(() -> l.onRun(d))));
	}

	private void publishLog(ActiveRun run, SlotRunner slot) {
		if (listeners.isEmpty()) {
			return;
		}
		slot.pushedLogVersion = slot.log.version();
		slot.lastLogPushNanos = System.nanoTime();
		List<String> lines = slot.log.window();
		listeners.forEach(l -> notify(() -> l.onLog(run.id, slot.definition.key(), lines)));
	}

	private void notify(Runnable call) {
		try {
			call.run();
		} catch (RuntimeException e) {
			log.error("A simulation listener failed", e);
		}
	}

	public List<Summary> list() {
		return repository.findSummaries();
	}

	public Optional<Details> get(long id) {
		return repository.findDetails(id);
	}

	private static ConfigView configView(SimConfig c, String processName) {
		return new ConfigView(c.speedModifier(), c.errorChancePercent() / 100.0, c.nonRecoverableErrorChancePercent() / 100.0,
				c.maxRetriesPerPackage(), c.errorRecoveryTimeSec() * 1000L, c.randomSeed(), c.redPackagesCount(),
				c.bluePackagesCount(), c.packageOrder().name(), c.verboseLog(), processName);
	}

	// ---- execution ----

	private void execute(ActiveRun run) {
		try {
			if (run.full) {
				for (SlotRunner slot : run.slots) {
					if (run.stopRequested) {
						break; // slots that have not started never start (SIM-6)
					}
					runSlot(run, slot);
					if (slot.finalResult.outcome() != SlotOutcome.COMPLETED) {
						break; // a permanent failure ends the run at once; later slots never start (MOD-2)
					}
				}
			} else {
				List<Thread> threads = new ArrayList<>();
				for (SlotRunner slot : run.slots) {
					threads.add(Thread.ofVirtual().name("simulation-" + run.id + "-" + slot.definition.key()).start(() -> {
						try {
							runSlot(run, slot);
						} catch (Throwable t) {
							fail(run, t);
						}
					}));
				}
				for (Thread t : threads) {
					t.join();
				}
			}
		} catch (InterruptedException e) {
			Thread.currentThread().interrupt();
			fail(run, e);
		} catch (Throwable t) {
			fail(run, t);
		}
		finish(run);
	}

	private void fail(ActiveRun run, Throwable t) {
		log.error("Simulation {} failed unexpectedly", run.id, t);
		if (run.error == null) {
			run.error = t;
		}
		run.stop.countDown(); // end the other slots
	}

	private void runSlot(ActiveRun run, SlotRunner slot) {
		slot.startNanos = System.nanoTime();
		Pacer pacer = pacerFactory.create(slot.startNanos, run.config.speedModifier(), run.stop);
		slot.processor = new SlotProcessor(slot.definition, run.config, Batch.copy(run.batch), run.config.randomSeed(),
				pacer, slot.log);
		persistSlot(run, slot);
		SlotResult result = slot.processor.run();
		slot.endNanos = System.nanoTime();
		slot.finalResult = result;
		persistSlot(run, slot);
		publishLog(run, slot);
	}

	/** Ends the run: decides its state and reason and persists the final rows synchronously. */
	private void finish(ActiveRun run) {
		SlotRunner stopLogged = null;
		synchronized (run) {
			boolean stopped = run.error == null && wasStopped(run);
			if (stopped) {
				stopLogged = stopLineTarget(run);
				if (stopLogged != null) {
					stopLogged.log.add("Stopped by user"); // once, as the last line of the latest running slot (I-13)
				}
			}
			for (SlotRunner slot : run.slots) {
				if (slot.started()) {
					persistSlot(run, slot);
				}
			}
			run.ended = true;
			List<SlotResult> results = results(run);
			String state;
			String reason = "";
			if (run.error != null) {
				state = "FAILED";
				reason = "Internal error: " + run.error.getMessage();
			} else {
				SlotResult failure = run.full
						? results.stream().filter(r -> r.outcome() == SlotOutcome.FAILED).findFirst().orElse(null)
						: ModelRunner.firstFailure(results);
				boolean allDone = results.size() == run.slots.size()
						&& results.stream().allMatch(r -> r.outcome() == SlotOutcome.COMPLETED);
				if (stopped) {
					state = "FAILED";
					reason = "Stopped by user";
				} else if (failure != null) {
					state = "FAILED";
					reason = failure.failureReason();
				} else {
					state = allDone ? "FINISHED" : "FAILED";
				}
			}
			persistRun(run, state, reason);
			active.remove(run.id);
		}
		if (stopLogged != null) {
			publishLog(run, stopLogged); // the window now ends with the stop line
		}
		publishRun(run.id);
	}

	/** True if a slot was stopped, or a requested stop kept slots from starting or finishing. */
	private static boolean wasStopped(ActiveRun run) {
		List<SlotResult> results = results(run);
		if (results.stream().anyMatch(r -> r.outcome() == SlotOutcome.STOPPED)) {
			return true;
		}
		boolean allDone = results.size() == run.slots.size()
				&& results.stream().allMatch(r -> r.outcome() == SlotOutcome.COMPLETED);
		return run.stopRequested && !allDone && results.stream().noneMatch(r -> r.outcome() == SlotOutcome.FAILED);
	}

	/** The stopped slot latest in line order; if none was stopped, the last slot that started. */
	private static SlotRunner stopLineTarget(ActiveRun run) {
		SlotRunner target = null;
		for (SlotRunner slot : run.slots) {
			if (slot.finalResult != null && slot.finalResult.outcome() == SlotOutcome.STOPPED) {
				target = slot;
			}
		}
		if (target == null) {
			for (SlotRunner slot : run.slots) {
				if (slot.started()) {
					target = slot;
				}
			}
		}
		return target;
	}

	/** The results of the started slots: final ones, or the current values of running slots. */
	private static List<SlotResult> results(ActiveRun run) {
		List<SlotResult> results = new ArrayList<>();
		for (SlotRunner slot : run.slots) {
			if (slot.started()) {
				results.add(slot.finalResult != null ? slot.finalResult : slot.processor.snapshot());
			}
		}
		return results;
	}

	private void persistSlot(ActiveRun run, SlotRunner slot) {
		synchronized (run) {
			SlotProcessor processor = slot.processor;
			SlotResult r = slot.finalResult != null ? slot.finalResult : processor.snapshot();
			boolean over = slot.finalResult != null;
			long endNanos = over ? slot.endNanos : System.nanoTime();
			long realMs = (endNanos - slot.startNanos) / 1_000_000L;
			long duration = over && r.outcome() != SlotOutcome.STOPPED ? Math.max(1, realMs / 1000) : 0;
			repository.updateMachine(slot.machineId, r.currentState(), r.running(), processor.attributes());
			repository.saveResult(slot.machineId, r, realMs, duration);
			long logVersion = slot.log.version();
			if (logVersion != slot.persistedLogVersion) {
				repository.saveLog(slot.machineId, slot.log.window());
				slot.persistedLogVersion = logVersion;
			}
		}
	}

	private void persistRun(ActiveRun run, String state, String reason) {
		List<SlotResult> results = results(run);
		long total = results.stream().mapToLong(SlotResult::consumptionWh).sum();
		int count = run.ended ? results.size() : run.slots.size();
		long avg = count == 0 ? 0 : Math.floorDiv(total, count);
		long seconds = (System.nanoTime() - run.startNanos) / 1_000_000_000L;
		long duration = run.ended ? Math.max(1, seconds) : seconds;
		repository.updateSimulation(run.id, state, reason, duration, total, avg, count);
	}

	private void tick() {
		try {
			for (ActiveRun run : active.values()) {
				synchronized (run) {
					if (run.ended) {
						continue;
					}
					for (SlotRunner slot : run.slots) {
						if (slot.started() && slot.finalResult == null) {
							persistSlot(run, slot);
						}
					}
					persistRun(run, "RUNNING", "");
				}
				publishRun(run.id);
				long now = System.nanoTime();
				for (SlotRunner slot : run.slots) {
					if (slot.started() && slot.log.version() != slot.pushedLogVersion
							&& now - slot.lastLogPushNanos >= LOG_PUSH_NANOS) {
						publishLog(run, slot);
					}
				}
			}
		} catch (RuntimeException e) {
			log.error("Simulation tick failed", e);
		}
	}
}
