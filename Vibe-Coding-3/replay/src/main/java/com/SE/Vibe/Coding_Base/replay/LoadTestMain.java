package com.SE.Vibe.Coding_Base.replay;

import java.io.IOException;
import java.nio.file.NoSuchFileException;
import java.time.Duration;
import java.time.Instant;
import java.util.function.Consumer;

/**
 * Starts the load generator, normally as {@code gradle :replay:loadTest}. Exit code 0 for a successful
 * run, 1 for a failed one, 2 for unusable settings or an unusable recording.
 */
public final class LoadTestMain {

	static final int OK = 0;
	static final int FAILED = 1;
	static final int BAD_SETTINGS = 2;

	private static final Duration RETRY_DELAY = Duration.ofSeconds(2);

	private LoadTestMain() {
	}

	public static void main(String[] args) throws InterruptedException {
		System.exit(run(args, line -> System.out.println(Instant.now() + " loadTest: " + line),
				line -> System.err.println(Instant.now() + " loadTest: " + line)));
	}

	static int run(String[] args, Consumer<String> log, Consumer<String> errors) throws InterruptedException {
		LoadSettings settings;
		try {
			settings = LoadSettings.from(args);
		}
		catch (IllegalArgumentException ex) {
			errors.accept(ex.getMessage());
			return BAD_SETTINGS;
		}
		PahoLink link;
		try {
			link = new PahoLink(settings.brokerUrl(), RETRY_DELAY, log);
		}
		catch (IllegalArgumentException ex) {
			errors.accept(LoadSettings.BROKER_URL + " is not a usable broker URL: '" + settings.brokerUrl() + "' ("
					+ ex.getMessage() + ")");
			return BAD_SETTINGS;
		}
		Recording recording;
		try {
			recording = Recording.read(settings.file());
		}
		catch (IOException ex) {
			String reason = ex instanceof NoSuchFileException ? "no such file" : ex.getMessage();
			errors.accept("Cannot read " + LoadSettings.FILE + " '" + settings.file() + "': " + reason);
			return BAD_SETTINGS;
		}
		log.accept("Publishing " + settings.messages() + " messages at " + settings.rate() + " per second to "
				+ settings.brokerUrl() + ". They look like the line's messages: use a test broker only, never the "
				+ "line's.");
		LoadGenerator.Result result = new LoadGenerator(recording, settings, link, Ticker.SYSTEM, log).run();
		if (!result.succeeded()) {
			errors.accept("The load test failed: " + result.failure());
			return FAILED;
		}
		return OK;
	}
}
