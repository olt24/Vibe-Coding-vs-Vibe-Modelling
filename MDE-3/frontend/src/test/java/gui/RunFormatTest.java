package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The texts of the run list and the run results page without any GUI. */
class RunFormatTest {

  private static List<Double> multipliers(double... values) {
    java.util.List<Double> list = new java.util.ArrayList<Double>();
    for (double v : values) {
      list.add(v);
    }
    return list;
  }

  // ----------------------------------------------------------------- list row

  @Test
  void aRunWithOnlyVacuumGripper01At2Shows1MachineChanged() {
    assertEquals("s = 20, g = 1.5, 1 machines with m ≠ 1.0",
        RunFormat.summary(20, 1.5, multipliers(1.0, 1.0, 1.0, 2.0, 1.0, 1.0)));
  }

  @Test
  void theDefaultsShowNoChangedMachines() {
    assertEquals("s = 2, g = 1.0, 0 machines with m ≠ 1.0",
        RunFormat.summary(2, 1.0, multipliers(1.0, 1.0, 1.0, 1.0, 1.0, 1.0)));
  }

  @Test
  void everyMultiplierThatIsNotOneCounts() {
    assertEquals(6, RunFormat.machinesChanged(multipliers(0.5, 0.6, 1.1, 1.5, 1.9, 2.0)));
    assertEquals(2, RunFormat.machinesChanged(multipliers(0.5, 1.0, 1.0, 1.0, 1.0, 2.0)));
    assertEquals(0, RunFormat.machinesChanged(multipliers(1.0, 1.0, 1.0, 1.0, 1.0, 1.0)));
  }

  @Test
  void rounding1Point04StillCountsAsOne() {
    // stored values are one-decimal numbers; a value that only differs by floating-point noise
    assertEquals(0, RunFormat.machinesChanged(multipliers(1.0000000001, 0.9999999999, 1.0, 1.0,
        1.0, 1.0)));
    assertEquals(1, RunFormat.machinesChanged(multipliers(1.1, 1.0, 1.0, 1.0, 1.0, 1.0)));
  }

  @Test
  void aMissingListCountsNoMachines() {
    assertEquals(0, RunFormat.machinesChanged(null));
    assertEquals(0, RunFormat.machinesChanged(multipliers()));
    assertEquals("s = 5, g = 3.0, 0 machines with m ≠ 1.0", RunFormat.summary(5, 3.0, null));
  }

  @Test
  void durationText() {
    assertEquals("36 s", RunFormat.durationText(36_000));
    assertEquals("0 s", RunFormat.durationText(0));
    assertEquals("0 s", RunFormat.durationText(999));
    assertEquals("5 min 36 s", RunFormat.durationText(336_000));
    assertEquals("1 min 0 s", RunFormat.durationText(60_000));
    assertEquals("59 s", RunFormat.durationText(59_999));
    assertEquals("0 s", RunFormat.durationText(-5));
    assertEquals("75 min 0 s", RunFormat.durationText(4_500_000));
  }

  @Test
  void startText() {
    assertEquals("2026-11-25 18:50:38",
        RunFormat.startText(LocalDateTime.of(2026, 11, 25, 18, 50, 38)));
    assertEquals("2026-01-02 03:04:05",
        RunFormat.startText(LocalDateTime.of(2026, 1, 2, 3, 4, 5)));
    assertEquals("-", RunFormat.startText(null));
  }

  // ----------------------------------------------------------------- results page

  @Test
  void parameterLinesNameTheMachinesInProcessOrder() {
    List<String> lines = RunFormat.parameterLines(150, 2, 1.0,
        multipliers(0.5, 1.2, 1.4, 1.6, 1.8, 2.0));
    assertEquals(Arrays.asList(
        "Simulated duration T: 150 minutes",
        "Speed multiplier s: 2",
        "Package generation interval g: 1.0 minutes",
        "SortingLine01 multiplier m: 0.5",
        "VacuumGripper02 multiplier m: 1.2",
        "ConveyorBelt01 multiplier m: 1.4",
        "VacuumGripper01 multiplier m: 1.6",
        "MultiProcessing01 multiplier m: 1.8",
        "HighBay01 multiplier m: 2.0"), lines);
  }

  @Test
  void missingMultipliersAreShownAsOne() {
    List<String> lines = RunFormat.parameterLines(10, 5, 2.5, null);
    assertEquals(9, lines.size());
    assertEquals("HighBay01 multiplier m: 1.0", lines.get(8));
  }

  @Test
  void energyPerPackageIsTotalDividedByGeneratedAndZeroForNone() {
    assertEquals(8.5, RunFormat.energyPerPackage(731.1, 86), 0.01);
    assertEquals(0.0, RunFormat.energyPerPackage(731.1, 0));
    assertEquals(0.0, RunFormat.energyPerPackage(0, 0));
    assertEquals(0.0, RunFormat.energyPerPackage(5, -1));
  }

  @Test
  void resultLinesShowEveryStoredFigure() {
    List<String> lines = RunFormat.resultLines(150, 86, 60, 34.4, 1, 1.74,
        Arrays.asList(36, 34, 16), 731.1);
    assertEquals(Arrays.asList(
        "Expected packages: 150",
        "Generated packages: 86",
        "Estimated throughput: 60 packages/h",
        "Real throughput: 34.4 packages/h",
        "Estimated time per package: 1 min",
        "Real time per package: 1.7 min",
        "Packages per hour: 36, 34, 16",
        "Total energy: 731.1 Wh",
        "Energy per package: 8.5 Wh"), lines);
  }

  @Test
  void aRunWithoutPackagesShowsZeroEnergyPerPackageAndNoHourlyList() {
    List<String> lines = RunFormat.resultLines(10, 0, 0, 0, 1, 0, Arrays.<Integer>asList(), 12.0);
    assertEquals("Generated packages: 0", lines.get(1));
    assertEquals("Packages per hour: -", lines.get(6));
    assertEquals("Energy per package: 0.0 Wh", lines.get(8));
  }

  @Test
  void machineLineAndOrder() {
    assertEquals("VacuumGripper01: energy 12.5 Wh, overheating 2, processed steps 172",
        RunFormat.machineLine("VacuumGripper01", 12.5, 2, 172));
    assertEquals(0, RunFormat.machineIndex("SortingLine01"));
    assertEquals(3, RunFormat.machineIndex("VacuumGripper01"));
    assertEquals(5, RunFormat.machineIndex("HighBay01"));
    assertEquals(6, RunFormat.machineIndex("Unknown"));
  }

  @Test
  void theNoteNamesTheFiguresThatAreNotStored() {
    String note = RunFormat.unavailableNote();
    assertEquals(true, note.contains("Completed packages"));
    assertEquals(true, note.contains("packages per colour"));
    assertEquals(true, note.contains("lead time"));
  }

  @Test
  void joinedList() {
    assertEquals("36, 34, 16", RunFormat.joined(Arrays.asList(36, 34, 16)));
    assertEquals("7", RunFormat.joined(Arrays.asList(7)));
    assertEquals("-", RunFormat.joined(null));
  }
}
