package com.SE.Vibe.Coding_Base.logging;

import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.BufferedReader;
import java.io.File;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.io.UncheckedIOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.TimeUnit;
import java.util.regex.Pattern;

/** A running {@link LoggedApplication} with everything it has printed so far, on both of its outputs. */
final class AppProcess implements AutoCloseable {

	private static final long PATIENCE_NANOS = 60_000_000_000L;

	private final Process process;
	private final List<String> lines = new CopyOnWriteArrayList<>();
	private final Thread reader;
	private final HttpClient http = HttpClient.newHttpClient();

	/**
	 * @param javaOptions options of the Java process itself, such as {@code -D...}
	 * @param arguments the application's, which win over every other source of settings
	 */
	AppProcess(List<String> javaOptions, String... arguments) throws IOException {
		List<String> command = new ArrayList<>();
		command.add(System.getProperty("java.home") + File.separator + "bin" + File.separator + "java");
		command.addAll(javaOptions);
		command.add("-cp");
		command.add(System.getProperty("java.class.path"));
		command.add(LoggedApplication.class.getName());
		command.add("--server.port=0");
		command.addAll(List.of(arguments));
		process = new ProcessBuilder(command).redirectErrorStream(true).start();
		reader = new Thread(this::read, "app-output");
		reader.setDaemon(true);
		reader.start();
	}

	private void read() {
		try (BufferedReader output = new BufferedReader(
				new InputStreamReader(process.getInputStream(), StandardCharsets.ISO_8859_1))) {
			for (String line = output.readLine(); line != null; line = output.readLine()) {
				lines.add(line);
			}
		}
		catch (IOException ex) {
			lines.add("(the output could not be read: " + ex + ")");
		}
	}

	/** Everything printed so far. */
	String output() {
		return String.join("\n", lines);
	}

	/** The lines printed so far in which the pattern is found. */
	List<String> matching(String pattern) {
		Pattern wanted = Pattern.compile(pattern);
		return lines.stream().filter(line -> wanted.matcher(line).find()).toList();
	}

	/** The position of the first line in which the pattern is found, or -1. */
	int indexOf(String pattern) {
		Pattern wanted = Pattern.compile(pattern);
		for (int i = 0; i < lines.size(); i++) {
			if (wanted.matcher(lines.get(i)).find()) {
				return i;
			}
		}
		return -1;
	}

	/** Waits for a line in which the pattern is found and returns the first. */
	String await(String pattern) throws InterruptedException {
		long deadline = System.nanoTime() + PATIENCE_NANOS;
		while (true) {
			List<String> found = matching(pattern);
			if (!found.isEmpty()) {
				return found.get(0);
			}
			if (System.nanoTime() > deadline || !process.isAlive() && !reader.isAlive()) {
				throw new AssertionError("no line with " + pattern + " in:\n" + output());
			}
			Thread.sleep(50);
		}
	}

	/** The address of its API, once it serves it. */
	String origin() throws InterruptedException {
		return "http://localhost:" + await("^READY \\d+$").substring("READY ".length());
	}

	/** Gives the application a command and waits until it has carried it out. */
	void command(String command) throws InterruptedException {
		send(command);
		await("^DONE " + command + "$");
	}

	private void send(String command) {
		try {
			OutputStream input = process.getOutputStream();
			input.write((command + "\n").getBytes(StandardCharsets.UTF_8));
			input.flush();
		}
		catch (IOException ex) {
			throw new UncheckedIOException(ex);
		}
	}

	HttpResponse<String> request(String method, String path, String body) throws IOException, InterruptedException {
		HttpRequest.Builder request = HttpRequest.newBuilder(URI.create(origin() + path)).method(method,
				body == null ? HttpRequest.BodyPublishers.noBody() : HttpRequest.BodyPublishers.ofString(body));
		if (body != null) {
			request.header("Content-Type", "application/json");
		}
		return http.send(request.build(), HttpResponse.BodyHandlers.ofString());
	}

	/** Shuts the application down orderly and returns its exit code, with all of its output read. */
	int quit() throws InterruptedException {
		send("quit");
		return awaitExit();
	}

	/** Waits for the process to end by itself, with all of its output read. */
	int awaitExit() throws InterruptedException {
		assertTrue(process.waitFor(PATIENCE_NANOS, TimeUnit.NANOSECONDS), () -> "still running:\n" + output());
		reader.join(10_000);
		return process.exitValue();
	}

	@Override
	public void close() {
		process.destroyForcibly();
	}
}
