package com.SE.Vibe.Coding_Base.scheduling;

import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.SE.Vibe.Coding_Base.config.InvalidRequestException;

@RestController
@RequestMapping("/api/schedules")
public class ScheduleController {

	private final ScheduleService service;
	private final ScheduleRequestReader reader;

	public ScheduleController(ScheduleService service, ScheduleRequestReader reader) {
		this.service = service;
		this.reader = reader;
	}

	@GetMapping
	public List<ListedSchedule> all() {
		return service.listed();
	}

	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public Schedule create(@RequestBody(required = false) String body) {
		return service.create(reader.readNew(body));
	}

	@PutMapping("/{id}")
	public Schedule update(@PathVariable long id, @RequestBody(required = false) String body) {
		return service.update(id, reader.readUpdate(body));
	}

	@DeleteMapping("/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void delete(@PathVariable long id) {
		service.delete(id);
	}

	/** Suggested times of day for a maintenance of the given duration (SRS SCH-6). */
	@GetMapping("/suggestions")
	public Suggestions suggestions(@RequestParam(required = false) String duration,
			@RequestParam(required = false) String unit, @RequestParam(required = false) String windowStart,
			@RequestParam(required = false) String windowEnd) {
		return SlotSuggestions.suggest(SlotSuggestions.durationMinutes(duration, unit),
				window("windowStart", windowStart, "08:00"), window("windowEnd", windowEnd, "16:00"));
	}

	/** The simulated hourly timeline of a machine for the current month, with its best hours (SRS SCH-9). */
	@GetMapping("/timeline")
	public Timeline timeline(@RequestParam(required = false) String machine) {
		String keys = Arrays.stream(ScheduleMachine.values()).map(ScheduleMachine::key).collect(Collectors.joining(", "));
		return service.timeline(ScheduleMachine.byKey(machine == null ? "" : machine)
				.orElseThrow(() -> new InvalidRequestException("machine must be one of " + keys)));
	}

	/** A missing window time takes its default; an empty one is no time. */
	private static LocalTime window(String name, String value, String fallback) {
		return ScheduleRequestReader.timeOfDay(name, value == null ? fallback : value);
	}

	@GetMapping("/occurrences")
	public OccurrenceRange occurrences(@RequestParam(required = false) String from,
			@RequestParam(required = false) String to) {
		return service.occurrences(day("from", from), day("to", to));
	}

	/** Downloads all schedules as {@code schedules.csv} in UTF-8 (SRS SCH-7). */
	@GetMapping("/export")
	public ResponseEntity<byte[]> export() {
		return ResponseEntity.ok()
				.header(HttpHeaders.CONTENT_DISPOSITION,
						ContentDisposition.attachment().filename("schedules.csv").build().toString())
				.contentType(new MediaType("text", "csv", StandardCharsets.UTF_8))
				.body(service.csv().getBytes(StandardCharsets.UTF_8));
	}

	private static LocalDate day(String name, String value) {
		return value == null ? null : ScheduleRequestReader.date(name, value);
	}
}
