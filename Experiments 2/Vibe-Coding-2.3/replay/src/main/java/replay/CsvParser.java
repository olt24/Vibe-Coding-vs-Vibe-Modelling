package replay;

import java.io.IOException;
import java.io.Reader;
import java.util.ArrayList;
import java.util.List;

/**
 * Minimal RFC 4180 style parser: fields may be quoted with double quotes, a doubled
 * quote inside a quoted field is one quote, and quoted fields may contain commas and
 * line breaks. Records end at a line break outside quotes.
 */
public final class CsvParser {

	private CsvParser() {
	}

	public static List<String[]> parse(Reader in) throws IOException {
		List<String[]> records = new ArrayList<>();
		List<String> fields = new ArrayList<>();
		StringBuilder field = new StringBuilder();
		boolean inQuotes = false;
		boolean fieldStarted = false;
		int c;
		int next = in.read();
		while (next != -1) {
			c = next;
			next = in.read();
			if (inQuotes) {
				if (c == '"') {
					if (next == '"') {
						field.append('"');
						next = in.read();
					} else {
						inQuotes = false;
					}
				} else {
					field.append((char) c);
				}
				continue;
			}
			if (c == '"' && field.length() == 0) {
				inQuotes = true;
				fieldStarted = true;
			} else if (c == ',') {
				fields.add(field.toString());
				field.setLength(0);
				fieldStarted = true;
			} else if (c == '\r' || c == '\n') {
				if (c == '\r' && next == '\n') {
					next = in.read();
				}
				if (fieldStarted || field.length() > 0 || !fields.isEmpty()) {
					fields.add(field.toString());
					records.add(fields.toArray(new String[0]));
				}
				fields = new ArrayList<>();
				field.setLength(0);
				fieldStarted = false;
			} else {
				field.append((char) c);
				fieldStarted = true;
			}
		}
		if (inQuotes) {
			throw new IOException("Unterminated quoted field");
		}
		if (fieldStarted || field.length() > 0 || !fields.isEmpty()) {
			fields.add(field.toString());
			records.add(fields.toArray(new String[0]));
		}
		return records;
	}

	public static List<ReplayMessage> parseMessages(Reader in) throws IOException {
		List<String[]> records = parse(in);
		List<ReplayMessage> messages = new ArrayList<>(records.size());
		int line = 0;
		for (String[] r : records) {
			line++;
			try {
				messages.add(ReplayMessage.fromFields(r));
			} catch (RuntimeException e) {
				throw new IOException("Record " + line + ": " + e.getMessage(), e);
			}
		}
		return messages;
	}
}
