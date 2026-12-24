package com.SE.Vibe.Coding_Base.replay;

import java.io.IOException;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/** Entry point of the replay source. */
public final class ReplayMain {

	static final int SUCCESS = 0;
	static final int FAILURE = 1;
	static final int BAD_CONFIGURATION = 2;

	private static final Logger log = LoggerFactory.getLogger(ReplayMain.class);

	private ReplayMain() {
	}

	public static void main(String[] args) {
		System.exit(run(System.getenv()));
	}

	/** Replays as the environment says and returns the exit code. */
	static int run(Map<String, String> environment) {
		ReplaySettings settings;
		Recording recording;
		try {
			settings = ReplaySettings.fromEnvironment(environment);
			recording = Recording.read(settings.file());
		}
		catch (IllegalArgumentException e) {
			log.error("{}", e.getMessage());
			return BAD_CONFIGURATION;
		}
		catch (IOException e) {
			log.error("Cannot read the recording (REPLAY_FILE): {}", e.toString());
			return BAD_CONFIGURATION;
		}
		log.info("Replaying {} messages from {}, {} times", recording.messages().size(), settings.file(),
				settings.repetitions());
		try (MqttPublisher publisher = new MqttPublisher(settings.brokerUrl())) {
			publisher.connect();
			new Replayer(recording, publisher, ReplayClock.system()).run(settings.repetitions());
		}
		catch (InterruptedException e) {
			Thread.currentThread().interrupt();
			return FAILURE;
		}
		catch (Exception e) {
			log.error("The replay failed", e);
			return FAILURE;
		}
		log.info("Done: the broker has acknowledged every message");
		return SUCCESS;
	}
}
