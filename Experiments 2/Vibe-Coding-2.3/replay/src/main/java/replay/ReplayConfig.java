package replay;

import java.util.Map;

/** Settings from environment variables. */
public record ReplayConfig(String brokerUrl, String file, int passes) {

	public static ReplayConfig from(Map<String, String> env) {
		String broker = env.getOrDefault("BROKER_URL", "tcp://broker:1883");
		String file = env.getOrDefault("REPLAY_FILE", "/data/simple_process.csv");
		String p = env.getOrDefault("REPLAY_PASSES", "0").trim();
		int passes;
		try {
			passes = Integer.parseInt(p);
		} catch (NumberFormatException e) {
			throw new IllegalArgumentException("REPLAY_PASSES must be a whole number but was '" + p + "'");
		}
		if (passes < 0) {
			throw new IllegalArgumentException("REPLAY_PASSES must be 0 (endless) or positive but was " + passes);
		}
		return new ReplayConfig(broker, file, passes);
	}

	public boolean endless() {
		return passes == 0;
	}
}
