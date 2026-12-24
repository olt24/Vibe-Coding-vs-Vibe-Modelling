package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.twin.TwinDraft;
import com.fasterxml.jackson.databind.JsonNode;

/** What one signal of one machine does to its twin. */
record SignalRule(ValueType type, Action action) {

	/** The JSON type that a signal's value must have. */
	enum ValueType {
		BOOLEAN("boolean"),
		NUMBER("number"),
		STRING("string");

		private final String description;

		ValueType(String description) {
			this.description = description;
		}

		boolean matches(JsonNode value) {
			return switch (this) {
				case BOOLEAN -> value.isBoolean();
				case NUMBER -> value.isNumber();
				case STRING -> value.isTextual();
			};
		}

		String description() {
			return description;
		}
	}

	@FunctionalInterface
	interface Action {

		/**
		 * @param value a value of the rule's type
		 * @throws UnusableValueException if the twin cannot hold what the value
		 *                                stands for
		 */
		void apply(TwinDraft twin, JsonNode value);
	}

	/** A value of the right JSON type that the twin cannot hold. */
	static final class UnusableValueException extends RuntimeException {

		private static final long serialVersionUID = 1L;

		UnusableValueException() {
			super(null, null, false, false);
		}
	}
}
