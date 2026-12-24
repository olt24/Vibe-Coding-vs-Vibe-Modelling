/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.MachineState;
import dtps.ingestion.SignalEvent;
import dtps.ingestion.SignalValue;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MonitoringProcessorTest {

  private static final long MS = 1_000_000;

  private final AtomicLong now = new AtomicLong(1_000 * MS);
  private final MonitoringProcessor processor = new MonitoringProcessor(List.of(
      new MachineSnapshot(MachineKind.SORTING_LINE, "s", "SortingLine #1", 1.0, 0.0015),
      new MachineSnapshot(MachineKind.CONVEYOR_BELT, "c", "ConveyorBelt #1", 0.8, 0.001)), now::get);

  /** An event that arrived the given time ago. */
  private SignalEvent event(String topic, boolean isExecuting, long ageMs) {
    return new SignalEvent(topic, "isExecuting", new SignalValue.Flag(isExecuting), now.get() - ageMs * MS);
  }

  @Test
  void reportsAStateChangeOnlyWhenTheStateChanges() {
    SignalEvent first = event("c", true, 5);

    assertEquals(Optional.of(new MonitoringProcessor.StateChange(
            "c", "ConveyorBelt #1", MachineState.STOPPED, MachineState.RUNNING, first.arrivalNanos())),
        processor.process(first));
    assertEquals(Optional.empty(), processor.process(event("c", true, 0)));
    assertEquals(MachineState.STOPPED, processor.machine("s").state());
  }

  @Test
  void theStatusLineListsCountsTotalsQueueAndTheLongestDelaySinceThePreviousLine() {
    processor.process(event("c", true, 7));
    processor.process(event("c", false, 30));
    processor.process(event("s", false, 2));

    assertEquals(Optional.of("Ingestion status: accepted SortingLine #1=1, ConveyorBelt #1=2; CO2 0.00 g; "
        + "energy 0.00 kWh; queue 4; longest delay 30 ms"), processor.statusLine(4));

    processor.process(event("s", true, 3));
    assertTrue(processor.statusLine(0).orElseThrow().endsWith("queue 0; longest delay 3 ms"));
  }

  @Test
  void aDelayRecordedLaterCountsForTheLine() {
    SignalEvent event = event("c", true, 1);
    processor.process(event);

    now.addAndGet(250 * MS); // the state is written only now
    processor.recordDelay(event.arrivalNanos());

    assertTrue(processor.statusLine(0).orElseThrow().endsWith("longest delay 251 ms"));
  }

  @Test
  void thereIsNoStatusLineWithoutNewMessages() {
    assertEquals(Optional.empty(), processor.statusLine(0));
    processor.process(event("c", true, 0));
    assertTrue(processor.statusLine(0).isPresent());
    assertEquals(Optional.empty(), processor.statusLine(0));
  }
}
