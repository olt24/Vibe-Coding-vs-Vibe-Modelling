package com.SE.Vibe.replay;

import java.io.IOException;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/** Stands in for the production line: publishes the recording to the bundled broker. */
public final class ReplayApplication {

	private static final Logger LOG = LoggerFactory.getLogger(ReplayApplication.class);

	private ReplayApplication() {
	}

	public static void main(String[] args) throws InterruptedException {
		ReplayConfig config;
		Recording recording;
		try {
			config = ReplayConfig.from(System.getenv());
			recording = Recording.load(config.file());
		} catch (IOException | IllegalArgumentException problem) {
			LOG.error("The replay cannot start: {}", problem.toString());
			System.exit(1);
			return;
		}
		LOG.info("Replaying {} messages from {} to {}, {}", recording.messages().size(), config.file(),
				config.brokerUrl(), config.passes() == 0 ? "endlessly" : config.passes() + " pass(es)");
		new Replayer(recording, new MqttBroker(config.brokerUrl()), Clock.SYSTEM).run(config.passes());
	}
}
