package com.SE.Vibe.Coding_Base.simulation;

import java.time.Clock;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ThreadLocalRandom;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

import javax.annotation.PreDestroy;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.SE.Vibe.Coding_Base.config.ConflictException;
import com.SE.Vibe.Coding_Base.config.InvalidRequestException;
import com.SE.Vibe.Coding_Base.config.NotFoundException;
import com.SE.Vibe.Coding_Base.push.PushHandler;

/**
 * Creates, runs, stops, restarts and reads simulation runs. Active runs are written to the database and
 * pushed every quarter second, their new log lines every second; reads come from the database. A run never
 * touches the monitored line (SRS ING-7).
 */
@Service
public class SimulationService {

	static final long TICK_MILLIS = 250;
	/** Log windows are sent every so many ticks: once a second, well within LOG_FLUSH_INTERVAL. */
	static final int TICKS_PER_LOG_FLUSH = 4;

	private static final Logger LOG = LoggerFactory.getLogger(SimulationService.class);
	private static final DateTimeFormatter START_TIME = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS");

	private final SimulationRepository repository;
	private final Clock clock;
	private final PushHandler push;
	/** The runs whose final state has not been stored yet. */
	private final Map<Long, RunExecution> active = new ConcurrentHashMap<>();
	private final ScheduledExecutorService ticker = Executors.newSingleThreadScheduledExecutor(
			Thread.ofPlatform().name("run-tick").daemon().factory());
	private long ticks;

	public SimulationService(SimulationRepository repository, Clock clock, PushHandler push) {
		this.repository = repository;
		this.clock = clock;
		this.push = push;
		ticker.scheduleAtFixedRate(this::tick, TICK_MILLIS, TICK_MILLIS, TimeUnit.MILLISECONDS);
	}

	/** Creates a run in state RUNNING, starts it and returns it as created (SRS SIM-3). */
	public Simulation start(SimulationRequest request) {
		int seed = request.randomSeed() != 0 ? request.randomSeed()
				: ThreadLocalRandom.current().nextInt(Integer.MAX_VALUE) + 1;
		SimulationParameters parameters = request.parameters(seed);
		List<Workpiece> batch = batch(parameters);
		Simulation stored = repository.insert(newRun(request, parameters));
		RunExecution execution = new RunExecution(stored, batch, parameters, repository, push, clock);
		active.put(execution.id(), execution);
		execution.start();
		return stored.withoutLogs();
	}

	/** Stops a running run and returns it as ended (SRS SIM-6, MOD-7). */
	public Simulation stop(long simulationId) throws InterruptedException {
		RunExecution execution = active.get(simulationId);
		if (execution != null && execution.stop()) {
			return get(simulationId);
		}
		get(simulationId);
		throw new ConflictException("Run " + simulationId + " is not running");
	}

	/** Starts a new run with the name, parameters and seed of an ended one, which stays (SRS SIM-6). */
	public Simulation restart(long simulationId) {
		Simulation old = get(simulationId);
		if (old.state() == RunState.RUNNING) {
			throw new ConflictException("Run " + simulationId + " is still running");
		}
		return start(requestOf(old));
	}

	/** The configuration of a run as it is exported (SRS SIM-8). */
	public RunConfigurationFile configurationOf(long simulationId) {
		return RunConfigurationFile.of(requestOf(get(simulationId)));
	}

	/** All runs, without their action logs. */
	public List<Simulation> all() {
		return repository.findAll();
	}

	public Simulation get(long simulationId) {
		return repository.find(simulationId)
				.orElseThrow(() -> new NotFoundException("There is no run " + simulationId));
	}

	private static SimulationRequest requestOf(Simulation run) {
		SimConfig config = run.config();
		List<SlotType> slots = run.machines().stream()
				.map(machine -> SlotType.byKey(machine.slotKey()).orElseThrow())
				.collect(Collectors.toList());
		return new SimulationRequest(run.name(), config.speedModifier(), run.fullSimulation(), run.machineKeys(), slots,
				(int) Math.round(config.errorChance() * 100),
				(int) Math.round(config.nonRecoverableErrorChance() * 100), config.maxRetriesPerPackage(),
				Math.toIntExact(config.errorRecoveryTimeMs() / 1_000), config.redPackagesCount(),
				config.bluePackagesCount(), config.packageOrder(), config.randomSeed(), config.verboseLog());
	}

	private static List<Workpiece> batch(SimulationParameters parameters) {
		try {
			return Batch.of(parameters);
		} catch (OutOfMemoryError tooLarge) {
			// The one allocation that failed is not kept, so the backend carries on.
			throw new InvalidRequestException("The batch is too large to hold its random order in memory");
		}
	}

	private Simulation newRun(SimulationRequest request, SimulationParameters parameters) {
		SimConfig config = new SimConfig(null, request.simulationSpeed(), parameters.errorChancePercent() / 100.0,
				parameters.nonRecoverableErrorChancePercent() / 100.0, parameters.maxRetriesPerPackage(),
				parameters.errorRecoveryTimeMs(), parameters.randomSeed(), parameters.redPackagesCount(),
				parameters.bluePackagesCount(), parameters.packageOrder(), request.verboseLog(), null);
		List<SimMachineData> machines = request.slots().stream()
				.map(slot -> new SimMachineData(null, slot.machineName(), slot.key(), SlotState.INIT.name(), false,
						config.forProcess(slot.processName()), slot.newMachine().internalAttributes(), null, List.of()))
				.collect(Collectors.toList());
		return new Simulation(null, request.simulationName(), RunState.RUNNING, null, request.allMachines(),
				request.machineKeys(), LocalDateTime.now(clock).format(START_TIME), 0, 0, 0, machines.size(), config,
				machines);
	}

	private void tick() {
		boolean flushLogs = ++ticks % TICKS_PER_LOG_FLUSH == 0;
		for (RunExecution run : active.values()) {
			try {
				run.persist();
				if (flushLogs) {
					run.flushLogs();
				}
				if (run.closed()) {
					active.remove(run.id());
				}
			} catch (RuntimeException failure) {
				// A failed write must not end the ticker; the next one tries again.
				LOG.error("A run could not be stored", failure);
			}
		}
	}

	@PreDestroy
	void shutDown() {
		ticker.shutdownNow();
		active.values().forEach(run -> {
			try {
				run.shutDown();
			} catch (InterruptedException interrupted) {
				Thread.currentThread().interrupt();
			}
		});
	}
}
