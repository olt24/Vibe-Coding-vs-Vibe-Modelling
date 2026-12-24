package com.SE.Vibe.Coding_Base.twin;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.junit.jupiter.api.Test;

class LiveTwinStoreTest {

	private static final Instant FIRST = Instant.parse("2025-05-12T12:00:00Z");
	private static final Instant SECOND = FIRST.plusSeconds(1);

	private final LiveTwinStore store = new LiveTwinStore();

	@Test
	void holdsSixIdleTwinsWithoutTimestampInProcessOrder() {
		assertThat(store.all()).extracting(LiveTwin::machineName).containsExactly("SortingLine01",
				"VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01");
		assertThat(store.all()).allSatisfy(twin -> {
			assertThat(twin.state()).isEqualTo(TwinState.IDLE);
			assertThat(twin.timestamp()).isNull();
		});
	}

	@Test
	void hasTheAttributesAndInitialValuesOfTable31() {
		assertAttributes(Machine.SORTING_LINE_01,
				"conveyorRunning=false", "colorPresent=null", "ejectedToBranch=null");
		assertAttributes(Machine.VACUUM_GRIPPER_02, "rotation=0.0", "height=0", "forward=0");
		assertAttributes(Machine.CONVEYOR_BELT_01, "forward=false", "conveyorRunning=false");
		assertAttributes(Machine.VACUUM_GRIPPER_01, "rotation=0.0", "height=0", "forward=0");
		assertAttributes(Machine.MULTI_PROCESSING_01, "gripperPosition=null", "turntablePosVacuum=false",
				"turntablePosBelt=false", "turntablePosSaw=false", "sensOven=false", "ovenLight=false",
				"compressorOn=false");
		assertAttributes(Machine.HIGH_BAY_01, "cantileverForward=false", "cantileverBackward=false",
				"cantileverUp=false", "cantileverDown=false", "conveyorForward=false", "conveyorBackward=false",
				"horizontal=0", "height=0");
	}

	@Test
	void givesOutTwinsThatCannotBeChangedAndDoNotChange() {
		LiveTwin before = store.get(Machine.CONVEYOR_BELT_01);
		Map<String, Object> attributes = before.attributes();

		assertThatThrownBy(() -> attributes.put("forward", true))
				.isInstanceOf(UnsupportedOperationException.class);
		store.update(Machine.CONVEYOR_BELT_01, FIRST, draft -> draft.set("forward", true));

		assertThat(before.attributes()).containsEntry("forward", false);
		assertThat(store.get(Machine.CONVEYOR_BELT_01).attributes()).containsEntry("forward", true);
		assertThat(store.get(Machine.CONVEYOR_BELT_01).timestamp()).isEqualTo(FIRST);
	}

	@Test
	void notifiesOfEachChangeInOrderButNotOfATimestampAlone() {
		List<LiveTwin> changes = new ArrayList<>();
		store.addListener(changes::add);

		store.update(Machine.CONVEYOR_BELT_01, FIRST, draft -> draft.set("forward", true));
		store.update(Machine.CONVEYOR_BELT_01, SECOND, draft -> draft.set("forward", true));
		store.update(Machine.HIGH_BAY_01, SECOND, draft -> draft.setState(TwinState.RUNNING));

		assertThat(changes).extracting(LiveTwin::machineName).containsExactly("ConveyorBelt01", "HighBay01");
		assertThat(changes.get(0).attributes()).containsEntry("forward", true);
		assertThat(changes.get(1).state()).isEqualTo(TwinState.RUNNING);
		assertThat(store.get(Machine.CONVEYOR_BELT_01).timestamp()).isEqualTo(SECOND);
	}

	@Test
	void aFailingListenerStopsNeitherTheUpdateNorOtherListeners() {
		List<LiveTwin> changes = new ArrayList<>();
		store.addListener(twin -> {
			throw new IllegalStateException("broken listener");
		});
		store.addListener(changes::add);

		store.update(Machine.CONVEYOR_BELT_01, FIRST, draft -> draft.set("forward", true));
		store.update(Machine.CONVEYOR_BELT_01, SECOND, draft -> draft.set("forward", false));

		assertThat(changes).hasSize(2);
		assertThat(store.get(Machine.CONVEYOR_BELT_01).attributes()).containsEntry("forward", false);
	}

	@Test
	void aFailedChangeLeavesTheTwinAsItWas() {
		LiveTwin before = store.get(Machine.CONVEYOR_BELT_01);

		assertThatThrownBy(() -> store.update(Machine.CONVEYOR_BELT_01, FIRST, draft -> {
			draft.set("forward", true);
			draft.set("noSuchAttribute", true);
		})).isInstanceOf(IllegalArgumentException.class);

		assertThat(store.get(Machine.CONVEYOR_BELT_01)).isSameAs(before);
	}

	@Test
	void restoresAStoredTwinWithoutNotifying() {
		List<LiveTwin> changes = new ArrayList<>();
		store.addListener(changes::add);
		LiveTwin stored = new LiveTwin("ConveyorBelt01", TwinState.RUNNING, FIRST,
				Map.of("forward", true, "conveyorRunning", true));

		store.restore(stored);

		assertThat(store.get(Machine.CONVEYOR_BELT_01)).isEqualTo(stored);
		assertThat(changes).isEmpty();
		assertThatThrownBy(() -> store.restore(new LiveTwin("ConveyorBelt01", TwinState.IDLE, FIRST, Map.of())))
				.isInstanceOf(IllegalArgumentException.class);
		assertThatThrownBy(() -> store.restore(new LiveTwin("Unknown01", TwinState.IDLE, FIRST, Map.of())))
				.isInstanceOf(IllegalArgumentException.class);
	}

	private void assertAttributes(Machine machine, String... expected) {
		assertThat(store.get(machine).attributes().entrySet())
				.extracting(entry -> entry.getKey() + "=" + entry.getValue())
				.containsExactly(expected);
	}
}
