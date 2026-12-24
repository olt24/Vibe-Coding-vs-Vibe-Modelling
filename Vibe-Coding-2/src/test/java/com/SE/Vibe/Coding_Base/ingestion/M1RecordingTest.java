package com.SE.Vibe.Coding_Base.ingestion;

import static org.assertj.core.api.Assertions.assertThat;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.GripperPosition;
import com.SE.Vibe.Coding_Base.twin.LiveTwin;
import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.SortingBranch;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

/** SRS AC-1: one complete pass of M-1, starting from the initial twins. */
class M1RecordingTest {

	private static final LiveTwinStore twins = new LiveTwinStore();
	private static final RecordingLogger log = new RecordingLogger();
	private static final MessageProcessor processor = new MessageProcessor(twins, log.logger);
	private static final Map<Machine, Integer> stateChanges = new EnumMap<>(Machine.class);

	@BeforeAll
	static void feedOnePass() {
		Map<Machine, TwinState> states = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			states.put(machine, twins.get(machine).state());
			stateChanges.put(machine, 0);
		}
		twins.addListener(twin -> {
			Machine machine = Machine.byName(twin.machineName()).orElseThrow();
			if (states.put(machine, twin.state()) != twin.state()) {
				stateChanges.merge(machine, 1, Integer::sum);
			}
		});

		M1Recording.feed(processor);
	}

	@Test
	void processesEveryMessageOfTheRecordingWithoutAWarning() {
		MessageCounts counts = processor.counts();

		assertThat(counts.received()).isEqualTo(31_911);
		assertThat(counts.applied() + counts.ignored()).isEqualTo(31_911);
		assertThat(counts.applied()).isPositive();
		assertThat(log.warnings).isEmpty();
	}

	@Test
	void changesStateAsOftenAsAc1Says() {
		assertThat(stateChanges.values()).containsExactly(2, 4, 2, 14, 2, 4);
	}

	@Test
	void leavesAllMachinesIdle() {
		assertThat(twins.all()).extracting(LiveTwin::state).containsOnly(TwinState.IDLE);
	}

	@Test
	void sortingLineEndsAsInTable71() {
		assertThat(attributes(Machine.SORTING_LINE_01))
				.containsEntry("conveyorRunning", false)
				.containsEntry("colorPresent", PackageColor.RED)
				.containsEntry("ejectedToBranch", SortingBranch.MIDDLE);
	}

	@Test
	void vacuumGrippersEndAsInTable71() {
		assertGripper(Machine.VACUUM_GRIPPER_02, "124.7", 54, 124);
		assertGripper(Machine.VACUUM_GRIPPER_01, "296.5", 0, 0);
	}

	@Test
	void conveyorBeltEndsAsInTable71() {
		assertThat(attributes(Machine.CONVEYOR_BELT_01))
				.containsEntry("forward", false)
				.containsEntry("conveyorRunning", false);
	}

	@Test
	void multiProcessingEndsAsInTable71() {
		assertThat(attributes(Machine.MULTI_PROCESSING_01))
				.containsEntry("turntablePosBelt", true)
				.containsEntry("sensOven", true)
				.containsEntry("turntablePosVacuum", false)
				.containsEntry("turntablePosSaw", false)
				.containsEntry("ovenLight", false)
				.containsEntry("compressorOn", false)
				.containsEntry("gripperPosition", GripperPosition.TURNTABLE);
	}

	@Test
	void highBayEndsAsInTable71() {
		for (String flag : List.of("cantileverForward", "cantileverBackward", "cantileverUp", "cantileverDown",
				"conveyorForward", "conveyorBackward")) {
			assertThat(attributes(Machine.HIGH_BAY_01)).containsEntry(flag, false);
		}
		assertThat(attributes(Machine.HIGH_BAY_01))
				.containsEntry("horizontal", 0L)
				.containsEntry("height", 0L);
	}

	private static Map<String, Object> attributes(Machine machine) {
		return twins.get(machine).attributes();
	}

	/** Table 7.1 gives rotations to one decimal. */
	private static void assertGripper(Machine machine, String rotation, long height, long forward) {
		assertThat(BigDecimal.valueOf((double) attributes(machine).get("rotation")).setScale(1, RoundingMode.HALF_UP))
				.isEqualByComparingTo(rotation);
		assertThat(attributes(machine))
				.containsEntry("height", height)
				.containsEntry("forward", forward);
	}
}
