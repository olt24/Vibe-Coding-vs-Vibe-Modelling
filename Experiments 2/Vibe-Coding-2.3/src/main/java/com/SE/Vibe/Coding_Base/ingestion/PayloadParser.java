package com.SE.Vibe.Coding_Base.ingestion;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/** Reads a payload as a JSON object and exposes its field value (ING-5). */
public final class PayloadParser {

	public static final int MAX_BYTES = 102_400;

	public enum Problem {
		NONE, TOO_LARGE, EMPTY, NOT_AN_OBJECT, NO_VALUE
	}

	/** value is set only when problem is NONE. */
	public record Result(Problem problem, JsonNode value) {

		public boolean ok() {
			return problem == Problem.NONE;
		}
	}

	private static final ObjectMapper MAPPER = new ObjectMapper();

	private PayloadParser() {
	}

	public static Result parse(byte[] payload) {
		if (payload == null || payload.length == 0) {
			return new Result(Problem.EMPTY, null);
		}
		if (payload.length > MAX_BYTES) {
			return new Result(Problem.TOO_LARGE, null);
		}
		JsonNode root;
		try {
			root = MAPPER.readTree(payload);
		} catch (Exception e) {
			return new Result(Problem.NOT_AN_OBJECT, null);
		}
		if (root == null || !root.isObject()) {
			return new Result(Problem.NOT_AN_OBJECT, null);
		}
		JsonNode value = root.get("value");
		if (value == null || value.isNull()) {
			return new Result(Problem.NO_VALUE, null);
		}
		return new Result(Problem.NONE, value);
	}
}
