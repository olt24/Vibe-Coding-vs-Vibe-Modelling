package com.SE.Vibe.Coding_Base;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

/** SEC-2: queries with values use bound parameters. DAT-3: the schema script never removes data. */
class SqlRulesTest {

	/** A plain {@code Statement} takes no parameters, so the backend creates none. */
	private static final Pattern PLAIN_STATEMENT = Pattern.compile("\\bcreateStatement\\s*\\(");

	private static final Pattern STRING_LITERAL = Pattern.compile("\"(?:[^\"\\\\\\n]|\\\\.)*\"");

	private static final Pattern REMOVING_SQL = Pattern.compile("(?i)\\b(DELETE\\s+FROM|THEN\\s+DELETE"
			+ "|DROP\\s+(ALL|TABLE|COLUMN|SCHEMA|VIEW|INDEX|SEQUENCE|CONSTRAINT|DATABASE)|TRUNCATE\\s+TABLE)\\b");

	private static final Pattern REMOVES_DATA = Pattern.compile("(?i)\\b(DROP|DELETE|TRUNCATE)\\b");

	@Test
	void theBackendCreatesNoPlainStatements() throws IOException {
		List<Path> files;
		try (Stream<Path> paths = Files.walk(Path.of("src", "main"))) {
			files = paths.filter(Files::isRegularFile).toList();
		}
		assertTrue(files.stream().anyMatch(file -> file.endsWith("Database.java")), "sources not found");

		List<Path> offending = files.stream().filter(file -> PLAIN_STATEMENT.matcher(read(file)).find()).toList();

		assertEquals(List.of(), offending);
	}

	/** SIM-9: FT-DT never deletes a run, so no text in the code is a statement that removes data. */
	@Test
	void noStatementInTheCodeRemovesData() throws IOException {
		List<Path> sources;
		try (Stream<Path> paths = Files.walk(Path.of("src", "main", "java"))) {
			sources = paths.filter(file -> file.toString().endsWith(".java")).toList();
		}
		assertTrue(sources.stream().anyMatch(file -> file.endsWith("RunStore.java")), "sources not found");

		List<Path> offending = sources.stream().filter(file -> removingStatement(read(file))).toList();

		assertEquals(List.of(), offending);
	}

	/** SIM-9: and no request does either. */
	@Test
	void noRequestMappingDeletes() throws IOException {
		try (Stream<Path> paths = Files.walk(Path.of("src", "main", "java"))) {
			assertEquals(List.of(), paths.filter(file -> file.toString().endsWith(".java"))
					.filter(file -> read(file).contains("DeleteMapping") || read(file).contains("RequestMethod.DELETE"))
					.toList());
		}
	}

	@ParameterizedTest
	@ValueSource(strings = { "\"DELETE FROM simulation_run WHERE id = ?\"", "\"delete  from x\"",
			"\"DROP TABLE run_package\"", "\"ALTER TABLE x DROP COLUMN y\"", "\"TRUNCATE TABLE x\"",
			"\"MERGE INTO x USING y ON 1 = 1 WHEN MATCHED THEN DELETE\"" })
	void theCodeCheckFindsRemovingStatements(String literal) {
		assertTrue(removingStatement("statement = " + literal + ";"));
	}

	@Test
	void theCodeCheckAllowsOtherTexts() {
		assertFalse(removingStatement("LOG.warn(\"A stalled client was dropped\"); // nothing is deleted"));
		assertFalse(removingStatement("\"SELECT * FROM x\"; queue.removeFirst();"));
	}

	/** Whether a string literal of the code holds SQL that removes data. */
	private static boolean removingStatement(String code) {
		Matcher literal = STRING_LITERAL.matcher(code);
		while (literal.find()) {
			if (REMOVING_SQL.matcher(literal.group()).find()) {
				return true;
			}
		}
		return false;
	}

	@Test
	void theSchemaScriptRemovesNothing() {
		String schema = withoutSqlComments(read(Path.of("src", "main", "resources", "schema.sql")));

		assertTrue(schema.contains("CREATE TABLE IF NOT EXISTS"), "schema not found");
		assertFalse(REMOVES_DATA.matcher(schema).find(), schema);
	}

	@Test
	void everyCreateAndAddInTheSchemaIsRepeatable() {
		String schema = withoutSqlComments(read(Path.of("src", "main", "resources", "schema.sql")));

		for (String statement : schema.split(";")) {
			if (!statement.isBlank()) {
				assertTrue(statement.contains("IF NOT EXISTS"), "not repeatable: " + statement.strip());
			}
		}
	}

	@ParameterizedTest
	@ValueSource(strings = { "connection.createStatement()", "c.createStatement (1, 2)" })
	void thePlainStatementCheckFindsThem(String code) {
		assertTrue(PLAIN_STATEMENT.matcher(code).find());
	}

	@ParameterizedTest
	@ValueSource(strings = { "drop table x", "DELETE FROM x", "Truncate Table x", "ALTER TABLE x DROP COLUMN y" })
	void theRemovalCheckFindsThem(String sql) {
		assertTrue(REMOVES_DATA.matcher(sql).find());
	}

	@Test
	void theChecksAllowOtherCode() {
		assertFalse(PLAIN_STATEMENT.matcher("connection.prepareStatement(sql)").find());
		assertFalse(REMOVES_DATA.matcher(withoutSqlComments("-- never DROP anything\nALTER TABLE x ADD y INT")).find());
	}

	private static String withoutSqlComments(String sql) {
		return sql.replaceAll("--[^\\n]*", "");
	}

	private static String read(Path file) {
		try {
			return Files.readString(file, StandardCharsets.ISO_8859_1);
		}
		catch (IOException ex) {
			throw new java.io.UncheckedIOException(ex);
		}
	}
}
