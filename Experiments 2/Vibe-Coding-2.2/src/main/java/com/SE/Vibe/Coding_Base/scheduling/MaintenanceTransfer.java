package com.SE.Vibe.Coding_Base.scheduling;

import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringStats;
import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

/**
 * Transfers maintenance dates from the schedules that are applied to monitoring to the monitored machines (SCH-8,
 * I-18, I-21). For each machine with at least one applied schedule, confirmed or not, {@code lastMaintenance} becomes
 * the date of the latest occurrence at or before now and {@code maintenanceDue} the date of the earliest one after
 * now; other machines keep their values. The health score follows through {@link MonitoringStats}.
 */
@Service
public class MaintenanceTransfer {

	/** MAINTENANCE_APPLY_INTERVAL in minutes. */
	public static final long APPLY_INTERVAL_MINUTES = 30;

	/** Table 1.2: schedule key to machine ID. */
	public static final Map<String, String> MACHINE_IDS = Map.of(
			"sortingLine", "SortingLine01",
			"vacuumGripper1", "VacuumGripper01",
			"conveyorBelt", "ConveyorBelt01",
			"vacuumGripper2", "VacuumGripper02",
			"multiProcessing", "MultiProcessing01",
			"highBay", "HighBay01");

	private static final Logger log = LoggerFactory.getLogger(MaintenanceTransfer.class);

	/** The two values written to a machine. */
	public record Dates(String lastMaintenance, String maintenanceDue) {
	}

	private final ScheduleRepository repository;
	private final MachineRegistry registry;
	private final MonitoringStats stats;
	private final Clock clock;
	private ScheduledExecutorService executor;

	public MaintenanceTransfer(ScheduleRepository repository, MachineRegistry registry, MonitoringStats stats, Clock clock) {
		this.repository = repository;
		this.registry = registry;
		this.stats = stats;
		this.clock = clock;
	}

	@PostConstruct
	void start() {
		executor = Executors.newSingleThreadScheduledExecutor(r -> {
			Thread t = new Thread(r, "maintenance-transfer");
			t.setDaemon(true);
			return t;
		});
		schedule(executor);
	}

	@PreDestroy
	void stop() {
		executor.shutdownNow();
	}

	/** Runs the transfer every MAINTENANCE_APPLY_INTERVAL, the first time after one interval. */
	void schedule(ScheduledExecutorService on) {
		on.scheduleAtFixedRate(this::runSafely, APPLY_INTERVAL_MINUTES, APPLY_INTERVAL_MINUTES, TimeUnit.MINUTES);
	}

	private void runSafely() {
		try {
			transfer();
		} catch (RuntimeException e) {
			log.error("The maintenance transfer failed", e);
		}
	}

	/** The dates for a machine from its applied schedules; null if there are none. Occurrences are not limited by the horizon. */
	public static Dates dates(List<Schedule> applied, LocalDateTime now) {
		if (applied.isEmpty()) {
			return null;
		}
		LocalDateTime last = null;
		LocalDateTime due = null;
		for (Schedule s : applied) {
			OccurrenceCalculator.Around around = OccurrenceCalculator.around(s, now);
			if (around.last() != null && (last == null || around.last().isAfter(last))) {
				last = around.last();
			}
			if (around.next() != null && (due == null || around.next().isBefore(due))) {
				due = around.next();
			}
		}
		return new Dates(last == null ? "Never" : last.toLocalDate().toString(), due == null ? "Unknown" : due.toLocalDate().toString());
	}

	/** Transfers the dates of every machine that has an applied schedule. */
	public synchronized void transfer() {
		LocalDateTime now = LocalDateTime.now(clock);
		List<Schedule> applied = repository.findAll().stream().filter(Schedule::applyToMonitoring).toList();
		for (Map.Entry<String, String> entry : MACHINE_IDS.entrySet()) {
			String machineId = entry.getValue();
			MonitoringMachine machine = registry.machines().stream().filter(m -> m.getMachineId().equals(machineId)).findFirst().orElse(null);
			if (machine == null) {
				continue;
			}
			Dates dates = dates(applied.stream().filter(s -> s.machine().equals(entry.getKey())).toList(), now);
			if (dates == null) {
				continue; // no applied schedule: the machine keeps its values
			}
			if (!dates.lastMaintenance().equals(machine.getLastMaintenance()) || !dates.maintenanceDue().equals(machine.getMaintenanceDue())) {
				stats.applyMaintenance(machineId, dates.lastMaintenance(), dates.maintenanceDue());
			}
		}
	}
}
