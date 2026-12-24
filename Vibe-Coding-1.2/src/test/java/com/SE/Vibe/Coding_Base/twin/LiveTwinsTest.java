package com.SE.Vibe.Coding_Base.twin;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.junit.jupiter.api.Test;

class LiveTwinsTest {

	private final LiveTwins twins = new LiveTwins();

	@Test
	void holdsTheSixMachinesInProcessOrder() {
		assertEquals(List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
				"MultiProcessing01", "HighBay01"),
				twins.all().stream().map(TwinSnapshot::machineName).toList());
	}

	@Test
	void startsWithTheInitialValuesOfTable31() {
		for (TwinSnapshot twin : twins.all()) {
			assertEquals(TwinState.IDLE, twin.state());
			assertNull(twin.timestamp());
		}
		assertAttributes(Machine.SORTING_LINE_01, "conveyorRunning=false, colorPresent=null, ejectedToBranch=null");
		assertAttributes(Machine.VACUUM_GRIPPER_02, "rotation=0.0, height=0, forward=0");
		assertAttributes(Machine.CONVEYOR_BELT_01, "forward=false, conveyorRunning=false");
		assertAttributes(Machine.VACUUM_GRIPPER_01, "rotation=0.0, height=0, forward=0");
		assertAttributes(Machine.MULTI_PROCESSING_01, "turntablePosVacuum=false, turntablePosBelt=false, "
				+ "turntablePosSaw=false, sensOven=false, ovenLight=false, compressorOn=false, gripperPosition=null");
		assertAttributes(Machine.HIGH_BAY_01, "cantileverForward=false, cantileverBackward=false, "
				+ "cantileverUp=false, cantileverDown=false, conveyorForward=false, conveyorBackward=false, "
				+ "horizontal=0, height=0");
	}

	@Test
	void snapshotsCannotBeModified() {
		TwinSnapshot twin = twins.get(Machine.SORTING_LINE_01);

		assertThrows(UnsupportedOperationException.class, () -> twin.attributes().put("conveyorRunning", true));
		assertThrows(UnsupportedOperationException.class,
				() -> Machine.SORTING_LINE_01.type().initialAttributes().clear());
	}

	@Test
	void snapshotDoesNotShareTheGivenMap() {
		Map<String, Object> source = new LinkedHashMap<>(Map.of("forward", false));
		TwinSnapshot twin = new TwinSnapshot("ConveyorBelt01", TwinState.IDLE, null, source);

		source.put("forward", true);

		assertEquals(false, twin.attributes().get("forward"));
	}

	@Test
	void announcesValueChangesButNotNewTimestamps() {
		List<TwinSnapshot> seen = new ArrayList<>();
		twins.addListener(seen::add);

		twins.replace(Machine.HIGH_BAY_01, running(Instant.ofEpochSecond(1)));
		twins.replace(Machine.HIGH_BAY_01, running(Instant.ofEpochSecond(2)));

		assertEquals(1, seen.size());
		assertEquals(Instant.ofEpochSecond(2), twins.get(Machine.HIGH_BAY_01).timestamp());
	}

	@Test
	void aFailingListenerDoesNotStopTheOthers() {
		List<TwinSnapshot> seen = new ArrayList<>();
		twins.addListener(twin -> {
			throw new IllegalStateException("listener failure");
		});
		twins.addListener(seen::add);

		twins.replace(Machine.HIGH_BAY_01, running(Instant.EPOCH));

		assertEquals(1, seen.size());
		assertEquals(TwinState.RUNNING, twins.get(Machine.HIGH_BAY_01).state());
	}

	@Test
	void rejectsATwinOfAnotherMachine() {
		assertThrows(IllegalArgumentException.class,
				() -> twins.replace(Machine.SORTING_LINE_01, running(Instant.EPOCH)));
	}

	private static TwinSnapshot running(Instant timestamp) {
		return new TwinSnapshot("HighBay01", TwinState.RUNNING, timestamp,
				Machine.HIGH_BAY_01.type().initialAttributes());
	}

	private void assertAttributes(Machine machine, String expected) {
		assertEquals("{" + expected + "}", twins.get(machine).attributes().toString());
	}
}
