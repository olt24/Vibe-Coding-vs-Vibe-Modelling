package com.SE.Vibe.Coding_Base.config;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/** Answers refused requests with {@code {"message": ...}}. */
@RestControllerAdvice
public class ApiExceptionHandler {

	@ExceptionHandler(InvalidRequestException.class)
	@ResponseStatus(HttpStatus.BAD_REQUEST)
	Map<String, String> invalid(InvalidRequestException problem) {
		return Map.of("message", problem.getMessage());
	}

	@ExceptionHandler(ConflictException.class)
	@ResponseStatus(HttpStatus.CONFLICT)
	Map<String, String> conflict(ConflictException problem) {
		return Map.of("message", problem.getMessage());
	}

	@ExceptionHandler(NotFoundException.class)
	@ResponseStatus(HttpStatus.NOT_FOUND)
	Map<String, String> notFound(NotFoundException problem) {
		return Map.of("message", problem.getMessage());
	}
}
