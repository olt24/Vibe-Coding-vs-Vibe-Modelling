package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor.Outcome;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor.ProcessResult;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

/** AC-1: all of M-1 through the processor gives Table 7.1 and the state-change and phase counts. */
class ReplayOfM1Test {

	/** The first two fields (topic, payload) of every record; quoted fields with doubled quotes. */
	static List<String[]> readM1() throws IOException {
		String text = Files.readString(Path.of("material/simple_process.csv"), StandardCharsets.UTF_8);
		List<String[]> records = new ArrayList<>();
		List<String> fields = new ArrayList<>();
		StringBuilder field = new StringBuilder();
		boolean quoted = false;
		for (int i = 0; i < text.length(); i++) {
			char c = text.charAt(i);
			if (quoted) {
				if (c == '"') {
					if (i + 1 < text.length() && text.charAt(i + 1) == '"') {
						field.append('"');
						i++;
					} else {
						quoted = false;
					}
				} else {
					field.append(c);
				}
			} else if (c == '"') {
				quoted = true;
			} else if (c == ',') {
				fields.add(field.toString());
				field.setLength(0);
			} else if (c == '\n') {
				fields.add(field.toString());
				field.setLength(0);
				records.add(fields.toArray(new String[0]));
				fields = new ArrayList<>();
			} else if (c != '\r') {
				field.append(c);
			}
		}
		return records;
	}

	@Test
	void allOfM1ReproducesAc1() throws IOException {
		TestMachines t = new TestMachines();
		MessageProcessor p = t.processor();
		List<MonitoringMachine> line = t.inLineOrder();
		int[] stateChanges = new int[6];
		int[] runningPhases = new int[6];
		int accepted = 0;
		int ignored = 0;
		int invalid = 0;
		List<String[]> records = readM1();
		assertEquals(31911, records.size());
		for (String[] r : records) {
			assertEquals(6, r.length);
			MonitoringMachine before = line.stream().filter(m -> r[0].startsWith(m.getMqttTopic() + "/")).findFirst().orElse(null);
			MachineState was = before == null ? null : before.getState();
			ProcessResult result = p.process(r[0], r[1].getBytes(StandardCharsets.UTF_8));
			switch (result.outcome()) {
				case ACCEPTED -> accepted++;
				case IGNORED -> ignored++;
				case INVALID -> invalid++;
			}
			if (result.stateChanged()) {
				int i = line.indexOf(result.machine());
				stateChanges[i]++;
				if (result.machine().getState() == MachineState.RUNNING && was != MachineState.RUNNING) {
					runningPhases[i]++;
				}
			}
		}
		assertArrayEquals(new int[] { 4, 22, 4, 7, 4, 8 }, stateChanges, "state changes in line order");
		assertArrayEquals(new int[] { 1, 7, 1, 2, 1, 2 }, runningPhases, "RUNNING phases in line order");
		assertEquals(0, invalid, "M-1 holds no invalid message");
		assertEquals(31911, accepted + ignored);
		// 17 island-level messages and the 10 PunchingMachine messages are ignored
		assertEquals(27, ignored);

		// Table 7.1
		for (MonitoringMachine m : line) {
			assertEquals(MachineState.INITIALIZED_IDLE, m.getState(), m.getDisplayName());
			assertEquals("Never", m.getLastMaintenance());
			assertEquals("Unknown", m.getMaintenanceDue());
		}
		assertFalse(t.sortingLine.isConveyorRunning() || t.sortingLine.isCompressorRunning() || t.sortingLine.isActRedEjector());
		assertEquals(296.47, t.gripper1.getRotation(), 0.01);
		assertEquals(0, t.gripper1.getHeight());
		assertEquals(0, t.gripper1.getForward());
		assertNoGripperFlag(t.gripper1);
		assertFalse(t.conveyor.isForward() || t.conveyor.isConveyorRunning());
		assertEquals(124.71, t.gripper2.getRotation(), 0.01);
		assertEquals(54, t.gripper2.getHeight());
		assertEquals(124, t.gripper2.getForward());
		assertNoGripperFlag(t.gripper2);
		assertTrue(t.multi.isSensOven());
		assertFalse(t.multi.isConveyorRunning() || t.multi.isActOvenInward() || t.multi.isOvenLight()
				|| t.multi.isActGripperToOven() || t.multi.isSensTurntablePosVacuum() || t.multi.isActRotClockwise()
				|| t.multi.isSensTurntablePosSaw() || t.multi.isActSaw() || t.multi.isConveyorForward()
				|| t.multi.isCompressor());
		assertFalse(t.highBay.isActDown() || t.highBay.isActUp() || t.highBay.isActCantileverForward()
				|| t.highBay.isActCantileverBackward());
	}

	private static void assertNoGripperFlag(com.SE.Vibe.Coding_Base.monitoring.MonitoringVacuumGripper g) {
		assertFalse(g.isActVerticalUp() || g.isActVerticalDown() || g.isActRotRight() || g.isActRotLeft()
				|| g.isActArmOut() || g.isActArmIn() || g.isCompressorOn() || g.isValve(), g.getDisplayName());
	}
}
