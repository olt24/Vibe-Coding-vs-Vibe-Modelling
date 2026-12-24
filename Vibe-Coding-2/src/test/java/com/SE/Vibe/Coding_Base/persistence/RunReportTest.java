package com.SE.Vibe.Coding_Base.persistence;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.entry;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.IntStream;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import org.assertj.core.data.Offset;
import org.junit.jupiter.api.Test;

/** The values of a run that are worked out when it is read (PLAN.md I-15, I-18). */
class RunReportTest {

	private static final Offset<Double> EXACT = Offset.offset(1e-9);

	private static RunReport.Stored stored(long generated, double totalEnergyWh) {
		return new RunReport.Stored(40, generated, 40, 36, 1, 1.67, List.of((int) generated), totalEnergyWh,
				List.of(totalEnergyWh), List.of(totalEnergyWh));
	}

	/** The six machines with these energies and overheating events, given in reverse order. */
	private static List<RunReport.StoredMachine> machines(double[] energies, int... events) {
		List<RunReport.StoredMachine> machines = new ArrayList<>(IntStream.range(0, 6)
				.mapToObj(i -> new RunReport.StoredMachine(Machine.values()[i].machineName(), energies[i],
						events[i], 10 + i))
				.toList());
		Collections.reverse(machines);
		return machines;
	}

	private static final double[] ENERGIES = { 10, 20, 30, 40, 50, 150 };

	@Test
	void listsTheMachinesInProcessOrderWithTheirShareAndEnergyPerPackage() {
		RunReport report = RunReport.of(stored(40, 300), machines(ENERGIES, 0, 0, 0, 0, 0, 0), List.of());

		assertThat(report.machines()).extracting(RunReport.MachineReport::machineName).containsExactly(
				"SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01",
				"HighBay01");
		assertThat(report.machines()).extracting(RunReport.MachineReport::energySharePercent)
				.usingElementComparator((a, b) -> Math.abs(a - b) < 1e-9 ? 0 : a.compareTo(b))
				.containsExactly(10.0 / 3, 20.0 / 3, 10.0, 40.0 / 3, 50.0 / 3, 50.0);
		assertThat(report.machines().stream().mapToDouble(RunReport.MachineReport::energySharePercent).sum())
				.isCloseTo(100, EXACT);
		assertThat(report.machines().get(5).energyPerPackageWh()).isCloseTo(150.0 / 40, EXACT);
		assertThat(report.machines().get(5).processedSteps()).isEqualTo(15);
		assertThat(report.energyPerPackageWh()).isCloseTo(7.5, EXACT);
	}

	@Test
	void addsUpThePackageRecordsByColour() {
		RunReport report = RunReport.of(stored(10, 300), machines(ENERGIES, 0, 0, 0, 0, 0, 0),
				List.of(new RunReport.ColourTotals(PackageColor.WHITE, 6, 4, 700_000_000),
						new RunReport.ColourTotals(PackageColor.RED, 4, 2, 500_000_000)));

		assertThat(report.packagesPerColour()).containsExactly(entry(PackageColor.RED, 4L),
				entry(PackageColor.BLUE, 0L),
				entry(PackageColor.WHITE, 6L));
		assertThat(report.completedPackages()).isEqualTo(6);
		assertThat(report.averageLeadTimeSeconds()).isEqualTo(200);
	}

	@Test
	void hasNoLeadTimeWithoutACompletedPackage() {
		RunReport report = RunReport.of(stored(1, 300), machines(ENERGIES, 0, 0, 0, 0, 0, 0),
				List.of(new RunReport.ColourTotals(PackageColor.BLUE, 1, 0, 0)));

		assertThat(report.completedPackages()).isZero();
		assertThat(report.averageLeadTimeSeconds()).isNull();
	}

	@Test
	void givesZeroForASharePerPackageWhoseDivisorIsZero() {
		RunReport report = RunReport.of(stored(0, 0), machines(new double[6], 0, 0, 0, 0, 0, 0), List.of());

		assertThat(report.energyPerPackageWh()).isZero();
		assertThat(report.machines()).allSatisfy(machine -> {
			assertThat(machine.energySharePercent()).isZero();
			assertThat(machine.energyPerPackageWh()).isZero();
		});
	}

	@Test
	void namesTheOneMachineWithTheMostOverheatingEvents() {
		RunReport report = RunReport.of(stored(36, 300), machines(ENERGIES, 0, 1, 0, 2, 0, 0), List.of());

		assertThat(report.mostOverheated()).containsExactly("VacuumGripper01");
	}

	@Test
	void namesEveryTiedMachineInProcessOrder() {
		assertThat(RunReport.of(stored(36, 300), machines(ENERGIES, 0, 3, 1, 3, 0, 3), List.of()).mostOverheated())
				.containsExactly("VacuumGripper02", "VacuumGripper01", "HighBay01");
		assertThat(RunReport.of(stored(36, 300), machines(ENERGIES, 1, 1, 1, 1, 1, 1), List.of()).mostOverheated())
				.hasSize(6);
	}

	@Test
	void namesNoMachineWhenNoneOverheated() {
		RunReport report = RunReport.of(stored(36, 300), machines(ENERGIES, 0, 0, 0, 0, 0, 0), List.of());

		assertThat(report.mostOverheated()).isEmpty();
	}
}
