/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.MachineState;
import dtps.machines.MachineType;
import dtps.mqtt.SignalEvent;
import dtps.mqtt.SignalValue;
import org.junit.jupiter.api.Test;

import java.time.Duration;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MonitoringProcessorTest {

  private static MonitoringProcessor.Profile profile(MachineType type, double co2, double electricity) {
    return new MonitoringProcessor.Profile(type.name(), type.name() + " #1", type, co2, electricity);
  }

  private final MonitoringProcessor processor = new MonitoringProcessor(List.of(
      profile(MachineType.SORTING_LINE, 1.0, 0.0015),
      profile(MachineType.VACUUM_GRIPPER, 1.2, 0.0012),
      profile(MachineType.CONVEYOR_BELT, 0.8, 0.001),
      profile(MachineType.MULTI_PROCESSING, 2.2, 0.015),
      profile(MachineType.HIGH_BAY, 1.4, 0.006)));

  private Optional<MonitoringProcessor.StateChange> send(MachineType machine, String signal, SignalValue value) {
    return processor.process(new SignalEvent(machine.name(), signal, value, 0), 0);
  }

  private void send(MachineType machine, String signal, boolean value) {
    send(machine, signal, new SignalValue.Flag(value));
  }

  private void send(MachineType machine, String signal, long count) {
    send(machine, signal, new SignalValue.Count(count));
  }

  private Object attribute(MachineType machine, String name) {
    return processor.view(machine.name()).attributes().get(name);
  }

  private MachineState state(MachineType machine) {
    return processor.view(machine.name()).state();
  }

  private Optional<MonitoringProcessor.StateChange> feedback(String status) {
    return send(MachineType.HIGH_BAY, "machine_feedback", new SignalValue.Feedback("a", status, "b"));
  }

  @Test
  void startsWithTheInitialAttributesOfTable31() {
    assertEquals(3, processor.view("SORTING_LINE").attributes().size());
    assertEquals(11, processor.view("VACUUM_GRIPPER").attributes().size());
    assertEquals(Map.of("forward", false, "conveyorRunning", false), processor.view("CONVEYOR_BELT").attributes());
    assertEquals(11, processor.view("MULTI_PROCESSING").attributes().size());
    assertEquals(4, processor.view("HIGH_BAY").attributes().size());
    for (MachineType type : MachineType.values()) {
      assertEquals(MachineState.STOPPED, state(type));
    }
    assertTrue(processor.takeChanges().attributes().isEmpty());
  }

  @Test
  void executionSetsTheStateAndReportsOnlyChanges() {
    assertTrue(send(MachineType.HIGH_BAY, "isExecuting", new SignalValue.Flag(false)).isEmpty());
    assertEquals(new MonitoringProcessor.StateChange("HIGH_BAY", "HIGH_BAY #1", MachineState.STOPPED,
        MachineState.RUNNING), send(MachineType.HIGH_BAY, "isExecuting", new SignalValue.Flag(true)).orElseThrow());
    assertTrue(send(MachineType.HIGH_BAY, "isExecuting", new SignalValue.Flag(true)).isEmpty());
    send(MachineType.HIGH_BAY, "isExecuting", new SignalValue.Unreadable());
    assertEquals(MachineState.ERROR, state(MachineType.HIGH_BAY));
    send(MachineType.HIGH_BAY, "isExecuting", false);
    assertEquals(MachineState.STOPPED, state(MachineType.HIGH_BAY));
  }

  @Test
  void feedbackSetsOnlyNamedStatesOtherThanTheActiveOnes() {
    for (String status : List.of("RUNNING", "UNINITIALIZED_IDLE", "INITIALIZED_IDLE", "ERROR", "STOPPED")) {
      assertTrue(feedback(status).isPresent(), status);
      assertEquals(MachineState.valueOf(status), state(MachineType.HIGH_BAY));
    }
    for (String status : List.of("UNINITIALIZED_ACTIVE", "INITIALIZED_ACTIVE", "running", "READY", "")) {
      assertTrue(feedback(status).isEmpty(), status);
      assertEquals(MachineState.STOPPED, state(MachineType.HIGH_BAY));
    }
  }

  @Test
  void sortingLineTakesItsSignalsAndStopsItsConveyorWithExecution() {
    send(MachineType.SORTING_LINE, "sortingLineActMotorConveyor", true);
    send(MachineType.SORTING_LINE, "sortingLineActCompressorOn", true);
    send(MachineType.SORTING_LINE, "sortingLineActRedEjector", true);
    assertEquals(Map.of("conveyorRunning", true, "compressorRunning", true, "actRedEjector", true),
        processor.view("SORTING_LINE").attributes());

    send(MachineType.SORTING_LINE, "isExecuting", true);
    assertEquals(true, attribute(MachineType.SORTING_LINE, "conveyorRunning"));
    send(MachineType.SORTING_LINE, "isExecuting", new SignalValue.Unreadable());
    assertEquals(true, attribute(MachineType.SORTING_LINE, "conveyorRunning"));
    send(MachineType.SORTING_LINE, "isExecuting", false);
    assertEquals(false, attribute(MachineType.SORTING_LINE, "conveyorRunning"));
    assertEquals(true, attribute(MachineType.SORTING_LINE, "compressorRunning"));
  }

  @Test
  void gripperTakesActuatorsAndConvertsEncoderCounts() {
    List<String> signals = List.of("vacuumActVerticalUp", "vacuumActVerticalDown", "vacuumActRotRight",
        "vacuumActRotLeft", "vacuumActArmOut", "vacuumActArmIn", "vacuumActCompressorOn", "vacuumActValve");
    List<String> attributes = List.of("actVerticalUp", "actVerticalDown", "actRotRight", "actRotLeft",
        "actArmOut", "actArmIn", "compressorOn", "valve");
    for (int i = 0; i < signals.size(); i++) {
      send(MachineType.VACUUM_GRIPPER, signals.get(i), true);
      assertEquals(true, attribute(MachineType.VACUUM_GRIPPER, attributes.get(i)), signals.get(i));
    }
    send(MachineType.VACUUM_GRIPPER, "vacuumSensRotEncoderCounter", 2690);
    assertEquals(343.53, (double) attribute(MachineType.VACUUM_GRIPPER, "rotation"), 0.005);
    send(MachineType.VACUUM_GRIPPER, "vacuumSensRotEncoderCounter", -10);
    assertEquals(301.18, (double) attribute(MachineType.VACUUM_GRIPPER, "rotation"), 0.005);
    send(MachineType.VACUUM_GRIPPER, "vacuumSensVerticalEncoderCounter", 810);
    send(MachineType.VACUUM_GRIPPER, "vacuumSensArmEncoderCounter", 1853);
    assertEquals(54, attribute(MachineType.VACUUM_GRIPPER, "height"));
    assertEquals(124, attribute(MachineType.VACUUM_GRIPPER, "forward"));
  }

  @Test
  void beltRunsWhileEitherDirectionIsActive() {
    send(MachineType.CONVEYOR_BELT, "conveyorActBackward", true);
    assertEquals(Map.of("forward", false, "conveyorRunning", true), processor.view("CONVEYOR_BELT").attributes());
    send(MachineType.CONVEYOR_BELT, "conveyorActForward", true);
    send(MachineType.CONVEYOR_BELT, "conveyorActBackward", false);
    assertEquals(Map.of("forward", true, "conveyorRunning", true), processor.view("CONVEYOR_BELT").attributes());
    send(MachineType.CONVEYOR_BELT, "isExecuting", false);
    assertEquals(Map.of("forward", true, "conveyorRunning", false), processor.view("CONVEYOR_BELT").attributes());
    // computed from the latest value of both again
    send(MachineType.CONVEYOR_BELT, "conveyorActBackward", false);
    assertEquals(true, attribute(MachineType.CONVEYOR_BELT, "conveyorRunning"));
    send(MachineType.CONVEYOR_BELT, "conveyorActForward", false);
    assertEquals(false, attribute(MachineType.CONVEYOR_BELT, "conveyorRunning"));
  }

  @Test
  void multiProcessingTakesItsSignalsAndFollowsExecutionWithItsConveyor() {
    Map<String, String> signals = Map.of(
        "multiProcessingActOvenInward", "actOvenInward", "multiProcessingSensOven", "sensOven",
        "multiProcessingOvenLight", "ovenLight", "multiProcessingActGripperToOven", "actGripperToOven",
        "multiProcessingSensTurntablePosVacuum", "sensTurntablePosVacuum",
        "multiProcessingActRotClockwise", "actRotClockwise",
        "multiProcessingSensTurntablePosSaw", "sensTurntablePosSaw", "multiProcessingActSaw", "actSaw",
        "multiProcessingActConveyorForward", "conveyorForward", "multiProcessingCompressor", "compressor");
    signals.forEach((signal, name) -> {
      send(MachineType.MULTI_PROCESSING, signal, true);
      assertEquals(true, attribute(MachineType.MULTI_PROCESSING, name), signal);
    });
    send(MachineType.MULTI_PROCESSING, "isExecuting", true);
    assertEquals(true, attribute(MachineType.MULTI_PROCESSING, "conveyorRunning"));
    send(MachineType.MULTI_PROCESSING, "isExecuting", false);
    assertEquals(false, attribute(MachineType.MULTI_PROCESSING, "conveyorRunning"));
  }

  @Test
  void highBayTakesItsFourSignals() {
    for (String signal : List.of("highbayActDown", "highbayActUp", "highbayActCantileverForward",
        "highbayActCantileverBackward")) {
      send(MachineType.HIGH_BAY, signal, true);
    }
    assertEquals(Map.of("actDown", true, "actUp", true, "actCantileverForward", true,
        "actCantileverBackward", true), processor.view("HIGH_BAY").attributes());
  }

  @Test
  void signalsWithoutARuleForTheMachineOnlyCount() {
    send(MachineType.CONVEYOR_BELT, "vacuumActValve", true);
    send(MachineType.CONVEYOR_BELT, "vacuumSensRotEncoderCounter", 100);
    send(MachineType.CONVEYOR_BELT, "conveyorSensFeed", true);
    send(MachineType.CONVEYOR_BELT, "command", new SignalValue.Text("go"));
    assertTrue(processor.takeChanges().attributes().isEmpty());
    assertEquals(4, processor.view("CONVEYOR_BELT").accepted());
  }

  @Test
  void addsToTheTotalsAtEveryHundredthMessageOfAMachine() {
    for (int i = 0; i < 99; i++) {
      send(MachineType.HIGH_BAY, "x", true);
      send(MachineType.SORTING_LINE, "x", true);
    }
    assertEquals(new MonitoringProcessor.Totals(0, 0), processor.totals());
    assertTrue(processor.takeChanges().totals().isEmpty());

    send(MachineType.HIGH_BAY, "isExecuting", new SignalValue.Unreadable()); // counts too
    assertEquals(new MonitoringProcessor.Totals(140, 0.6), processor.totals());
    assertEquals(processor.totals(), processor.takeChanges().totals().orElseThrow());
    assertTrue(processor.takeChanges().totals().isEmpty());

    for (int i = 0; i < 100; i++) {
      send(MachineType.HIGH_BAY, "x", true);
    }
    assertEquals(new MonitoringProcessor.Totals(280, 1.2), processor.totals());
  }

  @Test
  void handsOutChangedMachinesOnce() {
    send(MachineType.HIGH_BAY, "highbayActUp", true);
    send(MachineType.HIGH_BAY, "highbayActUp", true);

    Map<String, Map<String, Object>> changed = processor.takeChanges().attributes();

    assertEquals(List.of("HIGH_BAY"), List.copyOf(changed.keySet()));
    assertEquals(true, changed.get("HIGH_BAY").get("actUp"));
    send(MachineType.HIGH_BAY, "highbayActUp", true); // same value again
    assertTrue(processor.takeChanges().attributes().isEmpty());
  }

  @Test
  void reportsStatusOnlyAfterNewMessagesWithTheLongestDelaySinceThePreviousReport() {
    assertTrue(processor.takeStatus(0).isEmpty());
    processor.process(new SignalEvent("HIGH_BAY", "x", new SignalValue.Flag(true), 1_000_000), 8_000_000);
    processor.process(new SignalEvent("HIGH_BAY", "x", new SignalValue.Flag(true), 9_000_000), 10_000_000);

    MonitoringProcessor.Status first = processor.takeStatus(3).orElseThrow();

    assertEquals(Duration.ofMillis(7), first.longestDelay());
    assertEquals("Monitoring status: accepted SORTING_LINE #1=0, VACUUM_GRIPPER #1=0, CONVEYOR_BELT #1=0, "
        + "MULTI_PROCESSING #1=0, HIGH_BAY #1=2; CO2 0.00 g; energy 0.00 kWh; queue 3; longest delay 7 ms",
        first.line());
    assertTrue(processor.takeStatus(0).isEmpty());
    send(MachineType.HIGH_BAY, "x", true);
    assertEquals(Duration.ZERO, processor.takeStatus(0).orElseThrow().longestDelay());
  }
}
