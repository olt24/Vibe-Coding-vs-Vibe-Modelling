package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.SlotKey;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimMachineView;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimulationView;
import com.fasterxml.jackson.databind.JsonNode;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import javax.annotation.PreDestroy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/** Starts, stops and restarts simulation runs and reads them back (SIM-3, SIM-6). Runs are never deleted (DAT-3). */
@Service
public class SimulationService {

	static final long TICK_MS = 250;
	/** How long a stop request waits for the run to end (MOD-7: every slot ends within 1 s). */
	static final long STOP_WAIT_MS = 1000;

	private static final Logger LOG = LoggerFactory.getLogger(SimulationService.class);

	private final SimulationRepository repository;
	private final Random random;
	private final SimulationEvents events;
	private final Map<Long, RunExecution> active = new ConcurrentHashMap<>();
	private final ScheduledExecutorService ticker = Executors.newSingleThreadScheduledExecutor(r -> {
		Thread t = new Thread(r, "dtps-sim-tick");
		t.setDaemon(true);
		return t;
	});

	@Autowired
	public SimulationService(SimulationRepository repository, ObjectProvider<SimulationEvents> events) {
		this(repository, new Random(), events.getIfAvailable(() -> SimulationEvents.NONE));
	}

	public SimulationService(SimulationRepository repository, Random random) {
		this(repository, random, SimulationEvents.NONE);
	}

	public SimulationService(SimulationRepository repository, Random random, SimulationEvents events) {
		this.repository = repository;
		this.random = random;
		this.events = events;
		ticker.scheduleAtFixedRate(this::tick, TICK_MS, TICK_MS, TimeUnit.MILLISECONDS);
	}

	/**
	 * Validates the configuration, creates the run in state RUNNING and starts it at once.
	 *
	 * @return the run as created (state RUNNING)
	 */
	public SimulationView start(JsonNode body) {
		return startNew(SimulationRequestParser.parse(body));
	}

	/** Starts a run from the content of a configuration file (SIM-9). */
	public SimulationView importFile(byte[] content) {
		return startNew(SimulationRequestParser.parseImport(RunConfigFile.read(content)));
	}

	/** The configuration of a run as it was started, with the seed it used (SIM-8). */
	public RunConfig configuration(long id) {
		return configOf(get(id));
	}

	private SimulationView startNew(RunConfig config) {
		if (config.randomSeed() == 0) {
			config = config.withSeed(1 + random.nextInt(Integer.MAX_VALUE)); // 1 to 2^31 - 1
		}
		return startConfigured(config);
	}

	private SimulationView startConfigured(RunConfig config) {
		SimulationRepository.InsertedRun inserted = repository.insertRun(config, LocalDateTime.now());
		SimulationView created = repository.find(inserted.simulationId()).orElseThrow();
		RunExecution run = new RunExecution(inserted.simulationId(), config, inserted.simMachineIds(), repository, events);
		active.put(inserted.simulationId(), run);
		events.runChanged(inserted.simulationId());
		run.start(() -> active.remove(inserted.simulationId()));
		return created;
	}

	/**
	 * Stops a RUNNING run (MOD-7) and waits up to a second for it to end.
	 *
	 * @throws NotFoundException for an unknown run
	 * @throws ConflictException if the run has already ended
	 */
	public SimulationView stop(long id) {
		get(id);
		RunExecution run = active.get(id);
		if (run == null || run.isEnded()) {
			throw new ConflictException("Simulation " + id + " has already ended and cannot be stopped");
		}
		run.stop();
		try {
			run.awaitEnd(STOP_WAIT_MS);
		} catch (InterruptedException e) {
			Thread.currentThread().interrupt();
		}
		return get(id);
	}

	/**
	 * Starts a new run with the same name, parameters, machines and seed as an ended run; the old run stays.
	 *
	 * @throws NotFoundException for an unknown run
	 * @throws ConflictException if the run is still running
	 */
	public SimulationView restart(long id) {
		SimulationView old = get(id);
		RunExecution run = active.get(id);
		if ("RUNNING".equals(old.state()) || (run != null && !run.isEnded())) {
			throw new ConflictException("Simulation " + id + " is still running and cannot be restarted");
		}
		return startConfigured(configOf(old));
	}

	private static RunConfig configOf(SimulationView old) {
		var c = old.simConfig();
		List<SlotKey> slots = old.simMachines().stream().map(SimMachineView::slotKey).map(SlotKey::fromKey).toList();
		return new RunConfig(old.name(), c.speedModifier(), old.fullSimulation(), old.machineKeys(), slots,
				(int) Math.round(c.errorChance() * 100), (int) Math.round(c.nonRecoverableErrorChance() * 100),
				c.maxRetriesPerPackage(), c.errorRecoveryTimeMs() / 1000, c.redPackagesCount(), c.bluePackagesCount(),
				com.SE.Vibe.Coding_Base.simulation.PackageOrder.valueOf(c.packageOrder()), c.randomSeed(), c.verboseLog());
	}

	/** All runs, oldest first, without their slots. */
	public List<SimulationView> list() {
		return repository.findAllSummaries();
	}

	public SimulationView get(long id) {
		return repository.find(id).orElseThrow(() -> new NotFoundException("Simulation " + id + " does not exist"));
	}

	/** The run while it is active. */
	RunExecution activeRun(long id) {
		return active.get(id);
	}

	private void tick() {
		for (RunExecution run : active.values()) {
			try {
				run.persistProgress();
			} catch (RuntimeException e) {
				LOG.warn("Progress of run {} could not be written: {}", run.simulationId(), e.toString());
			}
		}
	}

	@PreDestroy
	public void shutdown() {
		ticker.shutdownNow();
	}
}
