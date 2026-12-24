package com.SE.Vibe.Coding_Base.scheduling;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestController
public class ScheduleController {

	private static final ObjectMapper MAPPER = new ObjectMapper();

	private final ScheduleService service;

	public ScheduleController(ScheduleService service) {
		this.service = service;
	}

	/** Creates a schedule; the body is parsed here so that types are checked strictly (SCH-1). */
	@PostMapping("/api/schedules")
	public ResponseEntity<Schedule.View> create(@RequestBody(required = false) String body) {
		Schedule created = service.create(ScheduleRequestParser.parse(readTree(body)));
		return ResponseEntity.status(HttpStatus.CREATED).body(service.view(created));
	}

	@GetMapping("/api/schedules")
	public List<Schedule.View> list() {
		return service.list().stream().map(service::view).toList();
	}

	/** Edits a schedule (SCH-5). */
	@PutMapping("/api/schedules/{id}")
	public Schedule.View update(@PathVariable long id, @RequestBody(required = false) String body) {
		return service.view(service.update(id, ScheduleRequestParser.parseUpdate(readTree(body))));
	}

	@DeleteMapping("/api/schedules/{id}")
	public ResponseEntity<Void> delete(@PathVariable long id) {
		service.delete(id);
		return ResponseEntity.noContent().build();
	}

	@GetMapping("/api/schedules/occurrences")
	public List<ScheduleService.Occurrence> occurrences(@RequestParam(required = false) String from,
			@RequestParam(required = false) String to) {
		LocalDate start = day("from", from);
		LocalDate end = day("to", to);
		if (start.isAfter(end)) {
			throw new InvalidScheduleException("from must not be after to");
		}
		return service.occurrences(start, end);
	}

	/** The suggested slots for a duration around a peak window (SCH-6). */
	@GetMapping("/api/schedules/suggestions")
	public SuggestionsView suggestions(@RequestParam(required = false) String duration, @RequestParam(required = false) String unit,
			@RequestParam(required = false) String windowStart, @RequestParam(required = false) String windowEnd) {
		int start = time("windowStart", windowStart == null ? "08:00" : windowStart);
		int end = time("windowEnd", windowEnd == null ? "16:00" : windowEnd);
		SlotSuggestions.Result r = SlotSuggestions.compute(SlotSuggestions.minutes(duration, unit), start, end);
		return new SuggestionsView(r.durationMinutes(), SlotSuggestions.format(start), SlotSuggestions.format(end), r.profile(),
				slot(r.best()), slot(r.alternative()));
	}

	/** The simulated hourly timeline of the current month for the time-planning view (SCH-9); it changes nothing. */
	@GetMapping("/api/schedules/timeline")
	public TimelineView timeline(@RequestParam(required = false) String machine) {
		if (machine == null || !Schedule.MACHINES.contains(machine)) {
			throw new InvalidScheduleException("machine must be one of " + String.join(", ", Schedule.MACHINES));
		}
		TimelineGenerator.Timeline t = TimelineGenerator.generate(machine, service.currentMonth());
		return new TimelineView(t.machine(), t.year(), t.month(), t.points().stream().map(ScheduleController::point).toList(),
				hour(t.best()), hour(t.secondBest()));
	}

	/** One hour of the timeline; {@code time} is {@code yyyy-MM-ddTHH:mm}. */
	public record PointView(String time, int throughput, double errorRate, double score) {
	}

	/** A suggested hour: its date, one-hour range and values. */
	public record HourView(String date, String from, String to, int throughput, double errorRate, double score) {
	}

	public record TimelineView(String machine, int year, int month, List<PointView> points, HourView best, HourView secondBest) {
	}

	private static double round2(double value) {
		return Math.round(value * 100) / 100.0;
	}

	private static PointView point(TimelineGenerator.Point p) {
		return new PointView(Schedule.MINUTES.format(p.time()), p.throughput(), round2(p.errorRate()), round2(p.score()));
	}

	private static HourView hour(TimelineGenerator.Point p) {
		return new HourView(p.time().toLocalDate().toString(), SlotSuggestions.format(p.time().getHour() * 60),
				SlotSuggestions.format((p.time().getHour() + 1) * 60), p.throughput(), round2(p.errorRate()), round2(p.score()));
	}

	/** The JSON of the suggestions; times are {@code HH:mm}, the depletion is in percent. */
	public record SuggestionsView(int durationMinutes, String windowStart, String windowEnd, double[] profile, SlotView best,
			SlotView alternative) {
	}

	public record SlotView(String start, String end, double depletionPercent, int distance) {
	}

	private static SlotView slot(SlotSuggestions.Slot s) {
		return s == null ? null : new SlotView(SlotSuggestions.format(s.start()), SlotSuggestions.format(s.end()), s.depletionPercent(), s.distance());
	}

	private static int time(String name, String value) {
		int minutes = SlotSuggestions.parseTime(value);
		if (minutes < 0) {
			throw new InvalidScheduleException(name + " must be a time written HH:mm");
		}
		return minutes;
	}

	/** schedules.csv as an attachment (SCH-7). */
	@GetMapping("/api/schedules/export")
	public ResponseEntity<byte[]> export() {
		return ResponseEntity.ok()
				.header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"schedules.csv\"")
				.contentType(new MediaType("text", "csv", StandardCharsets.UTF_8))
				.body(service.exportCsv().getBytes(StandardCharsets.UTF_8));
	}

	private static JsonNode readTree(String body) {
		try {
			return body == null ? null : MAPPER.readTree(body);
		} catch (JsonProcessingException e) {
			throw new InvalidScheduleException("The request body is not valid JSON");
		}
	}

	private static LocalDate day(String name, String value) {
		if (value == null) {
			throw new InvalidScheduleException(name + " is required");
		}
		try {
			return LocalDate.parse(value);
		} catch (DateTimeParseException e) {
			throw new InvalidScheduleException(name + " must be a date written yyyy-MM-dd");
		}
	}

	@ExceptionHandler({ ScheduleNotFoundException.class, MethodArgumentTypeMismatchException.class })
	public ResponseEntity<Map<String, String>> notFound(Exception e) {
		String message = e instanceof ScheduleNotFoundException ? e.getMessage() : "No such schedule";
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", message));
	}

	@ExceptionHandler(InvalidScheduleException.class)
	public ResponseEntity<Map<String, String>> invalid(InvalidScheduleException e) {
		return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
	}
}
