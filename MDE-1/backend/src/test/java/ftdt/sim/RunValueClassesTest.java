package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The plain value classes that carry the parameters and results of a run. */
class RunValueClassesTest {

  static final String[] ORDER = {"SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"};

  static List<Double> multipliers(double... values) {
    List<Double> list = new ArrayList<>();
    for (double value : values) {
      list.add(value);
    }
    return list;
  }

  static List<MachineOutcome> machines() {
    List<MachineOutcome> list = new ArrayList<>();
    for (int i = 0; i < ORDER.length; i++) {
      list.add(new MachineOutcome(ORDER[i], 10.5 * (i + 1), i, 100 + i));
    }
    return list;
  }

  @Test
  void parametersNeedExactlySixMultipliers() {
    RunParameters ok = new RunParameters(0, 1, 30, 10, 2.5, multipliers(1, 1.5, 0.5, 2, 1, 1.1));
    assertEquals(6, ok.getMachinePowerMultipliers().size());
    assertEquals(2.5, ok.getPackageGenerationInterval());
    assertThrows(IllegalArgumentException.class,
        () -> new RunParameters(0, 1, 30, 10, 2.5, multipliers(1, 1, 1, 1, 1)));
    assertThrows(IllegalArgumentException.class,
        () -> new RunParameters(0, 1, 30, 10, 2.5, multipliers(1, 1, 1, 1, 1, 1, 1)));
    assertThrows(IllegalArgumentException.class,
        () -> new RunParameters(0, 1, 30, 10, 2.5, null));
    assertThrows(IllegalArgumentException.class, () -> new RunParameters(0, 1, 30, 10, 2.5,
        new ArrayList<>(Arrays.asList(1.0, 1.0, null, 1.0, 1.0, 1.0))));
  }

  @Test
  void parametersCopyTheirListAndDoNotExposeIt() {
    List<Double> source = multipliers(1, 1, 1, 1, 1, 1);
    RunParameters parameters = new RunParameters(0, 0, 5, 1, 1.0, source);
    source.set(0, 9.0);
    assertEquals(1.0, parameters.getMachinePowerMultipliers().get(0));
    assertThrows(UnsupportedOperationException.class,
        () -> parameters.getMachinePowerMultipliers().add(1.0));
  }

  @Test
  void aMachineOutcomeNeedsAKnownMachineAndNoNegativeValues() {
    assertEquals("HighBay01", new MachineOutcome("HighBay01", 0, 0, 0).getMachineName());
    assertThrows(IllegalArgumentException.class, () -> new MachineOutcome("Nope01", 0, 0, 0));
    assertThrows(IllegalArgumentException.class, () -> new MachineOutcome("HighBay01", -1, 0, 0));
    assertThrows(IllegalArgumentException.class, () -> new MachineOutcome("HighBay01", 0, -1, 0));
    assertThrows(IllegalArgumentException.class, () -> new MachineOutcome("HighBay01", 0, 0, -1));
  }

  @Test
  void anOutcomeNeedsSixMachineResultsInProcessOrder() {
    List<Integer> perHour = new ArrayList<>(Arrays.asList(3, 4));
    List<Double> series = new ArrayList<>(Arrays.asList(1.5, 2.5));
    RunOutcome outcome = new RunOutcome(10, 9, 30, 28.5, 6, 6.5, perHour, 100.0, series, machines());
    assertEquals(6, outcome.getMachines().size());
    assertEquals("SortingLine01", outcome.getMachines().get(0).getMachineName());

    List<MachineOutcome> swapped = machines();
    swapped.add(0, swapped.remove(1));
    assertThrows(IllegalArgumentException.class,
        () -> new RunOutcome(1, 1, 1, 1, 1, 1, perHour, 1, series, swapped));
    List<MachineOutcome> five = machines();
    five.remove(5);
    assertThrows(IllegalArgumentException.class,
        () -> new RunOutcome(1, 1, 1, 1, 1, 1, perHour, 1, series, five));
    assertThrows(IllegalArgumentException.class,
        () -> new RunOutcome(1, 1, 1, 1, 1, 1, null, 1, series, machines()));
    assertThrows(IllegalArgumentException.class,
        () -> new RunOutcome(1, 1, 1, 1, 1, 1, perHour, 1, null, machines()));
  }

  @Test
  void anOutcomeCopiesItsLists() {
    List<Integer> perHour = new ArrayList<>(Arrays.asList(3, 4));
    RunOutcome outcome = new RunOutcome(1, 1, 1, 1, 1, 1, perHour, 1,
        new ArrayList<Double>(), machines());
    perHour.add(5);
    assertEquals(2, outcome.getPackagesPerHour().size());
  }
}
