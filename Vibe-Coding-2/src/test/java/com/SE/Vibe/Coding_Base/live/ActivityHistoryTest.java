package com.SE.Vibe.Coding_Base.live;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.List;
import java.util.stream.IntStream;

import com.SE.Vibe.Coding_Base.twin.Machine;
import org.junit.jupiter.api.Test;

class ActivityHistoryTest {

	private final ActivityHistory history = new ActivityHistory(null);

	@Test
	void saysWhoseSamplesItHolds() {
		ActivityHistory ofRun = new ActivityHistory(7L);

		assertThat(history.all()).allSatisfy(activity -> assertThat(activity.runId()).isNull());
		assertThat(ofRun.all()).allSatisfy(activity -> assertThat(activity.runId()).isEqualTo(7L));
		assertThat(ofRun.isOfRun(7)).isTrue();
		assertThat(ofRun.isOfRun(8)).isFalse();
		assertThat(history.isOfRun(7)).isFalse();
	}

	@Test
	void listsTheSixMachinesInProcessOrderWithoutSamplesAtFirst() {
		assertThat(history.all()).extracting(MachineActivity::machineName).containsExactly("SortingLine01",
				"VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01");
		assertThat(history.all()).allSatisfy(activity -> assertThat(activity.samples()).isEmpty());
	}

	@Test
	void keepsTheLatestSixtySamplesOldestFirst() {
		for (int i = 0; i < 75; i++) {
			history.add(Machine.HIGH_BAY_01, i % 10 == 0);
		}

		List<Boolean> samples = history.all().get(5).samples();

		assertThat(samples).containsExactlyElementsOf(
				IntStream.range(15, 75).mapToObj(i -> i % 10 == 0).toList());
		assertThat(history.all().get(0).samples()).isEmpty();
	}

	@Test
	void givesOutSamplesThatDoNotChangeLater() {
		history.add(Machine.HIGH_BAY_01, true);
		List<Boolean> before = history.all().get(5).samples();

		history.add(Machine.HIGH_BAY_01, false);

		assertThat(before).containsExactly(true);
	}
}
