package replay;

import java.util.ArrayList;
import java.util.List;

/** Minimal RFC 4180 reader: quoted fields, doubled quotes inside them, LF or CRLF line ends. */
public final class CsvRecordParser {

	private CsvRecordParser() {
	}

	public static List<String[]> parse(String text) {
		List<String[]> records = new ArrayList<>();
		List<String> fields = new ArrayList<>();
		StringBuilder field = new StringBuilder();
		boolean inQuotes = false;
		boolean pending = false; // something of the current record has been read
		int n = text.length();
		for (int i = 0; i < n; i++) {
			char c = text.charAt(i);
			if (inQuotes) {
				if (c == '"') {
					if (i + 1 < n && text.charAt(i + 1) == '"') {
						field.append('"');
						i++;
					} else {
						inQuotes = false;
					}
				} else {
					field.append(c);
				}
				continue;
			}
			switch (c) {
				case '"' -> {
					inQuotes = true;
					pending = true;
				}
				case ',' -> {
					fields.add(field.toString());
					field.setLength(0);
					pending = true;
				}
				case '\r' -> {
					// part of CRLF; the LF ends the record
				}
				case '\n' -> {
					if (pending) {
						fields.add(field.toString());
						records.add(fields.toArray(new String[0]));
					}
					fields = new ArrayList<>();
					field.setLength(0);
					pending = false;
				}
				default -> {
					field.append(c);
					pending = true;
				}
			}
		}
		if (inQuotes) {
			throw new IllegalArgumentException("Unterminated quoted field");
		}
		if (pending) {
			fields.add(field.toString());
			records.add(fields.toArray(new String[0]));
		}
		return records;
	}
}
