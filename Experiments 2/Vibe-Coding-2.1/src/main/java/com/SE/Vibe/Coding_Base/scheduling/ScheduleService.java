package com.SE.Vibe.Coding_Base.scheduling;

import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.SE.Vibe.Coding_Base.config.InvalidRequestException;
import com.SE.Vibe.Coding_Base.config.NotFoundException;
import com.SE.Vibe.Coding_Base.push.PushHandler;

/** Holds the schedules. Every change is announced over the WebSocket, so open views load them again. */
@Service
public class ScheduleService {

	private final ScheduleRepository repository;
	private final Clock clock;
	private final PushHandler push;

	private final MaintenanceTransfer maintenanceTransfer;

	public ScheduleService(ScheduleRepository repository, Clock clock, PushHandler push,
			MaintenanceTransfer maintenanceTransfer) {
		this.maintenanceTransfer = maintenanceTransfer;
		this.repository = repository;
		this.clock = clock;
		this.push = push;
	}

	public Schedule create(Schedule schedule) {
		Schedule stored = repository.insert(schedule);
		if (stored.applyToMonitoring()) {
			maintenanceTransfer.transfer();
		}
		changed();
		return stored;
	}

	/**
	 * Changes a schedule (SRS SCH-5). Its time is confirmed if it already was, if the time of day changes or if
	 * the user picked a suggested one (I-19). Synchronized, so that no save loses another's confirmation.
	 */
	public synchronized Schedule update(long id, ScheduleUpdate update) {
		Schedule old = repository.find(id).orElseThrow(() -> unknown(id));
		Schedule changed = update.schedule().withId(id);
		boolean confirmed = old.exactTimeSpecified() || update.timePicked()
				|| !changed.startTime().toLocalTime().equals(old.startTime().toLocalTime());
		changed = changed.withConfirmation(confirmed);
		repository.update(changed);
		// After every save (SRS SCH-8), whatever it changed.
		maintenanceTransfer.transfer();
		changed();
		return changed;
	}

	public synchronized void delete(long id) {
		if (!repository.delete(id)) {
			throw unknown(id);
		}
		changed();
	}

	/** All schedules in creation order. */
	public List<Schedule> all() {
		return repository.findAll();
	}

	/** All schedules in creation order, each with its next occurrence from now on. */
	public List<ListedSchedule> listed() {
		LocalDateTime now = LocalDateTime.now(clock);
		return all().stream()
				.map(schedule -> new ListedSchedule(schedule, Occurrences.next(schedule, now)))
				.collect(Collectors.toList());
	}

	/**
	 * The occurrences of all schedules on the days from {@code from} to {@code to}, ordered by time; a missing
	 * day means today.
	 */
	public OccurrenceRange occurrences(LocalDate from, LocalDate to) {
		LocalDate today = LocalDate.now(clock);
		LocalDate first = from == null ? today : from;
		LocalDate last = to == null ? today : to;
		if (last.isBefore(first)) {
			throw new InvalidRequestException("to must not be before from");
		}
		List<Occurrence> found = all().stream()
				.flatMap(schedule -> Occurrences.between(schedule, first, last).stream()
						.map(time -> new Occurrence(schedule.id(), schedule.description(), schedule.machine(), time,
								schedule.exactTimeSpecified())))
				// Stable: occurrences at the same time keep the creation order of their schedules.
				.sorted(Comparator.comparing(Occurrence::start))
				.collect(Collectors.toList());
		return new OccurrenceRange(today, first, last, found);
	}

	/** The simulated throughput timeline of the machine for the current month (SRS SCH-9). */
	public Timeline timeline(ScheduleMachine machine) {
		return Timeline.of(machine, YearMonth.now(clock));
	}

	public String csv() {
		return ScheduleCsv.of(all());
	}

	private static NotFoundException unknown(long id) {
		return new NotFoundException("There is no schedule " + id);
	}

	private void changed() {
		push.broadcast("schedules", null);
	}
}
