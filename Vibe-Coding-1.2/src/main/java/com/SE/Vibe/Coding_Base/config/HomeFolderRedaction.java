package com.SE.Vibe.Coding_Base.config;

import java.io.IOException;
import java.io.OutputStream;
import java.io.PrintStream;
import java.io.UnsupportedEncodingException;
import java.nio.charset.Charset;
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Keeps the home folder of the operating system account, whose path usually holds the account's name, out of
 * everything FT-DT writes to the console: the log must hold no personal data (MAI-1). Libraries put paths
 * into their messages, such as Spring into those of a failed start and H2 into those about its file, and
 * SLF4J Simple has no way to change a message. So the console itself is filtered: the home folder is
 * written as {@code ~}.
 */
public final class HomeFolderRedaction {

	private HomeFolderRedaction() {
	}

	/** Filters what is written to the console from now on. Call before anything has logged. */
	public static void install() {
		Pattern home = pattern(System.getProperty("user.home"), java.io.File.separatorChar == '\\');
		if (home != null) {
			System.setOut(filtering(System.out, charset("stdout.encoding"), home));
			System.setErr(filtering(System.err, charset("stderr.encoding"), home));
		}
	}

	/**
	 * The home folder as it may appear in a message: with either separator, also in an address with its
	 * spaces escaped, and not as the beginning of a longer name.
	 *
	 * @return null if there is no folder that could be told from other text, such as {@code /}
	 */
	static Pattern pattern(String home, boolean ignoreCase) {
		if (home == null) {
			return null;
		}
		String folder = home.replace('\\', '/').replaceAll("/+$", "");
		// A folder of its own below a root; "?" is what Java says when there is none.
		if (!folder.matches("(?:[A-Za-z]:)?/.*[^/:]")) {
			return null;
		}
		Set<String> forms = new LinkedHashSet<>();
		for (String form : new String[] { folder, folder.replace('/', '\\') }) {
			forms.add(Pattern.quote(form));
			forms.add(Pattern.quote(form.replace(" ", "%20")));
		}
		return Pattern.compile("(?:" + String.join("|", forms) + ")(?![\\p{L}\\p{N}_-])",
				ignoreCase ? Pattern.CASE_INSENSITIVE | Pattern.UNICODE_CASE : 0);
	}

	/** A stream that passes whole lines on to the console, with the folder written as {@code ~}. */
	static PrintStream filtering(OutputStream console, Charset charset, Pattern home) {
		try {
			return new PrintStream(new Lines(console, charset, home), true, charset.name());
		}
		catch (UnsupportedEncodingException e) {
			throw new IllegalStateException(e);
		}
	}

	private static Charset charset(String property) {
		String name = System.getProperty(property);
		return name != null && Charset.isSupported(name) ? Charset.forName(name) : Charset.defaultCharset();
	}

	/** Collects bytes until a line is complete, so that no path is looked at in two halves. */
	private static final class Lines extends OutputStream {

		/** A line longer than this is passed on in pieces; no log line comes near it. */
		private static final int LONGEST = 1 << 20;

		private final OutputStream console;
		private final Charset charset;
		private final Pattern home;
		private byte[] line = new byte[256];
		private int length;

		Lines(OutputStream console, Charset charset, Pattern home) {
			this.console = console;
			this.charset = charset;
			this.home = home;
		}

		@Override
		public synchronized void write(int b) throws IOException {
			if (length == line.length) {
				line = java.util.Arrays.copyOf(line, length * 2);
			}
			line[length++] = (byte) b;
			if (b == '\n' || length >= LONGEST) {
				pass();
			}
		}

		@Override
		public synchronized void write(byte[] bytes, int from, int count) throws IOException {
			for (int i = from; i < from + count; i++) {
				write(bytes[i]);
			}
		}

		@Override
		public synchronized void flush() throws IOException {
			console.flush();
		}

		@Override
		public synchronized void close() throws IOException {
			pass();
			console.close();
		}

		private void pass() throws IOException {
			if (length == 0) {
				return;
			}
			String text = new String(line, 0, length, charset);
			Matcher found = home.matcher(text);
			if (found.find()) {
				console.write(found.replaceAll("~").getBytes(charset));
			}
			else {
				console.write(line, 0, length);
			}
			length = 0;
			console.flush();
		}
	}
}
