package com.SE.Vibe.Coding_Base.replay;

import java.io.IOException;
import java.io.PrintStream;
import java.nio.file.Path;
import java.util.Locale;

import org.eclipse.paho.client.mqttv3.MqttException;

/**
 * The load generator, run by {@code gradle :replay:loadTest}. Its arguments are
 * the broker URL, the messages per second, the seconds and the recording; an
 * empty one stands for its default. Like the replay it publishes, so it must
 * never be given the broker of the physical line.
 */
public final class LoadTestMain {

	record Load(String brokerUrl, int rate, int seconds, Path file) {

		static Load from(String... arguments) {
			return new Load(
					value(arguments, 0, "tcp://localhost:1883"),
					positiveNumber("rate", value(arguments, 1, "500")),
					positiveNumber("seconds", value(arguments, 2, "600")),
					Path.of(value(arguments, 3, "material/simple_process.csv")));
		}

		private static String value(String[] arguments, int index, String fallback) {
			return index < arguments.length && !arguments[index].isBlank() ? arguments[index].strip() : fallback;
		}

		private static int positiveNumber(String name, String text) {
			try {
				int number = Integer.parseInt(text);
				if (number > 0) {
					return number;
				}
			} catch (NumberFormatException notANumber) {
				// Reported below like a number that is not positive.
			}
			throw new IllegalArgumentException(name + " must be a whole number of at least 1, not: " + text);
		}
	}

	private LoadTestMain() {
	}

	public static void main(String[] args) throws InterruptedException {
		System.exit(run(System.out, args));
	}

	static int run(PrintStream out, String... arguments) throws InterruptedException {
		try {
			Load load = Load.from(arguments);
			Recording recording = read(load.file());
			// Credentials stand before the last @ and are not shown.
			String shown = load.brokerUrl().replaceAll("(?<=://).*@", "");
			MqttPublisher publisher = connect(load.brokerUrl(), shown);
			out.println("Publishing " + (long) load.rate() * load.seconds() + " messages to " + shown + " at "
					+ load.rate() + " per second for " + load.seconds() + " s");
			LoadGenerator.Report report = new LoadGenerator(Ticker.SYSTEM, publisher).run(recording, load.rate(),
					load.seconds(), published -> out.println("  " + published + " published"));
			out.println(describe(report));
			return report.succeeded() ? ReplayMain.SUCCESS : ReplayMain.FAILED;
		} catch (IllegalArgumentException unusable) {
			out.println("Cannot start: " + unusable.getMessage());
			return ReplayMain.UNUSABLE;
		} catch (ReplayException unreachable) {
			out.println("Load test failed: " + unreachable.getMessage() + ". Published 0, acknowledged 0");
			return ReplayMain.FAILED;
		}
	}

	static String describe(LoadGenerator.Report report) {
		double seconds = report.nanos() / 1e9;
		String counts = String.format(Locale.ROOT,
				"Published %d of %d messages, acknowledged %d, in %.1f s (%.1f per second)",
				report.published(), report.wanted(), report.acknowledged(), seconds,
				seconds > 0 ? report.acknowledged() / seconds : 0);
		return report.succeeded() ? counts : "Load test failed: " + report.failure() + ". " + counts;
	}

	private static Recording read(Path file) {
		try {
			return Recording.read(file);
		} catch (IOException failure) {
			throw new IllegalArgumentException("The recording cannot be read: " + file + " ("
					+ failure.getClass().getSimpleName() + ")");
		}
	}

	/** One attempt: a load test that cannot start is better told at once. */
	private static MqttPublisher connect(String url, String shown) throws ReplayException {
		try {
			return MqttPublisher.connect(url);
		} catch (MqttException unreachable) {
			throw new ReplayException("cannot connect to the broker at " + shown);
		} catch (IllegalArgumentException noAddress) {
			// Paho's message can repeat the URL with its credentials.
			throw new IllegalArgumentException("brokerUrl is no broker address; expected for example "
					+ "tcp://localhost:1883");
		}
	}
}
