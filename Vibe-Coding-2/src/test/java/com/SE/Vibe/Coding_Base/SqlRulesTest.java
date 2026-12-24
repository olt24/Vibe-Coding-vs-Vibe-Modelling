package com.SE.Vibe.Coding_Base;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

/**
 * SEC-2: values reach the database only as bound parameters. And FT-DT removes
 * no stored data: no main source drops, deletes or truncates.
 */
class SqlRulesTest {

	private static final Path MAIN_SOURCES = Path.of("src", "main");

	/** A string literal that reads like SQL, in the capitals the sources use for it. */
	private static final String SQL_LITERAL =
			"\"(?:[^\"\\\\\\n]|\\\\.)*\\b(?:SELECT|INSERT INTO|UPDATE|WHERE|VALUES|ORDER BY|SET)\\b"
					+ "(?:[^\"\\\\\\n]|\\\\.)*\"";

	private static final List<Pattern> FORBIDDEN = List.of(
			// A Statement takes no parameters.
			Pattern.compile("\\bcreateStatement\\b"),
			// Only a constant or a literal as a whole may be prepared.
			Pattern.compile("\\bprepare(?:Statement|Call)\\s*\\(\\s*"
					+ "(?![A-Z][A-Z0-9_]*\\s*[,)]|\"(?:[^\"\\\\\\n]|\\\\.)*\"\\s*[,)])"),
			// SQL text joined with anything but further text, or filled in.
			Pattern.compile(SQL_LITERAL + "\\s*\\+(?!\\s*\")"),
			Pattern.compile("[\\w)\\]]\\s*\\+\\s*" + SQL_LITERAL),
			Pattern.compile(SQL_LITERAL + "\\s*\\.\\s*(?:formatted|concat|replace)\\s*\\("),
			Pattern.compile("(?i)\\b(?:DROP\\s+(?:TABLE|INDEX|COLUMN|SCHEMA|VIEW|SEQUENCE|CONSTRAINT|ALL)"
					+ "|DELETE\\s+FROM|TRUNCATE\\s+TABLE)\\b"));

	@Test
	void noMainSourceBuildsSqlFromValuesOrRemovesData() {
		List<Path> sources = files(MAIN_SOURCES);

		// Guards against a scan that passes because it looked at nothing.
		assertThat(sources).anyMatch(file -> file.endsWith("SnapshotRepository.java"))
				.anyMatch(file -> file.endsWith("schema.sql"));
		assertThat(sources.stream().flatMap(file -> violations(file).stream()))
				.as("unsafe or destructive SQL")
				.isEmpty();
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"Statement statement = connection.createStatement();",
			"connection.prepareStatement(\"SELECT * FROM a WHERE b = '\" + value + \"'\")",
			"connection.prepareStatement(sql)",
			"connection.prepareStatement(String.format(\"SELECT %s\", name))",
			"connection.prepareStatement(SELECT_ALL + filter)",
			"String sql = \"SELECT * FROM a WHERE b = \" + value;",
			"String sql = \"SELECT * FROM a ORDER BY \"\n\t\t+ column;",
			"String sql = prefix + \" WHERE id = 1\";",
			"\"SELECT * FROM a WHERE b = %s\".formatted(value)",
			"DROP TABLE machine_snapshot;",
			"delete from machine_snapshot where id = 1",
			"TRUNCATE TABLE machine_snapshot",
			"ALTER TABLE a DROP COLUMN b;" })
	void recognisesAViolation(String code) {
		assertThat(FORBIDDEN).anyMatch(pattern -> pattern.matcher(code).find());
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"connection.prepareStatement(INSERT)) {",
			"connection.prepareStatement(\"SELECT * FROM a WHERE b = ?\")",
			"private static final String SELECT_LATEST =\n\t\"SELECT a FROM b \"\n\t\t+ \"WHERE c = ? ORDER BY id DESC\";",
			"log.error(\"No machine \" + name);",
			"CREATE TABLE IF NOT EXISTS machine_snapshot (",
			"-- no statement may remove anything" })
	void allowsSafeCode(String code) {
		assertThat(FORBIDDEN).noneMatch(pattern -> pattern.matcher(code).find());
	}

	private static List<Path> files(Path root) {
		try (Stream<Path> paths = Files.walk(root)) {
			return paths.filter(Files::isRegularFile).toList();
		} catch (IOException failure) {
			throw new UncheckedIOException(failure);
		}
	}

	/** Searches the whole text, as a statement can span several lines. */
	private static List<String> violations(Path file) {
		try {
			// ISO-8859-1 reads any file; what is searched for is plain ASCII.
			String text = Files.readString(file, StandardCharsets.ISO_8859_1);
			List<String> found = new ArrayList<>();
			for (Pattern pattern : FORBIDDEN) {
				Matcher matcher = pattern.matcher(text);
				while (matcher.find()) {
					long line = text.substring(0, matcher.start()).chars().filter(c -> c == '\n').count() + 1;
					found.add(file + ":" + line + ": " + matcher.group());
				}
			}
			return found;
		} catch (IOException failure) {
			throw new UncheckedIOException(failure);
		}
	}
}
