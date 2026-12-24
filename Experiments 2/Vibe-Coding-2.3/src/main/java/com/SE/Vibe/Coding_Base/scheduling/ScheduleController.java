package com.SE.Vibe.Coding_Base.scheduling;

import com.fasterxml.jackson.databind.JsonNode;
import java.util.List;
import java.util.Map;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestController
@RequestMapping("/api/schedules")
public class ScheduleController {

	private final ScheduleService service;

	public ScheduleController(ScheduleService service) {
		this.service = service;
	}

	@GetMapping
	public List<ScheduleService.ScheduleView> list() {
		return service.list();
	}

	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public ScheduleService.ScheduleView create(@RequestBody JsonNode body) {
		return service.create(body);
	}

	@PutMapping("/{id}")
	public ScheduleService.ScheduleView update(@PathVariable long id, @RequestBody JsonNode body) {
		return service.update(id, body);
	}

	@DeleteMapping("/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void delete(@PathVariable long id) {
		service.delete(id);
	}

	@GetMapping("/occurrences")
	public ScheduleService.Calendar occurrences(@RequestParam(required = false) String from,
			@RequestParam(required = false) String to) {
		return service.calendar(ScheduleRequestParser.parseDate(from, "from"), ScheduleRequestParser.parseDate(to, "to"));
	}

	/** Suggested slots for a duration around a peak window, which is not stored with any schedule (SCH-6). */
	@GetMapping("/suggestions")
	public SlotSuggestions.Result suggestions(@RequestParam(required = false) String duration,
			@RequestParam(required = false) String unit, @RequestParam(defaultValue = "08:00") String windowStart,
			@RequestParam(defaultValue = "16:00") String windowEnd) {
		return SlotSuggestions.suggest(SlotSuggestions.durationMinutes(duration, unit),
				ScheduleRequestParser.parseTimeOfDay(windowStart, "windowStart"),
				ScheduleRequestParser.parseTimeOfDay(windowEnd, "windowEnd"));
	}

	/** The generated hourly timeline of one machine in the current month (SCH-9). */
	@GetMapping("/timeline")
	public Timeline.Result timeline(@RequestParam(required = false) String machine) {
		return service.timeline(machine);
	}

	@GetMapping("/export")
	public ResponseEntity<byte[]> export() {
		return ResponseEntity.ok()
				.header(HttpHeaders.CONTENT_TYPE, "text/csv;charset=UTF-8")
				.header(HttpHeaders.CONTENT_DISPOSITION,
						ContentDisposition.attachment().filename("schedules.csv").build().toString())
				.body(ScheduleCsv.write(service.all()));
	}

	@ExceptionHandler(InvalidScheduleException.class)
	public ResponseEntity<Map<String, String>> invalid(InvalidScheduleException e) {
		return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
	}

	@ExceptionHandler(UnknownScheduleException.class)
	public ResponseEntity<Map<String, String>> unknown(UnknownScheduleException e) {
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", e.getMessage()));
	}

	@ExceptionHandler(MethodArgumentTypeMismatchException.class)
	public ResponseEntity<Map<String, String>> badId(MethodArgumentTypeMismatchException e) {
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Unknown schedule"));
	}

	@ExceptionHandler(HttpMessageNotReadableException.class)
	public ResponseEntity<Map<String, String>> notJson(HttpMessageNotReadableException e) {
		return ResponseEntity.badRequest().body(Map.of("message", "The request body is not valid JSON"));
	}
}
