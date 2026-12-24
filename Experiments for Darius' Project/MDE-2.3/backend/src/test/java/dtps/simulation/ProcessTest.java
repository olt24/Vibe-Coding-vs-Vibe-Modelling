package dtps.simulation;

import org.junit.jupiter.api.Test;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.Arrays;
import java.util.List;

import static dtps.simulation.SlotType.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ProcessTest {

  @Test
  void theSlotsHaveTheCyclesAndNamesOfTheLine() {
    assertEquals(List.of(4_000L, 7_000L, 4_000L, 7_000L, 12_000L, 10_000L),
        Arrays.stream(values()).map(SlotType::cycleMs).toList());
    assertEquals(List.of(4, 6, 3, 6, 9, 8), Arrays.stream(values()).map(s -> s.transitions().size()).toList());
    assertEquals(List.of("sortingLine", "vacuumGripper", "conveyorBelt", "vacuumGripper", "multiProcessing", "highBay"),
        Arrays.stream(values()).map(SlotType::machineName).toList());
    assertEquals(VACUUM_GRIPPER_2, ofSlotKey("vacuumGripper-2").orElseThrow());
    assertEquals("takeItemOffConveyorBelt", VACUUM_GRIPPER_2.processName());
  }

  @Test
  void theBatchIsSortedByColourUnlessTheOrderIsRandom() {
    List<Workpiece> sorted = Workpiece.batch(2, 3, BatchOrder.COLOR_SORTED, 42);
    assertEquals(List.of(1, 2, 3, 4, 5), sorted.stream().map(Workpiece::number).toList());
    assertEquals("RR BBB".replace(" ", ""), colours(sorted));

    String shuffled = colours(Workpiece.batch(10, 10, BatchOrder.RANDOM, 42));
    assertEquals(shuffled, colours(Workpiece.batch(10, 10, BatchOrder.RANDOM, 42)));
    assertNotEquals("R".repeat(10) + "B".repeat(10), shuffled);
    assertNotEquals(shuffled, colours(Workpiece.batch(10, 10, BatchOrder.RANDOM, 43)));
  }

  private static String colours(List<Workpiece> batch) {
    return String.join("", batch.stream().map(w -> w.colour().name().substring(0, 1)).toList());
  }

  @Test
  void parametersKeepTheSlotsInLineOrderAndRefuseImpossibleRuns() {
    assertEquals(List.of(SORTING_LINE, HIGH_BAY),
        new Runs.Setup().partial(HIGH_BAY, SORTING_LINE).parameters().slots());
    assertThrows(IllegalArgumentException.class, () -> new Runs.Setup().partial().parameters());
    assertThrows(IllegalArgumentException.class, () -> new Runs.Setup().speed(0).parameters());
  }

  @Test
  void aLogKeeps400LinesAndSaysHowManyWereSkipped() {
    ActionLog log = new ActionLog(Clock.fixed(Instant.parse("2026-05-12T09:08:07.006Z"), ZoneOffset.UTC));
    for (int i = 1; i <= 400; i++) {
      log.add("line " + i);
    }
    assertEquals(400, log.text().split("\n").length);
    assertTrue(log.text().startsWith("09:08:07.006 line 1\n"));

    log.add("line 401");

    String[] lines = log.text().split("\n");
    assertEquals(400, lines.length);
    assertEquals("2 lines skipped", lines[0]);
    assertEquals("09:08:07.006 line 3", lines[1]);
    assertEquals("09:08:07.006 line 401", lines[399]);
  }

  @Test
  void transitionsChangeTheInternalAttributesAndResetThem() {
    Runs.Record record = new Runs.Record();
    SlotInternals[] baking = new SlotInternals[1];
    SlotInternals[] stored = new SlotInternals[1];
    SimulationEngine engine = new SimulationEngine(
        new Runs.Setup().partial(MULTI_PROCESSING, HIGH_BAY).workpieces(1, 1).parameters(),
        new SimulationObserver() {
          @Override
          public void stateEntered(SlotType slot, ProcessState state, SlotInternals internals) {
            record.stateEntered(slot, state, internals);
            if (state == ProcessState.BAKE) {
              baking[0] = internals;
            }
            if (state == ProcessState.STORE_ITEM) {
              stored[0] = internals;
            }
          }
        });
    engine.start();
    Runs.await(engine, java.time.Duration.ofSeconds(30));

    assertTrue(baking[0].ovenLight() && baking[0].itemInOven());
    assertEquals(2, stored[0].storedItems());
    assertFalse(stored[0].itemOnCantilever());
    assertEquals(SlotInternals.Crane.RACK, stored[0].cranePosition());
    SlotInternals oven = record.internals.get(MULTI_PROCESSING);
    assertFalse(oven.ovenLight() || oven.itemInOven() || oven.sawRunning());
    assertEquals(SlotInternals.Turntable.VACUUM, oven.turntablePosition());
    assertEquals(SlotInternals.Crane.HOME, record.internals.get(HIGH_BAY).cranePosition());
  }
}
