package com.SE.Vibe.Coding_Base.scheduling;

import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.stereotype.Service;

/** Creates and reads schedules (SCH-1, SCH-2, SCH-7). */
@Service
public class ScheduleService {

	private static final Logger log = LoggerFactory.getLogger(ScheduleService.class);

	/** One occurrence of a schedule in a calendar range. */
	public record Occurrence(long scheduleId, String description, String machine, String startTime, boolean exactTimeSpecified) {
	}

	private final ScheduleRepository repository;
	private final Clock clock;
	private final MaintenanceTransfer transfer;
	private final List<SchedulesListener> listeners;

	public ScheduleService(ScheduleRepository repository, Clock clock, MaintenanceTransfer transfer,
			ObjectProvider<SchedulesListener> listeners) {
		this.repository = repository;
		this.clock = clock;
		this.transfer = transfer;
		this.listeners = listeners.orderedStream().toList();
	}

	/** Creates a schedule at 00:00 of its date, unconfirmed and not applied to monitoring (SCH-1, I-18). */
	public Schedule create(ScheduleRequest r) {
		Schedule s = new Schedule(0, r.description(), r.machine(), r.duration(), r.durationUnit(), r.repeatEvery(),
				r.repeatUnit(), r.startDate().atStartOfDay(), false, false);
		long id = repository.insert(s);
		transfer.transfer(); // SCH-8: also for a schedule created applied (the form never does)
		changed();
		return new Schedule(id, s.description(), s.machine(), s.duration(), s.durationUnit(), s.repeatEvery(),
				s.repeatUnit(), s.startTime(), false, false);
	}

	/** The month of the backend clock (I-17). */
	public java.time.YearMonth currentMonth() {
		return java.time.YearMonth.now(clock);
	}

	public List<Schedule> list() {
		return repository.findAll();
	}

	/** The JSON view with the next occurrence at or after now by the backend clock (I-17). */
	public Schedule.View view(Schedule s) {
		return s.view(OccurrenceCalculator.next(s, LocalDateTime.now(clock)));
	}

	/**
	 * Saves an edit (SCH-5, I-19). The schedule becomes confirmed if it already was, if the hour or minute of its start
	 * changed, or if a time was picked; a changed date alone does not confirm it.
	 */
	public Schedule update(long id, ScheduleUpdate u) {
		Schedule old = repository.findById(id).orElseThrow(() -> new ScheduleNotFoundException("No schedule with the id " + id));
		boolean timeChanged = !old.startTime().toLocalTime().equals(u.startTime().toLocalTime());
		boolean confirmed = old.exactTimeSpecified() || timeChanged || u.timePicked();
		Schedule saved = new Schedule(id, u.description(), u.machine(), u.duration(), u.durationUnit(), u.repeatEvery(),
				u.repeatUnit(), u.startTime(), confirmed, u.applyToMonitoring());
		repository.update(saved);
		transfer.transfer(); // SCH-8: after every save
		changed();
		return saved;
	}

	/** Removes a schedule; deleting triggers no transfer to monitoring (I-18). */
	public void delete(long id) {
		if (!repository.delete(id)) {
			throw new ScheduleNotFoundException("No schedule with the id " + id);
		}
		changed();
	}

	/** The occurrences of all schedules from the start of day {@code from} to the end of day {@code to}. */
	public List<Occurrence> occurrences(LocalDate from, LocalDate to) {
		LocalDateTime start = from.atStartOfDay();
		LocalDateTime end = to.atTime(LocalTime.MAX);
		record Timed(LocalDateTime time, Schedule schedule) {
		}
		List<Timed> found = new ArrayList<>();
		for (Schedule s : repository.findAll()) {
			for (LocalDateTime t : OccurrenceCalculator.between(s, start, end)) {
				found.add(new Timed(t, s));
			}
		}
		found.sort(Comparator.comparing(Timed::time).thenComparingLong(t -> t.schedule().id()));
		return found.stream().map(t -> new Occurrence(t.schedule().id(), t.schedule().description(), t.schedule().machine(),
				Schedule.MINUTES.format(t.time()), t.schedule().exactTimeSpecified())).toList();
	}

	public String exportCsv() {
		return ScheduleCsv.write(repository.findAll());
	}

	private void changed() {
		for (SchedulesListener l : listeners) {
			try {
				l.onSchedulesChanged();
			} catch (RuntimeException e) {
				log.error("A schedules listener failed", e);
			}
		}
	}
}
