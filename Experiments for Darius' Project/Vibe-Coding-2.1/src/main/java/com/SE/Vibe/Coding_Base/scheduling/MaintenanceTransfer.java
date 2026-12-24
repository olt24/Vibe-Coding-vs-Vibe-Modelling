package com.SE.Vibe.Coding_Base.scheduling;

import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.function.Function;
import java.util.stream.Collectors;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import com.SE.Vibe.Coding_Base.monitoring.MaintenanceService;

/**
 * Carries the dates of the schedules applied to monitoring over to their machines (SRS SCH-8): the latest
 * occurrence up to now is the last maintenance, the earliest one after now the one that is due. Machines
 * without an applied schedule keep what they have.
 */
@Component
public class MaintenanceTransfer {

	/** MAINTENANCE_APPLY_INTERVAL, in real time. */
	static final long APPLY_INTERVAL_MS = 30 * 60 * 1000;

	private final ScheduleRepository repository;
	private final MaintenanceService maintenance;
	private final Clock clock;

	public MaintenanceTransfer(ScheduleRepository repository, MaintenanceService maintenance, Clock clock) {
		this.repository = repository;
		this.maintenance = maintenance;
		this.clock = clock;
	}

	/**
	 * Transfers the dates of all applied schedules as they are now. Synchronized, and reading the schedules
	 * inside, so that a timed run cannot write older dates over those of a save that happened meanwhile.
	 * The first timed run is one interval after the start, when there can first be anything to move on.
	 */
	@Scheduled(fixedRate = APPLY_INTERVAL_MS, initialDelay = APPLY_INTERVAL_MS)
	public synchronized void transfer() {
		LocalDateTime now = LocalDateTime.now(clock);
		Map<String, List<Schedule>> applied = repository.findAll().stream()
				.filter(Schedule::applyToMonitoring)
				.collect(Collectors.groupingBy(schedule -> schedule.machine().machineId()));
		maintenance.setMaintenanceDates(applied.entrySet().stream()
				.collect(Collectors.toMap(Map.Entry::getKey, entry -> datesOf(entry.getValue(), now))));
	}

	private static MaintenanceService.Dates datesOf(List<Schedule> schedules, LocalDateTime now) {
		// The first instant that is after now rather than at it.
		LocalDateTime later = now.plusNanos(1);
		return new MaintenanceService.Dates(
				date(schedules, schedule -> Occurrences.latest(schedule, now), Comparator.reverseOrder()),
				date(schedules, schedule -> Occurrences.next(schedule, later), Comparator.naturalOrder()));
	}

	/** The date of the first of the occurrences in the given order, or null if no schedule has one. */
	private static LocalDate date(List<Schedule> schedules, Function<Schedule, LocalDateTime> occurrence,
			Comparator<LocalDateTime> order) {
		return schedules.stream()
				.map(occurrence)
				.filter(Objects::nonNull)
				.min(order)
				.map(LocalDateTime::toLocalDate)
				.orElse(null);
	}
}
