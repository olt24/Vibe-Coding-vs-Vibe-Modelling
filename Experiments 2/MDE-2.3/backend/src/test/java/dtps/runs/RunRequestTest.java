package dtps.runs;

import dtps.simulation.BatchOrder;
import dtps.simulation.RunParameters;
import dtps.simulation.SlotType;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class RunRequestTest {

  private static RunRequest request(String name, int speed, boolean all, String keys, int chance, int share,
                                    int retries, int recovery, int red, int blue, String order, int seed) {
    return new RunRequest(name, speed, all, keys, chance, share, retries, recovery, red, blue, order, seed, false);
  }

  private static RunRequest partial(String keys) {
    return request("Run", 1, false, keys, 0, 0, 2, 10, 1, 1, "COLOR_SORTED", 0);
  }

  @Test
  void convertsPercentagesAndSeconds() {
    RunParameters parameters = request("Run", 3, true, "ignored", 30, 10, 2, 10, 5, 4, "RANDOM", 0).parameters(42);

    assertEquals(0.3, parameters.errorChance());
    assertEquals(0.1, parameters.nonRecoverableChance());
    assertEquals(10_000, parameters.errorRecoveryTimeMs());
    assertEquals(BatchOrder.RANDOM, parameters.packageOrder());
    assertEquals(42, parameters.seed());
    assertEquals(RunParameters.allSlots(), parameters.slots());
  }

  @Test
  void keepsTheKeysOfAPartialRunInLineOrder() {
    RunRequest request = partial(" highBay, sortingLine,highBay");

    assertTrue(request.problem().isEmpty());
    assertEquals("sortingLine,highBay", request.storedMachineKeys());
    assertEquals(List.of(SlotType.SORTING_LINE, SlotType.HIGH_BAY), request.slots());
  }

  @Test
  void aFullRunStoresNoKeys() {
    assertEquals("", request("Run", 1, true, "highBay", 0, 0, 0, 0, 1, 0, "COLOR_SORTED", 0).storedMachineKeys());
  }

  @Test
  void acceptsTheLimitsOfTheParameters() {
    assertTrue(request("n", 7, true, "", 100, 100, 0, 0, 0, 1, "RANDOM", Integer.MAX_VALUE).problem().isEmpty());
  }

  @Test
  void namesWhatPreventsARun() {
    List<RunRequest> refused = List.of(
        request(" ", 1, true, "", 0, 0, 2, 10, 1, 1, "COLOR_SORTED", 0),
        request(null, 1, true, "", 0, 0, 2, 10, 1, 1, "COLOR_SORTED", 0),
        request("n", 0, true, "", 0, 0, 2, 10, 1, 1, "COLOR_SORTED", 0),
        request("n", 1, true, "", 101, 0, 2, 10, 1, 1, "COLOR_SORTED", 0),
        request("n", 1, true, "", 0, -1, 2, 10, 1, 1, "COLOR_SORTED", 0),
        request("n", 1, true, "", 0, 0, -1, 10, 1, 1, "COLOR_SORTED", 0),
        request("n", 1, true, "", 0, 0, 2, -1, 1, 1, "COLOR_SORTED", 0),
        request("n", 1, true, "", 0, 0, 2, 10, -1, 1, "COLOR_SORTED", 0),
        request("n", 1, true, "", 0, 0, 2, 10, 0, 0, "COLOR_SORTED", 0),
        request("n", 1, true, "", 0, 0, 2, 10, 1, 1, "SORTED", 0),
        request("n", 1, true, "", 0, 0, 2, 10, 1, 1, "COLOR_SORTED", -5),
        partial(""),
        partial(" , "),
        partial(null),
        partial("sortingLine,punchingMachine"));

    for (RunRequest request : refused) {
      assertTrue(request.problem().isPresent(), request.toString());
    }
  }

  @Test
  void refusesMoreWorkpiecesThanTheLimit() {
    assertTrue(request("n", 1, true, "", 0, 0, 0, 0, 100_000, 100_000, "RANDOM", 0).problem().isEmpty());
    assertEquals("More than 100000 workpieces of a colour",
        request("n", 1, true, "", 0, 0, 0, 0, 100_001, 0, "RANDOM", 0).problem().orElseThrow());
    assertEquals("More than 100000 workpieces of a colour",
        request("n", 1, true, "", 0, 0, 0, 0, 0, Integer.MAX_VALUE, "RANDOM", 0).problem().orElseThrow());
  }
}
