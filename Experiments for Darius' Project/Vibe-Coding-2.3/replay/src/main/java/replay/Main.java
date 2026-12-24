package replay;

import java.io.IOException;
import java.io.Reader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.concurrent.locks.LockSupport;

public final class Main {

	private Main() {
	}

	public static void main(String[] args) throws Exception {
		ReplayConfig config;
		try {
			config = ReplayConfig.from(System.getenv());
		} catch (IllegalArgumentException e) {
			System.err.println(e.getMessage());
			System.exit(2);
			return;
		}
		List<ReplayMessage> messages;
		try (Reader in = Files.newBufferedReader(Path.of(config.file()), StandardCharsets.UTF_8)) {
			messages = CsvParser.parseMessages(in);
		} catch (IOException e) {
			System.err.println("Cannot read " + config.file() + ": " + e.getMessage());
			System.exit(2);
			return;
		}
		if (messages.isEmpty()) {
			System.err.println("No messages in " + config.file());
			System.exit(2);
			return;
		}
		System.out.println("Loaded " + messages.size() + " messages from " + config.file());
		long pauseNanos = Math.round(messages.get(0).gapSeconds() * 1_000_000_000d);

		try (Publisher publisher = new Publisher(config.brokerUrl())) {
			publisher.connectWithRetry();
			int pass = 0;
			while (config.endless() || pass < config.passes()) {
				pass++;
				int published = publisher.publishPass(messages);
				System.out.println("Pass " + pass + " finished: Published " + published + " messages");
				if (config.endless() || pass < config.passes()) {
					LockSupport.parkNanos(pauseNanos);
				}
			}
		}
	}
}
