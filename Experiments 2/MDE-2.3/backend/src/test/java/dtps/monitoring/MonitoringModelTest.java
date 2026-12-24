package dtps.monitoring;

import dtps.MachineState;
import dtps.ingest.SignalEvent;
import dtps.ingest.SignalValue;
import dtps.ingest.SignalValue.BooleanValue;
import dtps.ingest.SignalValue.FeedbackValue;
import dtps.ingest.SignalValue.IntegerValue;
import dtps.ingest.SignalValue.OtherValue;
import dtps.ingest.SignalValue.UnreadableExecution;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MonitoringModelTest {

  private final MonitoringModel model = new MonitoringModel(List.of(
      machine("sorting", "SortingLine"), machine("gripper", "VacuumGripper"), machine("belt", "ConveyorBelt"),
      machine("oven", "MultiProcessingwithOven"), machine("bay", "HighBay")));

  private static MonitoringModel.MachineDefinition machine(String topic, String type) {
    return new MonitoringModel.MachineDefinition(topic, type, type + " #1", 0.5, 0.25);
  }

  private java.util.Optional<MonitoringModel.StateChange> send(String topic, String signal, SignalValue value) {
    return model.apply(new SignalEvent(topic, signal, value, 0), 0);
  }

  private void flag(String topic, String signal, boolean value) {
    send(topic, signal, new BooleanValue(value));
  }

  private MonitoringModel.MachineView view(String topic) {
    return model.machines().stream().filter(m -> m.topic().equals(topic)).findFirst().orElseThrow();
  }

  private Object attribute(String topic, String name) {
    return view(topic).attributes().get(name);
  }

  @Test
  void executionSetsTheState() {
    assertEquals(MachineState.RUNNING, send("bay", "isExecuting", new BooleanValue(true)).orElseThrow().to());
    assertTrue(send("bay", "isExecuting", new BooleanValue(true)).isEmpty(), "no change, no report");
    flag("bay", "isExecuting", false);
    assertEquals(MachineState.STOPPED, view("bay").state());
    send("bay", "isExecuting", new UnreadableExecution());
    assertEquals(MachineState.ERROR, view("bay").state());
  }

  @Test
  void feedbackSetsOnlyNamedAndNotIgnoredStates() {
    send("bay", "machine_feedback", feedback("INITIALIZED_IDLE"));
    assertEquals(MachineState.INITIALIZED_IDLE, view("bay").state());
    for (String ignored : List.of("INITIALIZED_ACTIVE", "UNINITIALIZED_ACTIVE", "MUST_CONTINUE", "running", "")) {
      assertTrue(send("bay", "machine_feedback", feedback(ignored)).isEmpty(), ignored);
    }
    send("bay", "machine_feedback", feedback("ERROR"));
    assertEquals(MachineState.ERROR, view("bay").state());
  }

  @Test
  void gripperFollowsActuatorsAndEncoders() {
    Map<String, String> actuators = Map.of("vacuumActVerticalUp", "actVerticalUp",
        "vacuumActVerticalDown", "actVerticalDown", "vacuumActRotRight", "actRotRight",
        "vacuumActRotLeft", "actRotLeft", "vacuumActArmOut", "actArmOut", "vacuumActArmIn", "actArmIn",
        "vacuumActCompressorOn", "compressorOn", "vacuumActValve", "valve");
    actuators.forEach((signal, name) -> {
      flag("gripper", signal, true);
      assertEquals(true, attribute("gripper", name), name);
    });

    send("gripper", "vacuumSensRotEncoderCounter", new IntegerValue(2690));
    assertEquals((2690 / 61.2 * 360) % 360, (Double) attribute("gripper", "rotation"), 1e-9);
    send("gripper", "vacuumSensRotEncoderCounter", new IntegerValue(-1));
    assertEquals(360 - 360 / 61.2, (Double) attribute("gripper", "rotation"), 1e-9);
    send("gripper", "vacuumSensVerticalEncoderCounter", new IntegerValue(810));
    assertEquals(54, attribute("gripper", "height"));
    send("gripper", "vacuumSensArmEncoderCounter", new IntegerValue(1868));  // 124.53 mm
    assertEquals(125, attribute("gripper", "forward"));
  }

  @Test
  void beltRunsWhileOneDirectionWasLastActive() {
    flag("belt", "conveyorActForward", true);
    assertEquals(true, attribute("belt", "forward"));
    flag("belt", "conveyorActBackward", true);
    flag("belt", "conveyorActForward", false);
    assertEquals(false, attribute("belt", "forward"));
    assertEquals(true, attribute("belt", "conveyorRunning"));
    flag("belt", "conveyorActBackward", false);
    assertEquals(false, attribute("belt", "conveyorRunning"));
  }

  @Test
  void stoppingClearsTheConveyorsAndTheOvenConveyorFollowsExecution() {
    flag("sorting", "sortingLineActMotorConveyor", true);
    flag("sorting", "sortingLineActCompressorOn", true);
    flag("sorting", "sortingLineActRedEjector", true);
    flag("belt", "conveyorActForward", true);
    flag("sorting", "isExecuting", false);
    flag("belt", "isExecuting", false);
    assertEquals(false, attribute("sorting", "conveyorRunning"));
    assertEquals(true, attribute("sorting", "compressorRunning"));
    assertEquals(true, attribute("sorting", "actRedEjector"));
    assertEquals(false, attribute("belt", "conveyorRunning"));
    assertEquals(true, attribute("belt", "forward"));

    flag("oven", "isExecuting", true);
    assertEquals(true, attribute("oven", "conveyorRunning"));
    send("oven", "isExecuting", new UnreadableExecution());
    assertEquals(true, attribute("oven", "conveyorRunning"), "an unreadable value changes only the state");
    flag("oven", "isExecuting", false);
    assertEquals(false, attribute("oven", "conveyorRunning"));
  }

  @Test
  void ovenAndHighBayTakeOverTheirSignals() {
    for (String name : List.of("ActOvenInward", "SensOven", "OvenLight", "ActGripperToOven", "SensTurntablePosVacuum",
        "ActRotClockwise", "SensTurntablePosSaw", "ActSaw", "ActConveyorForward", "Compressor")) {
      flag("oven", "multiProcessing" + name, true);
    }
    for (String name : List.of("ActDown", "ActUp", "ActCantileverForward", "ActCantileverBackward")) {
      flag("bay", "highbay" + name, true);
    }

    assertEquals(10, view("oven").attributes().values().stream().filter(Boolean.TRUE::equals).count());
    assertEquals(true, attribute("oven", "conveyorForward"));
    assertEquals(4, view("bay").attributes().values().stream().filter(Boolean.TRUE::equals).count());
  }

  @Test
  void unlistedSignalsChangeNothingButCount() {
    Map<String, Object> before = view("belt").attributes();

    send("belt", "conveyorSensFeed", new OtherValue());
    flag("belt", "vacuumActValve", true);
    send("bay", "vacuumSensRotEncoderCounter", new IntegerValue(7));

    assertEquals(before, view("belt").attributes());
    assertEquals(2, view("belt").accepted());
    assertEquals(MachineState.STOPPED, view("belt").state());
  }

  @Test
  void totalsGrowAtEveryHundredthMessageOfAMachine() {
    for (int i = 0; i < 99; i++) {
      send("belt", "x", new OtherValue());
      send("bay", "x", new OtherValue());
    }
    assertEquals(new MonitoringModel.Totals(0, 0), model.totals());
    send("belt", "x", new OtherValue());
    assertEquals(new MonitoringModel.Totals(50, 25), model.totals());
    send("bay", "x", new OtherValue());
    assertEquals(new MonitoringModel.Totals(100, 50), model.totals());
  }

  @Test
  void statusIsReportedOnlyAfterAcceptedMessagesWithTheLongestDelay() {
    assertTrue(model.takeStatus().isEmpty());
    model.apply(new SignalEvent("belt", "x", new OtherValue(), 1_000_000), 8_000_000);
    model.apply(new SignalEvent("belt", "x", new OtherValue(), 9_000_000), 10_000_000);

    MonitoringModel.Status status = model.takeStatus().orElseThrow();

    assertEquals(7_000_000, status.longestDelayNanos());
    assertEquals("SortingLine #1=0, VacuumGripper #1=0, ConveyorBelt #1=2, MultiProcessingwithOven #1=0, HighBay #1=0",
        status.accepted().entrySet().stream().map(e -> e.getKey() + "=" + e.getValue()).collect(Collectors.joining(", ")));
    assertEquals("Status: accepted " + "SortingLine #1=0, VacuumGripper #1=0, ConveyorBelt #1=2, "
            + "MultiProcessingwithOven #1=0, HighBay #1=0; CO2 0.00 g; energy 0.00 kWh; queue 3; longest delay 7 ms",
        MonitoringService.statusLine(status, 3));
    assertTrue(model.takeStatus().isEmpty());
  }

  private static FeedbackValue feedback(String status) {
    return new FeedbackValue("MACHINE_FEEDBACK", status, "");
  }
}
