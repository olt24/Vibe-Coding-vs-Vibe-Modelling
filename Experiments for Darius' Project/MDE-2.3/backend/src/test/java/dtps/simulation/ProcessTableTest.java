package dtps.simulation;

import org.junit.jupiter.api.Test;

import java.util.Arrays;
import java.util.stream.Collectors;

import static dtps.simulation.SlotType.*;
import static org.junit.jupiter.api.Assertions.assertEquals;

/** The processes of the six slots, transition by transition, as SRS Table 4.1 writes them. */
class ProcessTableTest {

  private static final String GRIPPER = "INIT 500, ROTATE_ARM_LEFT 2000, GRAB_ITEM 1000, ROTATE_ARM_RIGHT 2000, "
      + "RELEASE_ITEM 1000, FINALIZING 500";

  private static void assertProcess(SlotType slot, long cycleMs, String transitions) {
    assertEquals(transitions, slot.transitions().stream().map(t -> t.state() + " " + t.durationMs())
        .collect(Collectors.joining(", ")), slot.slotKey());
    assertEquals(cycleMs, slot.cycleMs(), slot.slotKey());
  }

  @Test
  void everySlotRunsItsTransitionsInOrder() {
    assertEquals(6, SlotType.values().length);
    assertProcess(SORTING_LINE, 4_000, "INIT 500, DETECT_COLOR 1000, SORT_ITEM 2000, FINALIZING 500");
    assertProcess(VACUUM_GRIPPER_1, 7_000, GRIPPER);
    assertProcess(CONVEYOR_BELT, 4_000, "INIT 500, TRANSPORT_ITEM 3000, FINALIZING 500");
    assertProcess(VACUUM_GRIPPER_2, 7_000, GRIPPER);
    assertProcess(MULTI_PROCESSING, 12_000, "INIT 500, LOAD_OVEN 1000, BAKE 3000, UNLOAD_OVEN 1000, "
        + "TRANSFER_TO_TURNTABLE 1500, SAW 2000, TRANSFER_TO_CONVEYOR 1000, TRANSPORT_OUT 1500, FINALIZING 500");
    assertProcess(HIGH_BAY, 10_000, "INIT 500, RECEIVE_ITEM 1500, MOVE_TO_CONVEYOR 1500, PICK_ITEM 1000, "
        + "MOVE_TO_SLOT 2500, STORE_ITEM 1000, RETURN_HOME 1500, FINALIZING 500");
    assertEquals(44_000, Arrays.stream(SlotType.values()).mapToLong(SlotType::cycleMs).sum());
  }

  @Test
  void theExtraTimesComeOnTopOfTheCycles() {
    // one red and one blue workpiece: two tool swaps, nine red and eight blue surcharged transitions
    Runs.Record run = Runs.execute(new Runs.Setup());

    assertEquals(2 * 4_000 + 2 * 500, run.results.get(SORTING_LINE).simulatedDurationMs());
    assertEquals(2 * 7_000, run.results.get(VACUUM_GRIPPER_1).simulatedDurationMs());
    assertEquals(2 * 4_000, run.results.get(CONVEYOR_BELT).simulatedDurationMs());
    assertEquals(2 * 12_000 + 9 * 500, run.results.get(MULTI_PROCESSING).simulatedDurationMs());
    assertEquals(2 * 10_000 + 8 * 400, run.results.get(HIGH_BAY).simulatedDurationMs());
  }
}
