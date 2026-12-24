package replay;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

public final class Main {

	public static void main(String[] args) throws Exception {
		String brokerUrl = env("BROKER_URL", "tcp://broker:1883");
		String file = env("REPLAY_FILE", "/data/simple_process.csv");
		int passes = Integer.parseInt(env("REPLAY_PASSES", "0"));

		List<Message> messages = new ArrayList<>();
		for (String[] record : CsvRecordParser.parse(Files.readString(Path.of(file), StandardCharsets.UTF_8))) {
			messages.add(Message.fromFields(record));
		}
		if (messages.isEmpty()) {
			System.err.println("No messages in " + file);
			System.exit(1);
		}
		System.out.println("Loaded " + messages.size() + " messages from " + file
				+ ", passes=" + (passes == 0 ? "endless" : passes));
		new Replayer(brokerUrl, messages, passes).run();
	}

	private static String env(String name, String fallback) {
		String v = System.getenv(name);
		return v == null || v.isBlank() ? fallback : v;
	}
}
