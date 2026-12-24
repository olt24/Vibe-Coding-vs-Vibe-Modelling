package com.SE.Vibe.Coding_Base.scheduling;

import com.SE.Vibe.Coding_Base.push.PushHandler;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonUnwrapped;
import com.fasterxml.jackson.databind.JsonNode;
import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

/** Creates and reads schedules; every change is announced with a `schedules` message (GEN-2). */
@Service
public class ScheduleService {

	/** One occurrence as the calendar shows it. */
	public record Occurrence(long scheduleId, String description, String machine,
			@JsonFormat(pattern = Schedule.TIME_PATTERN) LocalDateTime start, boolean exactTimeSpecified) {
	}

	/** The occurrences of a range, with the backend's date as "today" (I-17). */
	public record Calendar(@JsonFormat(pattern = "yyyy-MM-dd") LocalDate today, List<Occurrence> occurrences) {
	}

	/** A schedule as the API returns it, with its first occurrence at or after now (SCH-3). */
	public record ScheduleView(@JsonUnwrapped Schedule schedule,
			@JsonFormat(pattern = Schedule.TIME_PATTERN) LocalDateTime nextOccurrence) {
	}

	private static final Logger LOG = LoggerFactory.getLogger(ScheduleService.class);

	private final ScheduleRepository repository;
	private final PushHandler push;
	private final Clock clock;
	private final MaintenanceTransfer transfer;

	public ScheduleService(ScheduleRepository repository, PushHandler push, Clock clock, MaintenanceTransfer transfer) {
		this.repository = repository;
		this.push = push;
		this.clock = clock;
		this.transfer = transfer;
	}

	public ScheduleView create(JsonNode body) {
		Schedule created = repository.insert(ScheduleRequestParser.parseNew(body));
		if (created.applyToMonitoring()) {
			transferDates(); // SCH-8 names this case; creation never applies a schedule (I-18)
		}
		announce();
		return view(created);
	}

	/**
	 * Saves an edited schedule. It is confirmed if it already was, if its time of day changed, or if a suggested
	 * time was picked (SCH-5, I-19).
	 */
	public ScheduleView update(long id, JsonNode body) {
		Schedule old = repository.find(id).orElseThrow(() -> new UnknownScheduleException(id));
		Schedule wanted = ScheduleRequestParser.parseUpdate(body, id);
		boolean picked = ScheduleRequestParser.timePicked(body);
		boolean confirmed = old.exactTimeSpecified() || picked
				|| !wanted.startTime().toLocalTime().equals(old.startTime().toLocalTime());
		Schedule saved = new Schedule(id, wanted.description(), wanted.machine(), wanted.duration(), wanted.durationUnit(),
				wanted.repeatEvery(), wanted.repeatUnit(), wanted.startTime(), confirmed, wanted.applyToMonitoring());
		repository.update(saved);
		transferDates(); // after every save of an edit (SCH-8)
		announce();
		return view(saved);
	}

	public void delete(long id) {
		if (!repository.delete(id)) {
			throw new UnknownScheduleException(id);
		}
		announce();
	}

	/** All schedules in creation order. */
	public List<Schedule> all() {
		return repository.findAll();
	}

	public List<ScheduleView> list() {
		return repository.findAll().stream().map(this::view).toList();
	}

	private ScheduleView view(Schedule schedule) {
		return new ScheduleView(schedule, Occurrences.next(schedule, LocalDateTime.now(clock)).orElse(null));
	}

	/** The schedule is already stored, so a failing transfer is logged and left to the next one. */
	private void transferDates() {
		try {
			transfer.run();
		} catch (RuntimeException e) {
			LOG.warn("Maintenance dates could not be transferred: {}", e.toString());
		}
	}

	private void announce() {
		push.broadcast("schedules", Map.of());
	}

	/** The timeline of the backend's current month (I-17). */
	public Timeline.Result timeline(String machine) {
		return Timeline.of(machine, YearMonth.now(clock));
	}

	/** The occurrences of all schedules from {@code from} to {@code to}, both dates included. */
	public Calendar calendar(LocalDate from, LocalDate to) {
		List<Occurrence> found = new ArrayList<>();
		for (Schedule s : repository.findAll()) {
			for (LocalDateTime start : Occurrences.inCalendar(s, from.atStartOfDay(), to.atTime(LocalTime.MAX))) {
				found.add(new Occurrence(s.scheduleId(), s.description(), s.machine(), start, s.exactTimeSpecified()));
			}
		}
		found.sort(Comparator.comparing(Occurrence::start).thenComparingLong(Occurrence::scheduleId));
		return new Calendar(LocalDate.now(clock), found);
	}
}
