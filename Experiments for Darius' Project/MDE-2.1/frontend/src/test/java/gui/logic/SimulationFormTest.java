/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.simulation.SlotKey;
import org.junit.jupiter.api.Test;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The defaults, the choices and the check of the new-run form (SRS Table 3.3, SIM-3). */
class SimulationFormTest {

  private static final boolean[] NONE = new boolean[6];

  private static List<String> check(String name, boolean full, boolean[] chosen, String speed, String error,
                                    String nonRecoverable, String retries, String recovery, String red,
                                    String blue, String order, String seed) {
    return SimulationForm.problems(name, full, chosen, speed, error, nonRecoverable, retries, recovery, red,
        blue, order, seed);
  }

  /** The defaults of Table 3.3 with a partial run of the sorting line. */
  private static List<String> defaultsWith(String name, boolean full, boolean[] chosen) {
    return check(name, full, chosen, SimulationForm.DEFAULT_SPEED, SimulationForm.DEFAULT_ERROR_CHANCE,
        SimulationForm.DEFAULT_NON_RECOVERABLE, SimulationForm.DEFAULT_RETRIES,
        SimulationForm.DEFAULT_RECOVERY_SEC, SimulationForm.DEFAULT_RED, SimulationForm.DEFAULT_BLUE,
        SimulationForm.DEFAULT_ORDER, SimulationForm.DEFAULT_SEED);
  }

  private static boolean[] only(int... slots) {
    boolean[] chosen = new boolean[6];
    for (int slot : slots) {
      chosen[slot] = true;
    }
    return chosen;
  }

  @Test
  void theDefaultsAreThoseOfTable33() {
    assertEquals("1", SimulationForm.DEFAULT_SPEED);
    assertEquals("0", SimulationForm.DEFAULT_ERROR_CHANCE);
    assertEquals("0", SimulationForm.DEFAULT_NON_RECOVERABLE);
    assertEquals("2", SimulationForm.DEFAULT_RETRIES);
    assertEquals("10", SimulationForm.DEFAULT_RECOVERY_SEC);
    assertEquals("1", SimulationForm.DEFAULT_RED);
    assertEquals("1", SimulationForm.DEFAULT_BLUE);
    assertEquals("COLOR_SORTED", SimulationForm.DEFAULT_ORDER);
    assertEquals("0", SimulationForm.DEFAULT_SEED);
    assertEquals("", SimulationForm.machineKeys(NONE), "no machine is selected");
  }

  @Test
  void theDefaultNameCountsTheRunsPlusOne() {
    assertEquals("Simulation 1", SimulationForm.defaultName(0));
    assertEquals("Simulation 3", SimulationForm.defaultName(2));
  }

  @Test
  void theSpeedsAreExactlyTheThirteenPresets() {
    assertEquals(List.of("1", "2", "5", "10", "20", "50", "100", "200", "500", "1000", "2000", "5000", "10000"),
        SimulationForm.speedTexts());
  }

  @Test
  void theSlotKeysAreThoseOfTheBackendInLineOrder() {
    List<String> backend = Arrays.stream(SlotKey.values()).map(SlotKey::key).toList();
    assertEquals(backend, Arrays.asList(SimulationForm.SLOT_KEYS));
  }

  @Test
  void theKeysOfAPartialRunAreInLineOrderWhateverWasChosenFirst() {
    assertEquals("sortingLine,highBay", SimulationForm.machineKeys(only(5, 0)));
    assertEquals("vacuumGripper-1,vacuumGripper-2", SimulationForm.machineKeys(only(3, 1)));
    assertEquals("", SimulationForm.machineKeys(null));
  }

  @Test
  void aPartialRunWithAMachineAndTheDefaultsHasNoProblem() {
    assertEquals(List.of(), defaultsWith("Simulation 1", false, only(0)));
    assertEquals(List.of(), defaultsWith("Simulation 1", true, NONE), "a full run needs no choice");
  }

  @Test
  void aBlankNameIsRefused() {
    for (String name : new String[] {"", "   ", null}) {
      List<String> problems = defaultsWith(name, true, NONE);
      assertEquals(1, problems.size(), "" + name);
      assertTrue(problems.get(0).contains("name is blank"), problems.get(0));
    }
  }

  @Test
  void noWorkpieceIsRefused() {
    List<String> problems = check("x", true, NONE, "1", "0", "0", "2", "10", "0", "0", "COLOR_SORTED", "0");
    assertEquals(1, problems.size());
    assertTrue(problems.get(0).contains("No workpiece"), problems.get(0));
    assertEquals(List.of(), check("x", true, NONE, "1", "0", "0", "2", "10", "0", "1", "COLOR_SORTED", "0"));
    assertEquals(List.of(), check("x", true, NONE, "1", "0", "0", "2", "10", "5", "0", "COLOR_SORTED", "0"));
  }

  @Test
  void anErrorChanceAbove100PercentIsRefused() {
    List<String> problems = check("x", true, NONE, "1", "101", "0", "2", "10", "1", "1", "COLOR_SORTED", "0");
    assertEquals(1, problems.size());
    assertTrue(problems.get(0).contains("error chance is above 100 %"), problems.get(0));
    assertEquals(List.of(), check("x", true, NONE, "1", "100", "0", "2", "10", "1", "1", "COLOR_SORTED", "0"));
  }

  @Test
  void aPartialRunWithoutAMachineIsRefused() {
    List<String> problems = defaultsWith("x", false, NONE);
    assertEquals(1, problems.size());
    assertTrue(problems.get(0).contains("partial run needs at least one machine"), problems.get(0));
  }

  @Test
  void everyProblemIsNamed() {
    List<String> problems = check(" ", false, NONE, "1", "120", "0", "2", "10", "0", "0", "COLOR_SORTED", "0");
    assertEquals(4, problems.size(), "" + problems);
    assertTrue(problems.get(0).contains("name"));
    assertTrue(problems.get(1).contains("error chance"));
    assertTrue(problems.get(2).contains("workpiece"));
    assertTrue(problems.get(3).contains("machine"));
  }

  @Test
  void aValueThatIsNotAWholeNumberInItsRangeNamesItsField() {
    String[][] cases = {
        // error, non-recoverable, retries, recovery, red, blue, seed, expected word
        {"x", "0", "2", "10", "1", "1", "0", "error chance"},
        {"0", "-1", "2", "10", "1", "1", "0", "non-recoverable share"},
        {"0", "0", "two", "10", "1", "1", "0", "retries"},
        {"0", "0", "2", "1.5", "1", "1", "0", "recovery time"},
        {"0", "0", "2", "10", "", "1", "0", "red workpieces"},
        {"0", "0", "2", "10", "1", "99999999999", "0", "blue workpieces"},
        {"0", "0", "2", "10", "1", "1", "2147483648", "seed"},
    };
    for (String[] c : cases) {
      List<String> problems = check("x", true, NONE, "1", c[0], c[1], c[2], c[3], c[4], c[5], "COLOR_SORTED", c[6]);
      assertEquals(1, problems.size(), c[7] + ": " + problems);
      assertTrue(problems.get(0).contains(c[7]), problems.get(0));
    }
    assertEquals(List.of(), check("x", true, NONE, "1", "0", "0", "2", "10", "1", "1", "COLOR_SORTED", "2147483647"));
  }

  @Test
  void aSpeedOutsideThePresetsAndAnUnknownOrderAreRefused() {
    assertTrue(check("x", true, NONE, "3", "0", "0", "2", "10", "1", "1", "COLOR_SORTED", "0").get(0)
        .contains("speed"));
    assertTrue(check("x", true, NONE, "0", "0", "0", "2", "10", "1", "1", "COLOR_SORTED", "0").get(0)
        .contains("speed"));
    assertTrue(check("x", true, NONE, "1", "0", "0", "2", "10", "1", "1", "SIDEWAYS", "0").get(0)
        .contains("order"));
    for (int speed : SimulationForm.SPEED_PRESETS) {
      assertEquals(List.of(), check("x", true, NONE, "" + speed, "0", "0", "2", "10", "1", "1", "RANDOM", "0"));
    }
  }

  @Test
  void aNumberMayHaveSpacesAroundIt() {
    assertEquals(12, SimulationForm.parseWhole(" 12 "));
    assertEquals(-1, SimulationForm.parseWhole("1 2"));
    assertEquals(-1, SimulationForm.parseWhole("+1"));
    assertEquals(-1, SimulationForm.parseWhole(null));
  }
}
