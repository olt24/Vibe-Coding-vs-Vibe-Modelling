package replay;

import static org.junit.jupiter.api.Assertions.*;

import java.util.Map;
import org.junit.jupiter.api.Test;

class ReplayConfigTest {

	@Test
	void defaults() {
		ReplayConfig c = ReplayConfig.from(Map.of());
		assertEquals("tcp://broker:1883", c.brokerUrl());
		assertEquals("/data/simple_process.csv", c.file());
		assertTrue(c.endless());
	}

	@Test
	void readsEnvironment() {
		ReplayConfig c = ReplayConfig.from(Map.of("BROKER_URL", "tcp://x:1", "REPLAY_FILE", "f.csv", "REPLAY_PASSES", "1"));
		assertEquals("tcp://x:1", c.brokerUrl());
		assertEquals("f.csv", c.file());
		assertEquals(1, c.passes());
		assertFalse(c.endless());
	}

	@Test
	void rejectsInvalidPasses() {
		assertThrows(IllegalArgumentException.class, () -> ReplayConfig.from(Map.of("REPLAY_PASSES", "abc")));
		assertThrows(IllegalArgumentException.class, () -> ReplayConfig.from(Map.of("REPLAY_PASSES", "-1")));
	}
}
