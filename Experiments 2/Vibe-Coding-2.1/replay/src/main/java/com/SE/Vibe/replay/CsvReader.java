package com.SE.Vibe.replay;

import java.util.ArrayList;
import java.util.List;

/**
 * Reads comma-separated text. A field may be enclosed in double quotes; inside such a field commas and
 * line breaks are ordinary characters and a double quote is written twice.
 */
final class CsvReader {

	private CsvReader() {
	}

	static List<List<String>> read(String text) {
		List<List<String>> records = new ArrayList<>();
		int position = 0;
		while (position < text.length()) {
			List<String> fields = new ArrayList<>();
			while (true) {
				StringBuilder field = new StringBuilder();
				if (position < text.length() && text.charAt(position) == '"') {
					position = readQuoted(text, position + 1, field, records.size() + 1);
					if (position < text.length() && ",\r\n".indexOf(text.charAt(position)) < 0) {
						throw broken(records.size() + 1, "text follows a closing quote");
					}
				} else {
					while (position < text.length() && ",\r\n".indexOf(text.charAt(position)) < 0) {
						if (text.charAt(position) == '"') {
							throw broken(records.size() + 1, "quote inside an unquoted field");
						}
						field.append(text.charAt(position++));
					}
				}
				fields.add(field.toString());
				if (position < text.length() && text.charAt(position) == ',') {
					position++;
				} else {
					break;
				}
			}
			if (position < text.length() && text.charAt(position) == '\r') {
				position++;
			}
			if (position < text.length() && text.charAt(position) == '\n') {
				position++;
			}
			records.add(fields);
		}
		return records;
	}

	/** Appends the content of a quoted field and returns the position after its closing quote. */
	private static int readQuoted(String text, int position, StringBuilder field, int recordNumber) {
		while (position < text.length()) {
			char character = text.charAt(position++);
			if (character != '"') {
				field.append(character);
			} else if (position < text.length() && text.charAt(position) == '"') {
				field.append('"');
				position++;
			} else {
				return position;
			}
		}
		throw broken(recordNumber, "a quoted field is not closed");
	}

	private static IllegalArgumentException broken(int recordNumber, String reason) {
		return new IllegalArgumentException("Record " + recordNumber + ": " + reason);
	}
}
