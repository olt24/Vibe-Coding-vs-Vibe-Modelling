package com.SE.Vibe.Coding_Base.replay;

import java.io.IOException;
import java.nio.file.NoSuchFileException;
import java.time.Duration;
import java.time.Instant;
import java.util.Map;
import java.util.function.Consumer;

/**
 * Starts the replay of a recording to an MQTT broker. Exit code 0 after the last repetition, 2 for
 * unusable settings or an unusable recording.
 */
public final class ReplayMain {

	static final int OK = 0;
	static final int BAD_SETTINGS = 2;

	private static final Duration RETRY_DELAY = Duration.ofSeconds(2);

	private ReplayMain() {
	}

	public static void main(String[] args) throws InterruptedException {
		System.exit(run(System.getenv(), line -> System.out.println(Instant.now() + " replay: " + line),
				line -> System.err.println(Instant.now() + " replay: " + line)));
	}

	static int run(Map<String, String> environment, Consumer<String> log, Consumer<String> errors)
			throws InterruptedException {
		Settings settings;
		try {
			settings = Settings.from(environment);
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
			errors.accept(Settings.BROKER_URL + " is not a usable broker URL: '" + settings.brokerUrl() + "' ("
					+ ex.getMessage() + ")");
			return BAD_SETTINGS;
		}
		Recording recording;
		try {
			recording = Recording.read(settings.file());
		}
		catch (IOException ex) {
			String reason = ex instanceof NoSuchFileException ? "no such file" : ex.getMessage();
			errors.accept("Cannot read " + Settings.FILE + " '" + settings.file() + "': " + reason);
			return BAD_SETTINGS;
		}
		log.accept("Replaying " + recording.messages().size() + " messages from " + settings.file() + ", "
				+ settings.repetitions() + " time(s), to " + settings.brokerUrl());
		new Replayer(recording, settings.repetitions(), link, Ticker.SYSTEM, log).run();
		return OK;
	}
}
