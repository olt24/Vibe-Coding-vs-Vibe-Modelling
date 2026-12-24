/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

/** The fixed parts of the model: SRS Table 4.1, the batch, the configuration and the log. */
class ModelTest {

  /** Table 4.1 as the SRS writes it: key, process, cycle and "STATE ms" for each transition. */
  @ParameterizedTest
  @CsvSource(delimiter = '|', value = {
      "sortingLine|sortItem|4000|INIT 500, DETECT_COLOR 1000, SORT_ITEM 2000, FINALIZING 500",
      "vacuumGripper-1|takeItemOffSortingLine|7000|INIT 500, ROTATE_ARM_LEFT 2000, GRAB_ITEM 1000, "
          + "ROTATE_ARM_RIGHT 2000, RELEASE_ITEM 1000, FINALIZING 500",
      "conveyorBelt|transportItem|4000|INIT 500, TRANSPORT_ITEM 3000, FINALIZING 500",
      "vacuumGripper-2|takeItemOffConveyorBelt|7000|INIT 500, ROTATE_ARM_LEFT 2000, GRAB_ITEM 1000, "
          + "ROTATE_ARM_RIGHT 2000, RELEASE_ITEM 1000, FINALIZING 500",
      "multiProcessing|handleItem|12000|INIT 500, LOAD_OVEN 1000, BAKE 3000, UNLOAD_OVEN 1000, "
          + "TRANSFER_TO_TURNTABLE 1500, SAW 2000, TRANSFER_TO_CONVEYOR 1000, TRANSPORT_OUT 1500, FINALIZING 500",
      "highBay|insertItem|10000|INIT 500, RECEIVE_ITEM 1500, MOVE_TO_CONVEYOR 1500, PICK_ITEM 1000, "
          + "MOVE_TO_SLOT 2500, STORE_ITEM 1000, RETURN_HOME 1500, FINALIZING 500"})
  void everySlotHasTheProcessOfTable41(String key, String process, long cycle, String transitions) {
    SlotKey slot = SlotKey.of(key);

    assertEquals(process, slot.processName());
    assertEquals(cycle, slot.cycleMs());
    assertEquals(transitions, String.join(", ",
        slot.transitions().stream().map(t -> t.state() + " " + t.durationMs()).toList()));
  }

  @Test
  void theSlotsAreInLineOrderAndAFullRunHas44SecondsAnd36Transitions() {
    assertEquals(List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2",
        "multiProcessing", "highBay"), List.of(SlotKey.values()).stream().map(SlotKey::key).toList());
    assertEquals(44_000, List.of(SlotKey.values()).stream().mapToLong(SlotKey::cycleMs).sum());
    assertEquals(36, List.of(SlotKey.values()).stream().mapToInt(s -> s.transitions().size()).sum());
    assertEquals(List.of("sortingLine", "vacuumGripper", "conveyorBelt", "vacuumGripper", "multiProcessing",
        "highBay"), List.of(SlotKey.values()).stream().map(SlotKey::machineName).toList());
  }

  @Test
  void onlyTheSortingLineSwapsToolsAndOnlyTwoSlotsChargeForAColour() {
    for (SlotKey slot : SlotKey.values()) {
      assertEquals(slot == SlotKey.SORTING_LINE ? 500 : 0, slot.toolSwapMs(), slot.key());
      assertEquals(slot == SlotKey.MULTI_PROCESSING ? 500 : 0, slot.surchargeMs(Colour.RED), slot.key());
      assertEquals(slot == SlotKey.HIGH_BAY ? 400 : 0, slot.surchargeMs(Colour.BLUE), slot.key());
    }
    assertThrows(IllegalArgumentException.class, () -> SlotKey.of("vacuumGripper"));
  }

  private static String text(List<Workpiece> batch) {
    return String.join(" ", batch.stream().map(w -> w.number() + w.colour().name().substring(0, 1)).toList());
  }

  @Test
  void aSortedBatchIsRedThenBlueNumberedFromOne() {
    assertEquals("1R 2R 3B 4B 5B", text(Batch.of(2, 3, PackageOrder.COLOR_SORTED, 7)));
    assertEquals("1B", text(Batch.of(0, 1, PackageOrder.COLOR_SORTED, 7)));
  }

  @Test
  void aRandomBatchIsShuffledByTheSeedAndKeepsItsNumbers() {
    List<Workpiece> batch = Batch.of(10, 10, PackageOrder.RANDOM, 42);

    assertEquals(batch, Batch.of(10, 10, PackageOrder.RANDOM, 42));
    assertNotEquals(batch, Batch.of(10, 10, PackageOrder.RANDOM, 43));
    assertNotEquals(batch, Batch.of(10, 10, PackageOrder.COLOR_SORTED, 42));
    List<Workpiece> byNumber = new ArrayList<>(batch);
    byNumber.sort((a, b) -> a.number() - b.number());
    assertEquals(Batch.of(10, 10, PackageOrder.COLOR_SORTED, 0), byNumber);
    assertThrows(UnsupportedOperationException.class, () -> batch.remove(0));
  }

  private static RunConfig config(boolean full, List<SlotKey> slots, int speed, double chance, int red) {
    return new RunConfig(full, slots, speed, chance, 0, 2, 10_000, 1, red, 0, PackageOrder.COLOR_SORTED, false);
  }

  @Test
  void aFullRunHasAllSlotsAndAPartialOneItsOwnInLineOrder() {
    assertEquals(List.of(SlotKey.values()), config(true, null, 1, 0, 1).slots());
    assertEquals(List.of(SlotKey.SORTING_LINE, SlotKey.HIGH_BAY), config(false,
        List.of(SlotKey.HIGH_BAY, SlotKey.SORTING_LINE, SlotKey.HIGH_BAY), 1, 0, 1).slots());
  }

  @Test
  void refusesWhatNoRunCanDo() {
    List<SlotKey> belt = List.of(SlotKey.CONVEYOR_BELT);
    assertThrows(IllegalArgumentException.class, () -> config(false, List.of(), 1, 0, 1));
    assertThrows(IllegalArgumentException.class, () -> config(false, belt, 0, 0, 1));
    assertThrows(IllegalArgumentException.class, () -> config(false, belt, 1, 1.01, 1));
    assertThrows(IllegalArgumentException.class, () -> config(false, belt, 1, -0.1, 1));
    assertThrows(IllegalArgumentException.class, () -> config(false, belt, 1, 0, 0));
    assertThrows(IllegalArgumentException.class, () -> config(false, belt, 1, 0, -1));
  }

  private static ActionLog log(int count) {
    ActionLog log = new ActionLog();
    for (int i = 1; i <= count; i++) {
      log.add("line " + i);
    }
    return log;
  }

  @Test
  void aLogKeepsAll400LinesAndThenCountsWhatItDropped() {
    assertEquals("", log(0).text());
    assertEquals("line 1\nline 2", log(2).text());
    assertEquals(400, log(400).lines().size());
    assertEquals("line 1", log(400).lines().get(0));

    List<String> over = log(401).lines();
    assertEquals(400, over.size());
    assertEquals(List.of("2 lines skipped", "line 3"), over.subList(0, 2));
    assertEquals("line 401", over.get(399));

    List<String> far = log(5000).lines();
    assertEquals(400, far.size());
    assertEquals("4601 lines skipped", far.get(0));
    assertEquals("line 4602", far.get(1));
  }
}
