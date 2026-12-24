package com.SE.Vibe.Coding_Base.scheduling;

import com.SE.Vibe.Coding_Base.monitoring.HealthScoreService;
import com.SE.Vibe.Coding_Base.monitoring.LineOrder;
import com.SE.Vibe.Coding_Base.monitoring.MachineChangeListener;
import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

/**
 * Transfers maintenance dates from the applied schedules to the monitored machines (SCH-8). A machine without an
 * applied schedule keeps what it has.
 */
@Service
public class MaintenanceTransfer {

	/** MAINTENANCE_APPLY_INTERVAL: 30 minutes. */
	static final long INTERVAL_MS = 30 * 60 * 1000;

	private static final Logger LOG = LoggerFactory.getLogger(MaintenanceTransfer.class);

	private final ScheduleRepository repository;
	private final HealthScoreService health;
	private final List<MachineChangeListener> listeners;
	private final Clock clock;

	@Autowired
	public MaintenanceTransfer(ScheduleRepository repository, HealthScoreService health,
			ObjectProvider<MachineChangeListener> listeners, Clock clock) {
		this(repository, health, listeners.orderedStream().toList(), clock);
	}

	MaintenanceTransfer(ScheduleRepository repository, HealthScoreService health, List<MachineChangeListener> listeners,
			Clock clock) {
		this.repository = repository;
		this.health = health;
		this.listeners = List.copyOf(listeners);
		this.clock = clock;
	}

	/** Synchronized, and reading inside the lock, so that an older run cannot overwrite a newer one. */
	@Scheduled(fixedRate = INTERVAL_MS)
	public synchronized void run() {
		LocalDateTime now = LocalDateTime.now(clock);
		Map<String, List<Schedule>> applied = repository.findAll().stream().filter(Schedule::applyToMonitoring)
				.collect(Collectors.groupingBy(Schedule::machine, LinkedHashMap::new, Collectors.toList()));
		applied.forEach((machine, schedules) -> apply(machine, schedules, now));
		health.recompute(); // also keeps the score current as days pass (I-21)
	}

	private void apply(String scheduleKey, List<Schedule> schedules, LocalDateTime now) {
		LocalDate last = schedules.stream().map(s -> Occurrences.previous(s, now).orElse(null)).filter(Objects::nonNull)
				.max(LocalDateTime::compareTo).map(LocalDateTime::toLocalDate).orElse(null);
		LocalDate due = schedules.stream().map(s -> Occurrences.next(s, now.plusNanos(1)).orElse(null))
				.filter(Objects::nonNull).min(LocalDateTime::compareTo).map(LocalDateTime::toLocalDate).orElse(null);
		// schedule keys and machine IDs are both listed in line order (Table 1.2)
		String machineId = LineOrder.MACHINE_IDS.get(ScheduleRequestParser.MACHINES.indexOf(scheduleKey));
		try {
			health.applyMaintenanceDates(machineId, last, due)
					.ifPresent(machine -> listeners.forEach(l -> l.onMachineChanged(machine, false)));
		} catch (IllegalArgumentException e) {
			LOG.warn("Maintenance dates for {} not applied: {}", scheduleKey, e.getMessage());
		}
	}
}
