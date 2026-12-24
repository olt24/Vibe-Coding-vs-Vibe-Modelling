package com.SE.Vibe.Coding_Base.replay;

import java.io.IOException;
import java.io.PrintStream;
import java.nio.file.Path;
import java.time.Duration;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Entry point of the load test, started by {@code gradle :replay:loadTest}. It publishes lines of the
 * recording on the line's own topics, so it must only ever be pointed at a test broker.
 */
public final class LoadTestMain {

	private static final long MAX_RATE = 100_000;
	private static final long MAX_SECONDS = 86_400;
	/** How long to wait for Paho to report the last acknowledgements it has already received. */
	private static final Duration REPORT_LIMIT = Duration.ofSeconds(5);

	private static final Logger log = LoggerFactory.getLogger(LoadTestMain.class);

	private LoadTestMain() {
	}

	/** @param args broker address, messages per second, seconds, and the recording's path */
	public static void main(String[] args) {
		System.exit(run(args, System.out));
	}

	/** Runs the load the arguments describe, prints the report and returns the exit code. */
	static int run(String[] args, PrintStream out) {
		String brokerUrl;
		long rate;
		long seconds;
		Recording recording;
		try {
			if (args.length != 4) {
				throw new IllegalArgumentException("Expected: brokerUrl rate seconds recording");
			}
			brokerUrl = args[0].trim();
			ReplaySettings.requireHost("brokerUrl", brokerUrl);
			rate = positive("rate", args[1], MAX_RATE);
			seconds = positive("seconds", args[2], MAX_SECONDS);
			recording = Recording.read(Path.of(args[3]));
		}
		catch (IllegalArgumentException e) {
			log.error("{}", e.getMessage());
			return ReplayMain.BAD_CONFIGURATION;
		}
		catch (IOException e) {
			log.error("Cannot read the recording: {}", e.toString());
			return ReplayMain.BAD_CONFIGURATION;
		}

		try (MqttPublisher publisher = new MqttPublisher(brokerUrl)) {
			publisher.connect();
			log.info("Publishing {} messages at {} per second for {} s", rate * seconds, rate, seconds);
			LoadGenerator.Result result = new LoadGenerator(recording, publisher, ReplayClock.system())
					.run(rate, seconds);
			long acknowledged = reportedAcknowledgements(publisher, result.published());
			out.println(result.describe(acknowledged));
			if (acknowledged != result.published()) {
				log.error("Not every message was acknowledged");
				return ReplayMain.FAILURE;
			}
			if (!result.keptRate()) {
				log.error("The rate of {} messages per second was not kept", rate);
				return ReplayMain.FAILURE;
			}
			return ReplayMain.SUCCESS;
		}
		catch (InterruptedException e) {
			Thread.currentThread().interrupt();
			return ReplayMain.FAILURE;
		}
		catch (Exception e) {
			log.error("The load test failed", e);
			return ReplayMain.FAILURE;
		}
	}

	private static long reportedAcknowledgements(MqttPublisher publisher, long expected) throws InterruptedException {
		long deadline = System.nanoTime() + REPORT_LIMIT.toNanos();
		while (publisher.acknowledged() < expected && System.nanoTime() < deadline) {
			Thread.sleep(10);
		}
		return publisher.acknowledged();
	}

	private static long positive(String name, String text, long max) {
		try {
			long number = Long.parseLong(text.trim());
			if (number > 0 && number <= max) {
				return number;
			}
		}
		catch (NumberFormatException e) {
			// Reported below.
		}
		throw new IllegalArgumentException(
				name + " must be a whole number from 1 to " + max + ", not '" + text + "'");
	}
}
