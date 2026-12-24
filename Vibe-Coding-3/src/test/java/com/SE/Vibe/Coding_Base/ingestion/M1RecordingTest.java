package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Stream;

import com.SE.Vibe.Coding_Base.twin.Branch;
import com.SE.Vibe.Coding_Base.twin.ColorPresent;
import com.SE.Vibe.Coding_Base.twin.GripperPosition;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.Twin;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;

import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

/** SRS AC-1: one pass of M-1 through the message processor. */
class M1RecordingTest {

	private static final TwinRegistry REGISTRY = new TwinRegistry();
	private static final MessageProcessor PROCESSOR = new MessageProcessor(REGISTRY);
	private static final Map<Machine, Integer> STATE_CHANGES = new EnumMap<>(Machine.class);

	@BeforeAll
	static void feedOnePass() {
		PROCESSOR.addListener((previous, current) -> {
			if (previous.state() != current.state()) {
				STATE_CHANGES.merge(current.machine(), 1, Integer::sum);
			}
		});
		M1Recording.feed(PROCESSOR);
	}

	@Test
	void everyTwinEndsIdle() {
		assertAll(REGISTRY.all().stream()
				.map(twin -> () -> assertEquals(MachineState.IDLE, twin.state(), twin.machine().machineName())));
	}

	@Test
	void sortingLine() {
		assertEquals(attributes("conveyorRunning", false, "colorPresent", ColorPresent.RED,
				"ejectedToBranch", Branch.MIDDLE), REGISTRY.get(Machine.SORTING_LINE_01).attributes());
	}

	@Test
	void vacuumGrippers() {
		assertGripper(Machine.VACUUM_GRIPPER_02, 124.7, 54, 124);
		assertGripper(Machine.VACUUM_GRIPPER_01, 296.5, 0, 0);
	}

	@Test
	void conveyorBelt() {
		assertEquals(attributes("forward", false, "conveyorRunning", false),
				REGISTRY.get(Machine.CONVEYOR_BELT_01).attributes());
	}

	@Test
	void multiProcessing() {
		assertEquals(attributes("gripperPosition", GripperPosition.TURNTABLE, "turntablePosVacuum", false,
				"turntablePosBelt", true, "turntablePosSaw", false, "sensOven", true, "ovenLight", false,
				"compressorOn", false), REGISTRY.get(Machine.MULTI_PROCESSING_01).attributes());
	}

	@Test
	void highBay() {
		assertEquals(attributes("cantileverForward", false, "cantileverBackward", false, "cantileverUp", false,
				"cantileverDown", false, "conveyorForward", false, "conveyorBackward", false,
				"horizontal", 0L, "height", 0L), REGISTRY.get(Machine.HIGH_BAY_01).attributes());
	}

	@Test
	void stateChangesInProcessOrder() {
		assertEquals(List.of(2, 4, 2, 14, 2, 4), Stream.of(Machine.values())
				.map(machine -> STATE_CHANGES.getOrDefault(machine, 0)).toList());
	}

	@Test
	void everyMessageIsCounted() {
		MessageCounts counts = PROCESSOR.counts();

		assertEquals(31_911, counts.received());
		assertEquals(31_911, counts.applied() + counts.ignored());
	}

	private static void assertGripper(Machine machine, double rotationToOneDecimal, long height, long forward) {
		Twin twin = REGISTRY.get(machine);
		assertEquals(rotationToOneDecimal, Math.round((double) twin.attribute("rotation") * 10) / 10.0,
				machine.machineName());
		assertEquals(height, twin.attribute("height"), machine.machineName());
		assertEquals(forward, twin.attribute("forward"), machine.machineName());
	}

	private static Map<String, Object> attributes(Object... namesAndValues) {
		Map<String, Object> attributes = new LinkedHashMap<>();
		for (int i = 0; i < namesAndValues.length; i += 2) {
			attributes.put((String) namesAndValues[i], namesAndValues[i + 1]);
		}
		return attributes;
	}
}
