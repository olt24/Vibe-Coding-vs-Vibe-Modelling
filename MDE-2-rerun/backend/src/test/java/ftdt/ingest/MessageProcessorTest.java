package ftdt.ingest;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.logging.Handler;
import java.util.logging.Level;
import java.util.logging.LogRecord;
import java.util.logging.Logger;

import static ftdt.ingest.MessageProcessor.Result.ACCEPTED;
import static ftdt.ingest.MessageProcessor.Result.IGNORED;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MessageProcessorTest {

  private static final LocalDateTime TIME = LocalDateTime.of(2025, 5, 12, 11, 59, 13);

  private final TwinState state = new TwinState();
  private final MessageProcessor processor = new MessageProcessor(state);

  private final Logger logger = Logger.getLogger(MessageProcessor.class.getName());
  private final List<LogRecord> records = new ArrayList<>();
  private final Handler handler = new Handler() {
    @Override
    public void publish(LogRecord record) {
      records.add(record);
    }

    @Override
    public void flush() {
    }

    @Override
    public void close() {
    }
  };

  @BeforeEach
  void captureLog() {
    logger.addHandler(handler);
  }

  @AfterEach
  void releaseLog() {
    logger.removeHandler(handler);
  }

  private static String topic(String machine, String signal) {
    return "PLC/Island 1/Type/" + machine + "/measurements/output/" + signal;
  }

  private MessageProcessor.Result send(String machine, String signal, Object value) {
    String json = value instanceof String text ? "\"" + text + "\"" : String.valueOf(value);
    return processor.process(topic(machine, signal), "{\"value\": " + json + ", \"timestamp\": \"x\"}", TIME);
  }

  private long visibleRecords(Level level) {
    return records.stream().filter(record -> record.getLevel() == level).count();
  }

  private MachineValues.SortingLine sorting() {
    return (MachineValues.SortingLine) state.values("SortingLine01");
  }

  private MachineValues.VacuumGripper gripper() {
    return (MachineValues.VacuumGripper) state.values("VacuumGripper01");
  }

  private MachineValues.ConveyorBelt belt() {
    return (MachineValues.ConveyorBelt) state.values("ConveyorBelt01");
  }

  private MachineValues.MultiProcessing processing() {
    return (MachineValues.MultiProcessing) state.values("MultiProcessing01");
  }

  private MachineValues.HighBay highBay() {
    return (MachineValues.HighBay) state.values("HighBay01");
  }

  private void assertUntouched() {
    for (String machine : MachineCatalog.machineNames()) {
      assertNull(state.values(machine).getTimestamp(), machine);
      assertTrue(state.takeChanged(machine).isEmpty(), machine);
    }
  }

  @Test
  void takesMachineAndSignalFromTheTopic() {
    assertEquals(ACCEPTED, processor.process(
        "PLC/Island 1/SortingLine/SortingLine01/measurements/output/sortingLineActMotorConveyor",
        "{\"value\": true}", TIME));

    assertTrue(sorting().isConveyorRunning());
    assertEquals(TIME, sorting().getTimestamp());
  }

  @Test
  void ignoresATopicWithSixSegments() {
    assertEquals(IGNORED, processor.process(
        "PLC/Island 1/SortingLine/SortingLine01/measurements/isExecuting", "{\"value\": true}", TIME));

    assertUntouched();
  }

  @Test
  void ignoresUnusablePayloads() {
    String[] payloads = {
        "not json", "", "[true]", "true", "{\"value\": true} x", "{\"value\": true}{}",
        "{\"other\": true}", "{\"value\": null}", "{\"value\": [true]}", "{\"value\": {}}"
    };
    for (String payload : payloads) {
      assertEquals(IGNORED, processor.process(topic("HighBay01", "isExecuting"), payload, TIME), payload);
    }

    assertUntouched();
  }

  @Test
  void ignoresNullInputWithoutThrowing() {
    assertEquals(IGNORED, processor.process(null, "{\"value\": true}", TIME));
    assertEquals(IGNORED, processor.process(topic("HighBay01", "isExecuting"), null, TIME));
    assertEquals(IGNORED, processor.process(topic("HighBay01", "isExecuting"), "{\"value\": true}", null));

    assertUntouched();
  }

  @Test
  void ignoresUnknownMachinesAndSignalsAndLogsEachNameOnce() {
    for (int i = 0; i < 50; i++) {
      assertEquals(IGNORED, send("PunchingMachine01", "isExecuting", true));
      assertEquals(IGNORED, send("HighBay01", "highbaySensInside", true));
    }
    assertEquals(IGNORED, send("ConveyorBelt01", "sortingLineActRedEjector", true));

    assertEquals(3, visibleRecords(Level.INFO));
    assertUntouched();
  }

  @Test
  void ignoresAndLogsValuesOfTheWrongType() {
    assertEquals(IGNORED, send("HighBay01", "isExecuting", "true"));
    assertEquals(IGNORED, send("HighBay01", "isExecuting", 1));
    assertEquals(IGNORED, send("SortingLine01", "command", true));
    assertEquals(IGNORED, send("VacuumGripper01", "vacuumSensRotEncoderCounter", "12"));
    assertEquals(IGNORED, send("HighBay01", "highbaySensHorizontalEncoderCounter", false));

    assertEquals(5, visibleRecords(Level.WARNING));
    assertUntouched();
  }

  @Test
  void aMalformedMessageDoesNotAffectTheNextOne() {
    processor.process(topic("HighBay01", "isExecuting"), "{\"value\": tru", TIME);

    assertEquals(ACCEPTED, send("HighBay01", "isExecuting", true));
    assertEquals(MachineState.RUNNING, highBay().getState());
  }

  @Test
  void isExecutingSetsTheStateOfEveryMachine() {
    for (String machine : MachineCatalog.machineNames()) {
      send(machine, "isExecuting", true);
      assertEquals(MachineState.RUNNING, state.values(machine).getState());
      send(machine, "isExecuting", false);
      assertEquals(MachineState.IDLE, state.values(machine).getState());
      assertEquals(2, state.stateTransitions(machine));
    }
  }

  @Test
  void conveyorBeltFollowsItsSignals() {
    send("ConveyorBelt01", "isExecuting", true);
    send("ConveyorBelt01", "conveyorActForward", true);

    assertTrue(belt().isConveyorRunning());
    assertTrue(belt().isForward());

    send("ConveyorBelt01", "isExecuting", false);

    assertFalse(belt().isConveyorRunning());
    assertTrue(belt().isForward());
  }

  @Test
  void sortingLineEjectsToTheBranchOfTheColour() {
    send("SortingLine01", "command", "COMMAND SORTING 4 EJECT [<Color.RED: 1>]");
    assertEquals(Colour.RED, sorting().getColorPresent());
    send("SortingLine01", "sortingLineActRedEjector", true);
    assertEquals(Branch.MIDDLE, sorting().getEjectedToBranch());

    send("SortingLine01", "command", "x <Color.BLUE: 2>");
    send("SortingLine01", "sortingLineActBlueEjector", true);
    assertEquals(Branch.LEFT, sorting().getEjectedToBranch());

    send("SortingLine01", "command", "x <Color.WHITE: 3>");
    send("SortingLine01", "sortingLineActWhiteEjector", true);
    assertEquals(Branch.RIGHT, sorting().getEjectedToBranch());
  }

  @Test
  void ejectorWithoutAColourIsIgnored() {
    for (String ejector : new String[] {
        "sortingLineActRedEjector", "sortingLineActBlueEjector", "sortingLineActWhiteEjector"}) {
      assertEquals(IGNORED, send("SortingLine01", ejector, true));
    }

    assertEquals(Branch.NONE, sorting().getEjectedToBranch());
    assertUntouched();
  }

  @Test
  void commandWithoutAColourAndFalseEjectorOnlyUpdateTheTimestamp() {
    send("SortingLine01", "command", "<Color.RED: 1>");
    send("SortingLine01", "sortingLineActRedEjector", true);

    assertEquals(ACCEPTED, send("SortingLine01", "command", "COMMAND SORTING 4 STOP"));
    assertEquals(ACCEPTED, send("SortingLine01", "sortingLineActRedEjector", false));

    assertEquals(Colour.RED, sorting().getColorPresent());
    assertEquals(Branch.MIDDLE, sorting().getEjectedToBranch());
    assertEquals(TIME, sorting().getTimestamp());
  }

  @Test
  void convertsTheGripperEncoders() {
    send("VacuumGripper01", "vacuumSensRotEncoderCounter", 2690);
    send("VacuumGripper01", "vacuumSensVerticalEncoderCounter", 1770);
    send("VacuumGripper01", "vacuumSensArmEncoderCounter", 1859);

    assertEquals((2690 / 61.2 * 360) % 360, gripper().getRotation(), 1e-9);
    assertEquals(118, gripper().getHeight());
    assertEquals(124, gripper().getForward());
  }

  @Test
  void rotationStaysInItsRange() {
    send("VacuumGripper01", "vacuumSensRotEncoderCounter", -10);

    assertEquals(360 - (10 / 61.2 * 360), gripper().getRotation(), 1e-9);

    send("VacuumGripper01", "vacuumSensRotEncoderCounter", 12.5);

    assertEquals(12.5 / 61.2 * 360, gripper().getRotation(), 1e-9);
  }

  @Test
  void countsOutOfRangeAreIgnored() {
    assertEquals(IGNORED, send("VacuumGripper01", "vacuumSensVerticalEncoderCounter", 1e300));
    assertEquals(IGNORED, send("VacuumGripper01", "vacuumSensRotEncoderCounter", 1e308));
    assertEquals(IGNORED, send("HighBay01", "highbaySensHorizontalEncoderCounter", 1e300));
    assertEquals(IGNORED, processor.process(topic("HighBay01", "highbaySensVerticalEncoderCounter"),
        "{\"value\": 99999999999999999999}", TIME));
    assertEquals(IGNORED, processor.process(topic("HighBay01", "highbaySensVerticalEncoderCounter"),
        "{\"value\": 1e999}", TIME));

    assertUntouched();
  }

  @Test
  void movesTheProcessingGripper() {
    send("MultiProcessing01", "multiProcessingSensVacuumGripperAtOven", true);
    assertEquals(GripperPosition.OVEN, processing().getGripperPosition());
    send("MultiProcessing01", "multiProcessingActGripperToTurntable", true);
    assertEquals(GripperPosition.MOVING, processing().getGripperPosition());
    send("MultiProcessing01", "multiProcessingSensVacuumGripperAtTurntable", true);
    assertEquals(GripperPosition.TURNTABLE, processing().getGripperPosition());
    send("MultiProcessing01", "multiProcessingActGripperToOven", true);
    assertEquals(GripperPosition.MOVING, processing().getGripperPosition());

    assertEquals(ACCEPTED, send("MultiProcessing01", "multiProcessingSensVacuumGripperAtOven", false));
    assertEquals(GripperPosition.MOVING, processing().getGripperPosition());
  }

  @Test
  void setsTheProcessingBooleans() {
    for (String signal : new String[] {
        "multiProcessingSensTurntablePosVacuum", "multiProcessingSensTurntablePosBelt",
        "multiProcessingSensTurntablePosSaw", "multiProcessingSensOven", "multiProcessingOvenLight",
        "multiProcessingCompressor"}) {
      assertEquals(ACCEPTED, send("MultiProcessing01", signal, true));
    }

    assertTrue(processing().isTurntablePosVacuum());
    assertTrue(processing().isTurntablePosBelt());
    assertTrue(processing().isTurntablePosSaw());
    assertTrue(processing().isSensOven());
    assertTrue(processing().isOvenLight());
    assertTrue(processing().isCompressorOn());
  }

  @Test
  void setsTheHighBayValues() {
    for (String signal : new String[] {
        "highbayActCantileverForward", "highbayActCantileverBackward", "highbayActUp", "highbayActDown",
        "highbayActConveyorForward", "highbayActConveyorBackward"}) {
      assertEquals(ACCEPTED, send("HighBay01", signal, true));
    }
    send("HighBay01", "highbaySensHorizontalEncoderCounter", 1200);
    send("HighBay01", "highbaySensVerticalEncoderCounter", -3);

    assertTrue(highBay().isCantileverForward());
    assertTrue(highBay().isCantileverBackward());
    assertTrue(highBay().isCantileverUp());
    assertTrue(highBay().isCantileverDown());
    assertTrue(highBay().isConveyorForward());
    assertTrue(highBay().isConveyorBackward());
    assertEquals(1200L, highBay().getHorizontal());
    assertEquals(-3L, highBay().getHeight());
  }

  @Test
  void hasARuleForEverySignalOfTheCatalog() {
    for (String machine : MachineCatalog.machineNames()) {
      for (String signal : MachineCatalog.signalsOf(MachineCatalog.typeOf(machine).orElseThrow())) {
        Object value = signal.equals("command") ? "<Color.RED: 1>" : signal.endsWith("EncoderCounter") ? 5 : false;
        assertEquals(ACCEPTED, send(machine, signal, value), machine + "/" + signal);
      }
    }
    assertEquals(0, visibleRecords(Level.WARNING));
  }
}
