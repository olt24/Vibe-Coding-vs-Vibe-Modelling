package com.SE.Vibe.Coding_Base.replay;

import java.io.IOException;
import java.util.Map;

import org.eclipse.paho.client.mqttv3.MqttException;

/**
 * The replay source: publishes a recording of the production line to a broker.
 * It stands in for the line and is no part of FT-DT.
 */
public final class ReplayMain {

	static final int SUCCESS = 0;
	/** The replay broke off; started again, it begins a new pass. */
	static final int FAILED = 1;
	/** A setting or the recording is unusable. */
	static final int UNUSABLE = 2;

	private static final long RETRY_MILLIS = 2_000;

	private ReplayMain() {
	}

	public static void main(String[] args) throws InterruptedException {
		System.exit(run(System.getenv()));
	}

	static int run(Map<String, String> environment) throws InterruptedException {
		try {
			Settings settings = Settings.from(environment);
			Recording recording = read(settings);
			MqttPublisher publisher = waitForBroker(settings.brokerUrl());
			log("Replaying " + recording.messages().size() + " messages, " + settings.repetitions() + " time(s)");
			new Replayer(Ticker.SYSTEM, publisher).replay(recording, settings.repetitions());
			publisher.finish();
			log("Done: the broker acknowledged every message");
			return SUCCESS;
		} catch (IllegalArgumentException unusable) {
			log("Cannot start: " + unusable.getMessage());
			return UNUSABLE;
		} catch (ReplayException failure) {
			log("Replay stopped: " + failure.getMessage());
			return FAILED;
		}
	}

	private static Recording read(Settings settings) {
		try {
			return Recording.read(settings.file());
		} catch (IOException failure) {
			throw new IllegalArgumentException(Settings.FILE + " cannot be read: " + settings.file() + " ("
					+ failure.getClass().getSimpleName() + ")");
		}
	}

	private static MqttPublisher waitForBroker(String url) throws InterruptedException {
		// Credentials stand before the last @ and are not shown.
		String shown = url.replaceAll("(?<=://).*@", "");
		boolean reported = false;
		while (true) {
			try {
				MqttPublisher publisher = open(url);
				log("Connected to " + shown);
				return publisher;
			} catch (MqttException failure) {
				if (!reported) {
					reported = true;
					log("Waiting for the broker at " + shown);
				}
				Thread.sleep(RETRY_MILLIS);
			}
		}
	}

	private static MqttPublisher open(String url) throws MqttException {
		try {
			return MqttPublisher.connect(url);
		} catch (IllegalArgumentException noAddress) {
			// Paho's message can repeat the URL with its credentials.
			throw new IllegalArgumentException(Settings.BROKER_URL
					+ " is no broker address; expected for example tcp://localhost:1883");
		}
	}

	private static void log(String line) {
		System.out.println(line);
	}
}
