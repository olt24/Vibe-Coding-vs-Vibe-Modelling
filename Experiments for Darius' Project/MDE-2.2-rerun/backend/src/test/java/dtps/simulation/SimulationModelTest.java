/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.machines.LineMachine;
import org.junit.jupiter.api.Test;

import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class SimulationModelTest {

  private static String colours(List<Workpiece> batch) {
    StringBuilder text = new StringBuilder();
    for (Workpiece workpiece : batch) {
      text.append(workpiece.colour() == PackageColour.RED ? 'R' : 'B');
    }
    return text.toString();
  }

  @Test
  void numbersRedWorkpiecesBeforeBlueOnes() {
    List<Workpiece> batch = Batch.create(2, 3, PackageOrder.COLOR_SORTED, 99);
    assertEquals("RRBBB", colours(batch));
    for (int i = 0; i < batch.size(); i++) {
      assertEquals(i + 1, batch.get(i).number());
    }
  }

  @Test
  void shufflesOnlyARandomBatchAndByItsSeed() {
    List<Workpiece> first = Batch.create(10, 10, PackageOrder.RANDOM, 42);
    assertEquals(first, Batch.create(10, 10, PackageOrder.RANDOM, 42));
    assertNotEquals(first, Batch.create(10, 10, PackageOrder.RANDOM, 43));
    assertNotEquals(first, Batch.create(10, 10, PackageOrder.COLOR_SORTED, 42));
    // numbers keep their colour
    for (Workpiece workpiece : first) {
      assertEquals(workpiece.number() <= 10 ? PackageColour.RED : PackageColour.BLUE, workpiece.colour());
    }
  }

  @Test
  void theProcessesHaveTheCyclesOfTable41() {
    List<String> processes = new ArrayList<>();
    for (LineMachine slot : LineMachine.values()) {
      SlotProcess process = SlotProcess.of(slot);
      int cycle = process.transitions().stream().mapToInt(Transition::durationMs).sum();
      processes.add(process.machineName() + " " + process.processName() + " " + cycle + " "
          + process.transitions().size());
    }
    assertEquals(List.of(
        "sortingLine sortItem 4000 4",
        "vacuumGripper takeItemOffSortingLine 7000 6",
        "conveyorBelt transportItem 4000 3",
        "vacuumGripper takeItemOffConveyorBelt 7000 6",
        "multiProcessing handleItem 12000 9",
        "highBay insertItem 10000 8"), processes);
  }

  /** Plant time of one error-free workpiece of one colour in one slot, from a finished run. */
  private static long plantTime(LineMachine slot, PackageColour colour) throws InterruptedException {
    boolean red = colour == PackageColour.RED;
    SlotResult result = EngineTestSupport.finish(EngineTestSupport.config().speed(100_000)
            .workpieces(red ? 1 : 0, red ? 0 : 1, PackageOrder.COLOR_SORTED).partial(slot))
        .snapshot().slot(slot).result();
    assertEquals(1, result.processedPackagesCount());
    return result.simulatedDurationMs();
  }

  @Test
  void oneWorkpieceTakesTheCycleOfItsSlotWithTheExtraTimes() throws InterruptedException {
    List<String> times = new ArrayList<>();
    for (LineMachine slot : LineMachine.values()) {
      times.add(slot.slotKey() + " " + plantTime(slot, PackageColour.RED) + " "
          + plantTime(slot, PackageColour.BLUE));
    }
    // red, then blue: the sorting line adds its first tool swap, the station 500 ms to each transition
    // of a red workpiece and the high bay 400 ms to each transition of a blue one
    assertEquals(List.of(
        "sortingLine 4500 4500",
        "vacuumGripper-1 7000 7000",
        "conveyorBelt 4000 4000",
        "vacuumGripper-2 7000 7000",
        "multiProcessing 16500 12000",
        "highBay 10000 13200"), times);
  }

  @Test
  void theTransitionsChangeAndResetTheInternalAttributes() {
    SlotInternals station = SlotInternals.INITIAL;
    List<Transition> steps = SlotProcess.of(LineMachine.MULTI_PROCESSING).transitions();
    for (int i = 0; i <= 5; i++) {
      station = steps.get(i).effect().apply(station);
    }
    assertEquals(TurntablePosition.SAW, station.turntablePosition());
    assertEquals(true, station.sawRunning());
    for (int i = 6; i < steps.size(); i++) {
      station = steps.get(i).effect().apply(station);
    }
    assertEquals(SlotInternals.INITIAL, station);

    SlotInternals bay = SlotInternals.INITIAL;
    for (Transition step : SlotProcess.of(LineMachine.HIGH_BAY).transitions()) {
      bay = step.effect().apply(bay);
    }
    assertEquals(1, bay.storedItems());
    assertEquals(CranePosition.HOME, bay.cranePosition());
    assertEquals(false, bay.itemOnCantilever());
  }

  @Test
  void aLogKeepsAtMost400LinesAndSaysHowManyItSkipped() {
    ActionLog log = new ActionLog(() -> LocalTime.of(8, 5, 9, 7_000_000));
    for (int i = 1; i <= 400; i++) {
      log.add("line " + i);
    }
    assertEquals(400, log.lines().size());
    assertEquals("08:05:09.007 line 1", log.lines().get(0));
    log.add("line 401");
    assertEquals(400, log.lines().size());
    assertEquals("2 lines skipped", log.lines().get(0));
    assertEquals("08:05:09.007 line 3", log.lines().get(1));
    log.add("line 402");
    assertEquals("3 lines skipped", log.lines().get(0));
    assertEquals("08:05:09.007 line 402", log.lines().get(399));
    assertEquals(400, log.text().split("\n").length);
  }

  @Test
  void refusesConfigurationsThatCannotRun() {
    assertThrows(IllegalArgumentException.class, () -> EngineTestSupport.config().speed(0).full());
    assertThrows(IllegalArgumentException.class,
        () -> EngineTestSupport.config().workpieces(0, 0, PackageOrder.RANDOM).full());
    assertThrows(IllegalArgumentException.class, () -> EngineTestSupport.config().partial());
    assertEquals(List.of(LineMachine.SORTING_LINE, LineMachine.HIGH_BAY),
        EngineTestSupport.config().partial(LineMachine.HIGH_BAY, LineMachine.SORTING_LINE).slots());
  }
}
