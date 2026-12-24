package com.SE.Vibe.Coding_Base.config;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.util.regex.Pattern;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;

/** The home folder is not written to the console. Made-up folders, so that this holds on any system. */
class HomeFolderRedactionTest {

	private static final String WINDOWS = "C:\\Users\\Jane Doe";

	private static String redacted(String home, boolean ignoreCase, String text) {
		return HomeFolderRedaction.pattern(home, ignoreCase).matcher(text).replaceAll("~");
	}

	@ParameterizedTest
	@CsvSource(delimiter = '|', value = {
			"in C:\\Users\\Jane Doe\\ft\\data           | in ~\\ft\\data",
			"\"C:/Users/Jane Doe/ft/data.mv.db\"        | \"~/ft/data.mv.db\"",
			"URL [jar:file:/C:/Users/Jane%20Doe/a.jar!] | URL [jar:file:/~/a.jar!]",
			"file [c:\\users\\jane doe\\A.class]        | file [~\\A.class]",
			"home C:\\Users\\Jane Doe                   | home ~",
			"two C:/Users/Jane Doe, C:/Users/Jane Doe;  | two ~, ~;",
			"C:/Users/Jane Doette/x and C:/Users/Jane   | C:/Users/Jane Doette/x and C:/Users/Jane",
			"Jane Doe wrote C:/Users/Other/x            | Jane Doe wrote C:/Users/Other/x"
	})
	void everyFormOfAWindowsHomeFolderIsReplaced(String written, String shown) {
		assertEquals(shown, redacted(WINDOWS, true, written));
	}

	@ParameterizedTest
	@CsvSource({
			"at /home/jane/ft/data, at ~/ft/data",
			"file:/home/jane/a.jar, file:~/a.jar",
			"at /home/janet/x, at /home/janet/x",
			"at /HOME/JANE/x, at /HOME/JANE/x",
			"Root WebApplicationContext, Root WebApplicationContext"
	})
	void aUnixHomeFolderIsReplacedAsItIsWritten(String written, String shown) {
		assertEquals(shown, redacted("/home/jane/", false, written));
	}

	@Test
	void theHomeOfRootInAContainerTouchesNothingElse() {
		assertEquals("~/.gradle, /rootfs, Root WebApplicationContext, a root cause",
				redacted("/root", false, "/root/.gradle, /rootfs, Root WebApplicationContext, a root cause"));
	}

	@ParameterizedTest
	@NullAndEmptySource
	@ValueSource(strings = { "?", "/", "\\", "C:\\", "C:", "relative/folder" })
	void withoutAFolderToTellApartNothingIsFiltered(String home) {
		assertNull(HomeFolderRedaction.pattern(home, false));
	}

	private static String written(Charset charset, java.util.function.Consumer<PrintStream> writes) {
		ByteArrayOutputStream console = new ByteArrayOutputStream();
		Pattern home = HomeFolderRedaction.pattern("/home/zoë", false);
		assertNotNull(home);
		PrintStream stream = HomeFolderRedaction.filtering(console, charset, home);
		writes.accept(stream);
		return new String(console.toByteArray(), charset);
	}

	@Test
	void aPathThatArrivesInPiecesIsStillFoundAndCharactersStayWhole() {
		for (Charset charset : new Charset[] { StandardCharsets.UTF_8, StandardCharsets.ISO_8859_1 }) {
			assertEquals("Ünter ~/x — 1.5 °C" .replace("—", charset.newEncoder().canEncode('—') ? "—" : "?") + "\n",
					written(charset, stream -> {
						stream.print("Ünter /ho");
						stream.flush();
						stream.print("me/zo");
						stream.print("ë/x — 1.5 °C\n");
					}), charset.name());
		}
	}

	@Test
	void aStackTraceIsFilteredToo() {
		String trace = written(StandardCharsets.UTF_8,
				stream -> new IllegalStateException("Cannot open /home/zoë/ft.db").printStackTrace(stream));

		assertEquals("java.lang.IllegalStateException: Cannot open ~/ft.db", trace.lines().findFirst().orElseThrow());
	}

	@Test
	void eachCompleteLineIsPassedOnAtOnceAndAnUnfinishedOneWhenTheStreamCloses() {
		ByteArrayOutputStream console = new ByteArrayOutputStream();
		PrintStream stream = HomeFolderRedaction.filtering(console, StandardCharsets.UTF_8,
				HomeFolderRedaction.pattern("/home/jane", false));

		stream.println("first /home/jane");
		assertEquals("first ~" + System.lineSeparator(), console.toString(StandardCharsets.UTF_8));
		stream.print("unfinished");
		stream.close();

		assertEquals("first ~" + System.lineSeparator() + "unfinished", console.toString(StandardCharsets.UTF_8));
	}
}
