package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.monitoring.*;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;

/** AC-1: all 31,911 messages of the recorded line data give Table 7.1. */
class RecordedPassTest {

	/** Reads the six-field records; payloads are quoted with doubled quotes. */
	static List<String[]> readRecords() throws IOException {
		List<String[]> out = new ArrayList<>();
		for (String line : Files.readAllLines(Path.of("material", "simple_process.csv"), StandardCharsets.UTF_8)) {
			if (line.isEmpty()) {
				continue;
			}
			List<String> f = new ArrayList<>();
			StringBuilder cur = new StringBuilder();
			boolean q = false;
			for (int i = 0; i < line.length(); i++) {
				char c = line.charAt(i);
				if (q) {
					if (c == '"' && i + 1 < line.length() && line.charAt(i + 1) == '"') {
						cur.append('"');
						i++;
					} else if (c == '"') {
						q = false;
					} else {
						cur.append(c);
					}
				} else if (c == '"') {
					q = true;
				} else if (c == ',') {
					f.add(cur.toString());
					cur.setLength(0);
				} else {
					cur.append(c);
				}
			}
			f.add(cur.toString());
			out.add(f.toArray(new String[0]));
		}
		return out;
	}

	@Test
	void recordedPassGivesTable71() throws IOException {
		var repo = RegistryTestSupport.repository();
		var registry = new MachineRegistry("config/machines.json", repo, new java.util.Random(1));
		registry.register();
		var processor = new MessageProcessor(registry, repo, List.<AcceptedMessageListener>of());

		List<MonitoringMachine> line = registry.findAllInLineOrder();
		Map<String, MachineState> last = new HashMap<>();
		Map<String, Integer> changes = new HashMap<>();
		Map<String, Integer> phases = new HashMap<>();
		for (MonitoringMachine m : line) {
			last.put(m.getMachineId(), m.getState());
			changes.put(m.getMachineId(), 0);
			phases.put(m.getMachineId(), 0);
		}

		List<String[]> records = readRecords();
		assertEquals(31911, records.size());
		for (String[] r : records) {
			processor.process(r[0], r[1].getBytes(StandardCharsets.UTF_8));
			for (MonitoringMachine m : line) {
				MachineState now = m.getState();
				MachineState was = last.get(m.getMachineId());
				if (now != was) {
					changes.merge(m.getMachineId(), 1, Integer::sum);
					if (now == MachineState.RUNNING) {
						phases.merge(m.getMachineId(), 1, Integer::sum);
					}
					last.put(m.getMachineId(), now);
				}
			}
		}

		assertTable71(line);

		// state changes and RUNNING phases in line order (AC-1)
		List<String> ids = line.stream().map(MonitoringMachine::getMachineId).toList();
		assertEquals(List.of(4, 22, 4, 7, 4, 8), ids.stream().map(changes::get).toList(), "state changes " + changes);
		assertEquals(List.of(1, 7, 1, 2, 1, 2), ids.stream().map(phases::get).toList(), "RUNNING phases " + phases);
	}

	/** The end values of Table 7.1 for the six machines in line order; also used by the broker test. */
	static void assertTable71(List<MonitoringMachine> line) {
		// Table 7.1: all six end INITIALIZED_IDLE
		for (MonitoringMachine m : line) {
			assertEquals(MachineState.INITIALIZED_IDLE, m.getState(), m.getMachineId());
			assertEquals("Never", m.getLastMaintenance());
			assertEquals("Unknown", m.getMaintenanceDue());
		}
		var sorting = (MonitoringSortingLine) line.get(0);
		assertFalse(sorting.isConveyorRunning() || sorting.isCompressorRunning() || sorting.isActRedEjector());

		var g1 = (MonitoringVacuumGripper) line.get(1);
		assertEquals(296.47, g1.getRotation(), 0.005);
		assertEquals(0, g1.getHeight());
		assertEquals(0, g1.getForward());
		assertNoGripperBooleans(g1);

		var belt = (MonitoringConveyorBelt) line.get(2);
		assertFalse(belt.isForward());
		assertFalse(belt.isConveyorRunning());

		var g2 = (MonitoringVacuumGripper) line.get(3);
		assertEquals(124.71, g2.getRotation(), 0.005);
		assertEquals(54, g2.getHeight());
		assertEquals(124, g2.getForward());
		assertNoGripperBooleans(g2);

		var mp = (MonitoringMultiProcessing) line.get(4);
		assertTrue(mp.isSensOven());
		long trueBooleans = mp.typeColumns().values().stream().filter(Boolean.TRUE::equals).count();
		assertEquals(1, trueBooleans, "only sensOven is true: " + mp.typeColumns());

		var hb = (MonitoringHighBay) line.get(5);
		assertFalse(hb.isActDown() || hb.isActUp() || hb.isActCantileverForward() || hb.isActCantileverBackward());
	}

	private static void assertNoGripperBooleans(MonitoringVacuumGripper g) {
		assertFalse(g.isActVerticalUp() || g.isActVerticalDown() || g.isActRotRight() || g.isActRotLeft()
				|| g.isActArmOut() || g.isActArmIn() || g.isCompressorOn() || g.isValve());
	}
}
