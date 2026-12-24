package com.SE.Vibe.Coding_Base.monitoring;

import com.SE.Vibe.Coding_Base.ingestion.AcceptedMessageListener;
import com.SE.Vibe.Coding_Base.ingestion.MachineChangeListener;
import com.SE.Vibe.Coding_Base.ingestion.MachineStateListener;
import com.SE.Vibe.Coding_Base.ingestion.StatsChangeListener;
import java.math.BigDecimal;
import java.time.Clock;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.stereotype.Service;

/**
 * Invented metrics and health score: counts accepted messages per machine and adds to the CO2 and energy totals at
 * every STATS_UPDATE_INTERVAL-th message (MON-5), and keeps the health score up to date (MON-6). Persists the
 * global statistics. Counters and totals start at 0 when the backend starts.
 */
@Service
public class MonitoringStats implements AcceptedMessageListener, MachineStateListener {

	/** STATS_UPDATE_INTERVAL: messages of a machine per step of the totals. */
	public static final int STATS_UPDATE_INTERVAL = 100;

	private static final Logger log = LoggerFactory.getLogger(MonitoringStats.class);

	private final MachineRegistry registry;
	private final MonitoringMachineRepository machines;
	private final GlobalStatsRepository statsRepository;
	private final Clock clock;
	private final List<StatsChangeListener> statsListeners;
	private final List<MachineChangeListener> machineListeners;

	private final Map<String, Long> counts = new HashMap<>();
	private Map<String, Long> lastLogged = new HashMap<>();
	private BigDecimal co2 = BigDecimal.ZERO;
	private BigDecimal energy = BigDecimal.ZERO;
	private int healthScore = HealthScore.UNKNOWN;
	private ScheduledExecutorService logger;

	public MonitoringStats(MachineRegistry registry, MonitoringMachineRepository machines,
			GlobalStatsRepository statsRepository, Clock clock, ObjectProvider<StatsChangeListener> statsListeners,
			ObjectProvider<MachineChangeListener> machineListeners) {
		this.registry = registry;
		this.machines = machines;
		this.statsRepository = statsRepository;
		this.clock = clock;
		this.statsListeners = statsListeners.orderedStream().toList();
		this.machineListeners = machineListeners.orderedStream().toList();
	}

	@PostConstruct
	void start() {
		logger = Executors.newSingleThreadScheduledExecutor(r -> {
			Thread t = new Thread(r, "count-log");
			t.setDaemon(true);
			return t;
		});
		logger.scheduleWithFixedDelay(() -> logCounts(), 10, 10, TimeUnit.SECONDS);
	}

	@PreDestroy
	void stop() {
		logger.shutdownNow();
	}

	@Override
	public synchronized void onAccepted(MonitoringMachine machine, String signal) {
		long n = counts.merge(machine.getMachineId(), 1L, Long::sum);
		if (n % STATS_UPDATE_INTERVAL == 0) {
			co2 = co2.add(BigDecimal.valueOf(machine.getCo2PerEvent()).multiply(BigDecimal.valueOf(STATS_UPDATE_INTERVAL)));
			energy = energy.add(BigDecimal.valueOf(machine.getElectricityKwhPerEvent())
					.multiply(BigDecimal.valueOf(STATS_UPDATE_INTERVAL)));
			persist();
		}
	}

	@Override
	public synchronized void onStateChanged(MonitoringMachine machine) {
		recomputeHealth();
	}

	/**
	 * Sets the maintenance dates of a machine ({@code lastMaintenance}: a date or "Never", {@code maintenanceDue}: a
	 * date or "Unknown"), persists the machine and recomputes the health score (SCH-8).
	 */
	public synchronized void applyMaintenance(String machineId, String lastMaintenance, String maintenanceDue) {
		MonitoringMachine m = registry.machines().stream().filter(x -> x.getMachineId().equals(machineId)).findFirst()
				.orElseThrow(() -> new IllegalArgumentException("Unknown machine " + machineId));
		check(lastMaintenance, "Never");
		check(maintenanceDue, "Unknown");
		m.setLastMaintenance(lastMaintenance);
		m.setMaintenanceDue(maintenanceDue);
		machines.update(m);
		for (MachineChangeListener l : machineListeners) {
			l.onMachineChanged(m, false);
		}
		recomputeHealth();
	}

	private static void check(String value, String placeholder) {
		if (value.equals(placeholder)) {
			return;
		}
		try {
			LocalDate.parse(value);
		} catch (DateTimeParseException e) {
			throw new IllegalArgumentException("Not a date (yyyy-MM-dd) or '" + placeholder + "': " + value);
		}
	}

	/** Recomputes the health score from the live machines and persists it if it changed. */
	public synchronized void recomputeHealth() {
		int next = HealthScore.compute(registry.machines(), LocalDate.now(clock));
		if (next != healthScore) {
			healthScore = next;
			persist();
		}
	}

	private void persist() {
		GlobalStats stats = new GlobalStats(healthScore, co2.doubleValue(), energy.doubleValue());
		statsRepository.update(stats);
		for (StatsChangeListener l : statsListeners) {
			l.onStatsChanged(stats);
		}
	}

	public synchronized long count(String machineId) {
		return counts.getOrDefault(machineId, 0L);
	}

	public synchronized int healthScore() {
		return healthScore;
	}

	public synchronized BigDecimal totalCo2() {
		return co2;
	}

	public synchronized BigDecimal totalEnergy() {
		return energy;
	}

	/** Logs the count of every machine, but only if a count changed since the last log; returns whether it logged. */
	synchronized boolean logCounts() {
		if (counts.equals(lastLogged)) {
			return false;
		}
		lastLogged = new HashMap<>(counts);
		StringBuilder line = new StringBuilder("Accepted messages: ");
		boolean first = true;
		for (MonitoringMachine m : registry.machines()) {
			line.append(first ? "" : ", ").append(m.getDisplayName()).append('=').append(count(m.getMachineId()));
			first = false;
		}
		log.info(line.toString());
		return true;
	}
}
