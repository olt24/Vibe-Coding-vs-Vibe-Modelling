package com.SE.Vibe.Coding_Base;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import java.util.stream.Stream;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

/**
 * SEC-2 and DAT-1: values reach the database only as bound parameters, and FT-DT never removes stored
 * data. Fails if anything under {@code src/main} creates an unprepared statement, prepares SQL that is
 * not a named constant (it could have values pasted into it), or holds destructive SQL.
 */
class SqlRulesTest {

	private static final List<Pattern> FORBIDDEN = List.of(
			// A plain Statement takes no parameters; prepareStatement does.
			Pattern.compile("\\bcreateStatement\\b"),
			Pattern.compile("\\bprepareCall\\b"),
			// The SQL must be an UPPER_CASE constant: not a literal, a variable or a concatenation.
			Pattern.compile("\\bprepareStatement\\b(?!\\s*\\(\\s*(?:[A-Za-z]+\\.)?[A-Z][A-Z0-9_]*\\s*[,)])"),
			Pattern.compile("\\bDELETE\\s+FROM\\b", Pattern.CASE_INSENSITIVE),
			Pattern.compile("\\bTRUNCATE\\s+TABLE\\b", Pattern.CASE_INSENSITIVE),
			Pattern.compile("\\bDROP\\s+(TABLE|INDEX|COLUMN|SCHEMA|VIEW|SEQUENCE|CONSTRAINT|ALL)\\b",
					Pattern.CASE_INSENSITIVE),
			// H2 also allows dropping a column without the word COLUMN.
			Pattern.compile("\\bALTER\\s+TABLE\\b[^;\"]*\\bDROP\\b", Pattern.CASE_INSENSITIVE));

	@Test
	void productionSourcesFollowTheSqlRules() throws IOException {
		List<Path> files;
		try (Stream<Path> tree = Files.walk(Path.of("src", "main"))) {
			files = tree.filter(Files::isRegularFile).toList();
		}
		assertTrue(files.stream().anyMatch(file -> file.endsWith("schema.sql")), "the scan must see the schema");

		List<String> violations = new ArrayList<>();
		for (Path file : files) {
			// ISO-8859-1 reads any file without failing, and the patterns are plain ASCII.
			if (breaksARule(Files.readString(file, StandardCharsets.ISO_8859_1))) {
				violations.add(file.toString());
			}
		}
		assertEquals(List.of(), violations);
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"Statement statement = connection.createStatement();",
			"consumer(connection::createStatement);",
			"connection.prepareCall(SQL)",
			"connection.prepareStatement(\"SELECT * FROM t WHERE name = '\" + name + \"'\")",
			"connection.prepareStatement(\"SELECT 1\")",
			"connection.prepareStatement(SELECT_LATEST + order)",
			"connection.prepareStatement(sql)",
			"connection.prepareStatement(buildQuery(name))",
			"query(connection::prepareStatement);",
			"DELETE FROM machine_snapshot",
			"delete   from machine_snapshot where id = ?",
			"TRUNCATE TABLE simulation_run",
			"DROP TABLE IF EXISTS machine_snapshot;",
			"drop index machine_snapshot_latest",
			"DROP ALL OBJECTS",
			"ALTER TABLE machine_snapshot DROP COLUMN state;",
			"ALTER TABLE machine_snapshot\n    DROP state;"
	})
	void thePatternsDetectEachForbiddenForm(String sample) {
		assertTrue(breaksARule(sample), sample);
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"connection.prepareStatement(SELECT_LATEST)",
			"connection.prepareStatement(\n    SnapshotStore.INSERT, Statement.RETURN_GENERATED_KEYS)",
			"CREATE TABLE IF NOT EXISTS machine_snapshot (id BIGINT);",
			"ALTER TABLE machine_snapshot ADD COLUMN IF NOT EXISTS note CHARACTER VARYING;",
			"-- Stored data is never removed or dropped.",
			"Files.delete(path);"
	})
	void thePatternsAllowHarmlessCode(String sample) {
		assertFalse(breaksARule(sample), sample);
	}

	private static boolean breaksARule(String content) {
		return FORBIDDEN.stream().anyMatch(pattern -> pattern.matcher(content).find());
	}
}
