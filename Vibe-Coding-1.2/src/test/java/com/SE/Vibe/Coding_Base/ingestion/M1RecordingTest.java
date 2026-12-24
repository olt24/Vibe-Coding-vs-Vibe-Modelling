package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.IOException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;
import com.SE.Vibe.Coding_Base.twin.TwinState;

import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

/** AC-1: one complete pass of recording M-1, fed to the message processor in file order. */
class M1RecordingTest {

	private static final LiveTwins twins = new LiveTwins();
	private static final RecordingLog log = new RecordingLog();
	private static final MessageProcessor processor = new MessageProcessor(twins, log.logger);
	private static final Map<Machine, Integer> stateChanges = new EnumMap<>(Machine.class);
	private static int messageCount;

	@BeforeAll
	static void replayOnePass() throws IOException {
		Map<Machine, TwinState> lastState = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			lastState.put(machine, TwinState.IDLE);
			stateChanges.put(machine, 0);
		}
		twins.addListener(twin -> {
			Machine machine = Machine.byName(twin.machineName()).orElseThrow();
			if (lastState.put(machine, twin.state()) != twin.state()) {
				stateChanges.merge(machine, 1, Integer::sum);
			}
		});
		List<M1Recording.Message> messages = M1Recording.read();
		messageCount = messages.size();
		for (M1Recording.Message message : messages) {
			processor.process(message.topic(), message.payload(), message.receiveTime());
		}
	}

	@Test
	void everyLineIsReadAndCounted() {
		IngestionCounts counts = processor.counts();

		assertEquals(31_911, messageCount);
		assertEquals(31_911, counts.received());
		assertEquals(31_911, counts.applied() + counts.ignored());
	}

	@Test
	void theRecordingCausesNoWarnings() {
		assertEquals(List.of(), log.warnings);
	}

	@Test
	void theStateOfEachMachineChangesAsOften() {
		assertEquals(List.of(2, 4, 2, 14, 2, 4), new ArrayList<>(stateChanges.values()));
	}

	@Test
	void theTwinsEndAsInTable71() {
		assertTwin(Machine.SORTING_LINE_01,
				"{conveyorRunning=false, colorPresent=RED, ejectedToBranch=MIDDLE}");
		assertTwin(Machine.VACUUM_GRIPPER_02, "{rotation=124.7, height=54, forward=124}");
		assertTwin(Machine.CONVEYOR_BELT_01, "{forward=false, conveyorRunning=false}");
		assertTwin(Machine.VACUUM_GRIPPER_01, "{rotation=296.5, height=0, forward=0}");
		assertTwin(Machine.MULTI_PROCESSING_01, "{turntablePosVacuum=false, turntablePosBelt=true, "
				+ "turntablePosSaw=false, sensOven=true, ovenLight=false, compressorOn=false, "
				+ "gripperPosition=TURNTABLE}");
		assertTwin(Machine.HIGH_BAY_01, "{cantileverForward=false, cantileverBackward=false, cantileverUp=false, "
				+ "cantileverDown=false, conveyorForward=false, conveyorBackward=false, horizontal=0, height=0}");
	}

	/** All six end IDLE. Rotations are compared to one decimal, as Table 7.1 gives them. */
	private static void assertTwin(Machine machine, String attributes) {
		TwinSnapshot twin = twins.get(machine);
		Map<String, Object> shown = new LinkedHashMap<>(twin.attributes());
		shown.computeIfPresent("rotation", (name, degrees) -> String.format(Locale.ROOT, "%.1f", degrees));

		assertEquals(TwinState.IDLE, twin.state(), machine.machineName());
		assertEquals(attributes, shown.toString(), machine.machineName());
		assertEquals(true, twin.timestamp().isAfter(Instant.parse("2025-05-12T00:00:00Z")), machine.machineName());
	}
}
