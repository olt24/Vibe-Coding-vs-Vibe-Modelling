package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;

class MessageProcessorTest {

  private static final LocalDateTime T1 = LocalDateTime.of(2026, 1, 1, 10, 0, 0);
  private static final LocalDateTime T2 = LocalDateTime.of(2026, 1, 1, 10, 0, 5);

  private final MessageProcessor p = new MessageProcessor();

  private static String topic(String type, String machine, String signal) {
    return "PLC/Island 1/" + type + "/" + machine + "/measurements/output/" + signal;
  }

  private static String val(String json) {
    return "{\"value\": " + json + ", \"timestamp\": \"2025-05-12T11:59:13.9+00:00Z\"}";
  }

  private Outcome send(String type, String machine, String signal, String jsonValue) {
    return p.process(topic(type, machine, signal), val(jsonValue), T1);
  }

  private TwinValues v(String machine) {
    return p.state().get(machine);
  }

  // ---- topic, payload, ignore rules (ING-2, ING-3, ING-4) ----

  @Test
  void topicWithSpaceInSegment2() {
    assertEquals(Outcome.APPLIED,
        send("SortingLine", "SortingLine01", "sortingLineActMotorConveyor", "true"));
    assertTrue(v("SortingLine01").conveyorRunning());
  }

  @Test
  void shortTopicIsIgnored() {
    Outcome o = p.process("PLC/Island 1/SortingLine/SortingLine01/measurements/output",
        val("true"), T1);
    assertEquals(Outcome.IGNORED, o);
    assertFalse(p.state().isChanged("SortingLine01"));
  }

  @Test
  void nonJsonPayloadIsIgnored() {
    assertEquals(Outcome.IGNORED,
        p.process(topic("HighBay", "HighBay01", "highbayActUp"), "not json", T1));
    assertEquals(Outcome.IGNORED,
        p.process(topic("HighBay", "HighBay01", "highbayActUp"), "", T1));
    assertFalse(v("HighBay01").cantileverUp());
  }

  @Test
  void payloadWithoutValueIsIgnored() {
    assertEquals(Outcome.IGNORED, p.process(topic("HighBay", "HighBay01", "highbayActUp"),
        "{\"timestamp\": \"2025-05-12T11:59:13Z\"}", T1));
    assertFalse(p.state().isChanged("HighBay01"));
  }

  @Test
  void payloadThatIsNotAnObjectIsIgnored() {
    assertEquals(Outcome.IGNORED,
        p.process(topic("HighBay", "HighBay01", "highbayActUp"), "true", T1));
    assertEquals(Outcome.IGNORED,
        p.process(topic("HighBay", "HighBay01", "highbayActUp"), "[1]", T1));
  }

  @Test
  void unusableValueKindsAreIgnored() {
    for (String bad : new String[] {"null", "[1]", "{\"a\": 1}"}) {
      assertEquals(Outcome.IGNORED, send("HighBay", "HighBay01", "highbayActUp", bad), bad);
    }
    assertFalse(p.state().isChanged("HighBay01"));
  }

  @Test
  void unknownMachineIsIgnored() {
    assertEquals(Outcome.IGNORED, send("PunchingMachine", "PunchingMachine01", "isExecuting",
        "true"));
    for (String m : MachineCatalog.machines()) {
      assertFalse(p.state().isChanged(m));
    }
  }

  @Test
  void signalOfAnotherTypeIsIgnored() {
    assertEquals(Outcome.IGNORED,
        send("HighBay", "HighBay01", "vacuumSensRotEncoderCounter", "100"));
    assertEquals(Outcome.IGNORED,
        send("ConveyorBelt", "ConveyorBelt01", "conveyorSensFeed", "true"));
    assertFalse(p.state().isChanged("HighBay01"));
    assertFalse(p.state().isChanged("ConveyorBelt01"));
  }

  @Test
  void wrongValueTypeIsIgnored() {
    assertEquals(Outcome.IGNORED, send("HighBay", "HighBay01", "isExecuting", "\"yes\""));
    assertEquals(Outcome.IGNORED, send("VacuumGripper", "VacuumGripper01",
        "vacuumSensRotEncoderCounter", "true"));
    assertEquals(Outcome.IGNORED, send("SortingLine", "SortingLine01", "command", "5"));
    assertEquals(Outcome.IGNORED,
        send("HighBay", "HighBay01", "highbayActUp", "1"));
    assertEquals(MachineState.IDLE, v("HighBay01").state());
    assertFalse(p.state().isChanged("HighBay01"));
  }

  @Test
  void nullInputsAreIgnoredWithoutError() {
    assertEquals(Outcome.IGNORED, p.process(null, val("true"), T1));
    assertEquals(Outcome.IGNORED, p.process(topic("HighBay", "HighBay01", "isExecuting"),
        null, T1));
    assertEquals(Outcome.IGNORED, p.process(topic("HighBay", "HighBay01", "isExecuting"),
        val("true"), null));
  }

  // ---- arrival order, timestamp, isExecuting (ING-5) ----

  @Test
  void laterMessageWinsAndSetsTimestamp() {
    p.process(topic("HighBay", "HighBay01", "isExecuting"), val("true"), T1);
    p.process(topic("HighBay", "HighBay01", "isExecuting"), val("false"), T2);
    TwinValues hb = v("HighBay01");
    assertEquals(MachineState.IDLE, hb.state());
    assertEquals(T2, hb.timestamp());
  }

  @Test
  void isExecutingSetsRunningAndIdleForAllMachines() {
    String[][] machines = {
        {"SortingLine", "SortingLine01"}, {"VacuumGripper", "VacuumGripper02"},
        {"ConveyorBelt", "ConveyorBelt01"}, {"VacuumGripper", "VacuumGripper01"},
        {"MultiProcessing", "MultiProcessing01"}, {"HighBay", "HighBay01"}};
    for (String[] m : machines) {
      assertEquals(Outcome.APPLIED, send(m[0], m[1], "isExecuting", "true"));
      assertEquals(MachineState.RUNNING, v(m[1]).state(), m[1]);
      send(m[0], m[1], "isExecuting", "false");
      assertEquals(MachineState.IDLE, v(m[1]).state(), m[1]);
    }
  }

  @Test
  void overheatedNeverComesFromMessages() {
    send("HighBay", "HighBay01", "isExecuting", "true");
    send("HighBay", "HighBay01", "isExecuting", "false");
    assertTrue(v("HighBay01").state() != MachineState.OVERHEATED);
  }

  // ---- SortingLine01 ----

  @Test
  void sortingLineConveyorFollowsMotor() {
    send("SortingLine", "SortingLine01", "sortingLineActMotorConveyor", "true");
    assertTrue(v("SortingLine01").conveyorRunning());
    send("SortingLine", "SortingLine01", "sortingLineActMotorConveyor", "false");
    assertFalse(v("SortingLine01").conveyorRunning());
  }

  @Test
  void colourFromCommand() {
    send("SortingLine", "SortingLine01", "command",
        "\"\\\"COMMAND SORTING 4 EJECT [<Color.RED: 1>]\\\"\"");
    assertEquals(Colour.RED, v("SortingLine01").colorPresent());
    send("SortingLine", "SortingLine01", "command", "\"EJECT [<Color.BLUE: 2>]\"");
    assertEquals(Colour.BLUE, v("SortingLine01").colorPresent());
    send("SortingLine", "SortingLine01", "command", "\"EJECT [<Color.WHITE: 3>]\"");
    assertEquals(Colour.WHITE, v("SortingLine01").colorPresent());
  }

  @Test
  void commandWithoutColourKeepsColour() {
    send("SortingLine", "SortingLine01", "command", "\"EJECT [<Color.RED: 1>]\"");
    send("SortingLine", "SortingLine01", "command", "\"COMMAND SORTING 4 STOP\"");
    assertEquals(Colour.RED, v("SortingLine01").colorPresent());
  }

  @Test
  void ejectorSetsBranchFromColour() {
    String sl = "SortingLine";
    send(sl, "SortingLine01", "command", "\"<Color.BLUE: 2>\"");
    send(sl, "SortingLine01", "sortingLineActBlueEjector", "true");
    assertEquals(Branch.LEFT, v("SortingLine01").ejectedToBranch());
    send(sl, "SortingLine01", "command", "\"<Color.RED: 1>\"");
    send(sl, "SortingLine01", "sortingLineActRedEjector", "true");
    assertEquals(Branch.MIDDLE, v("SortingLine01").ejectedToBranch());
    send(sl, "SortingLine01", "command", "\"<Color.WHITE: 3>\"");
    send(sl, "SortingLine01", "sortingLineActWhiteEjector", "true");
    assertEquals(Branch.RIGHT, v("SortingLine01").ejectedToBranch());
  }

  @Test
  void ejectorWithoutColourIsIgnored() {
    assertEquals(Outcome.IGNORED,
        send("SortingLine", "SortingLine01", "sortingLineActRedEjector", "true"));
    assertEquals(Branch.NONE, v("SortingLine01").ejectedToBranch());
    assertFalse(p.state().isChanged("SortingLine01"));
  }

  @Test
  void ejectorFalseLeavesBranchUnchanged() {
    send("SortingLine", "SortingLine01", "command", "\"<Color.RED: 1>\"");
    send("SortingLine", "SortingLine01", "sortingLineActRedEjector", "true");
    assertEquals(Outcome.APPLIED,
        send("SortingLine", "SortingLine01", "sortingLineActRedEjector", "false"));
    assertEquals(Branch.MIDDLE, v("SortingLine01").ejectedToBranch());
  }

  // ---- VacuumGripper ----

  @Test
  void gripperRotation() {
    send("VacuumGripper", "VacuumGripper01", "vacuumSensRotEncoderCounter", "2690");
    assertEquals(343.5, v("VacuumGripper01").rotation(), 0.05);
  }

  @Test
  void gripperRotationWrapsAndStaysNonNegative() {
    send("VacuumGripper", "VacuumGripper01", "vacuumSensRotEncoderCounter", "-100");
    double r = v("VacuumGripper01").rotation();
    assertTrue(r >= 0 && r < 360, "rotation " + r);
    send("VacuumGripper", "VacuumGripper01", "vacuumSensRotEncoderCounter", "0");
    assertEquals(0.0, v("VacuumGripper01").rotation(), 1e-9);
  }

  @Test
  void gripperHeightAndForward() {
    send("VacuumGripper", "VacuumGripper02", "vacuumSensVerticalEncoderCounter", "1770");
    send("VacuumGripper", "VacuumGripper02", "vacuumSensArmEncoderCounter", "909");
    assertEquals(118, v("VacuumGripper02").gripperHeight());
    assertEquals(61, v("VacuumGripper02").armForward());
    // grippers are independent
    assertEquals(0, v("VacuumGripper01").gripperHeight());
  }

  @Test
  void decimalCountersAreValid() {
    assertEquals(Outcome.APPLIED, send("VacuumGripper", "VacuumGripper01",
        "vacuumSensVerticalEncoderCounter", "1770.5"));
    assertEquals(118, v("VacuumGripper01").gripperHeight());
    assertEquals(Outcome.APPLIED, send("HighBay", "HighBay01",
        "highbaySensHorizontalEncoderCounter", "10.6"));
    assertEquals(11L, v("HighBay01").bayHorizontal());
  }

  // ---- ConveyorBelt ----

  @Test
  void beltForwardAndRunning() {
    send("ConveyorBelt", "ConveyorBelt01", "conveyorActForward", "true");
    send("ConveyorBelt", "ConveyorBelt01", "isExecuting", "true");
    assertTrue(v("ConveyorBelt01").beltForward());
    assertTrue(v("ConveyorBelt01").conveyorRunning());
    send("ConveyorBelt", "ConveyorBelt01", "isExecuting", "false");
    assertFalse(v("ConveyorBelt01").conveyorRunning());
    assertTrue(v("ConveyorBelt01").beltForward());
  }

  // ---- MultiProcessing ----

  @Test
  void gripperPositionRules() {
    String mp = "MultiProcessing";
    String m = "MultiProcessing01";
    send(mp, m, "multiProcessingSensVacuumGripperAtOven", "true");
    assertEquals(GripperPosition.OVEN, v(m).gripperPosition());
    send(mp, m, "multiProcessingActGripperToTurntable", "true");
    assertEquals(GripperPosition.MOVING, v(m).gripperPosition());
    send(mp, m, "multiProcessingSensVacuumGripperAtTurntable", "true");
    assertEquals(GripperPosition.TURNTABLE, v(m).gripperPosition());
    send(mp, m, "multiProcessingActGripperToOven", "true");
    assertEquals(GripperPosition.MOVING, v(m).gripperPosition());
  }

  @Test
  void gripperPositionFalseLeavesPosition() {
    String mp = "MultiProcessing";
    String m = "MultiProcessing01";
    send(mp, m, "multiProcessingSensVacuumGripperAtTurntable", "true");
    assertEquals(Outcome.APPLIED,
        send(mp, m, "multiProcessingSensVacuumGripperAtOven", "false"));
    send(mp, m, "multiProcessingActGripperToOven", "false");
    assertEquals(GripperPosition.TURNTABLE, v(m).gripperPosition());
  }

  @Test
  void multiProcessingBooleans() {
    String mp = "MultiProcessing";
    String m = "MultiProcessing01";
    send(mp, m, "multiProcessingSensTurntablePosVacuum", "true");
    send(mp, m, "multiProcessingSensTurntablePosBelt", "true");
    send(mp, m, "multiProcessingSensTurntablePosSaw", "true");
    send(mp, m, "multiProcessingSensOven", "true");
    send(mp, m, "multiProcessingOvenLight", "true");
    send(mp, m, "multiProcessingCompressor", "true");
    TwinValues t = v(m);
    assertTrue(t.turntablePosVacuum() && t.turntablePosBelt() && t.turntablePosSaw()
        && t.sensOven() && t.ovenLight() && t.compressorOn());
    send(mp, m, "multiProcessingSensOven", "false");
    send(mp, m, "multiProcessingCompressor", "false");
    assertFalse(v(m).sensOven());
    assertFalse(v(m).compressorOn());
    assertTrue(v(m).ovenLight());
  }

  // ---- HighBay ----

  @Test
  void highBayBooleansAndCounters() {
    String hb = "HighBay";
    String m = "HighBay01";
    send(hb, m, "highbayActCantileverForward", "true");
    send(hb, m, "highbayActCantileverBackward", "true");
    send(hb, m, "highbayActUp", "true");
    send(hb, m, "highbayActDown", "true");
    send(hb, m, "highbayActConveyorForward", "true");
    send(hb, m, "highbayActConveyorBackward", "true");
    send(hb, m, "highbaySensHorizontalEncoderCounter", "1234");
    send(hb, m, "highbaySensVerticalEncoderCounter", "567");
    TwinValues t = v(m);
    assertTrue(t.cantileverForward() && t.cantileverBackward() && t.cantileverUp()
        && t.cantileverDown() && t.conveyorForward() && t.conveyorBackward());
    assertEquals(1234L, t.bayHorizontal());
    assertEquals(567L, t.bayHeight());
    send(hb, m, "highbayActUp", "false");
    assertFalse(v(m).cantileverUp());
  }

  // ---- logging of ignored messages (ING-4) ----

  private java.util.List<String> captureWarnings(Runnable action) {
    final java.util.List<String> messages = new java.util.ArrayList<>();
    java.util.logging.Logger logger =
        java.util.logging.Logger.getLogger(MessageProcessor.class.getName());
    java.util.logging.Handler h = new java.util.logging.Handler() {
      @Override
      public void publish(java.util.logging.LogRecord r) {
        if (r.getLevel().intValue() >= java.util.logging.Level.WARNING.intValue()) {
          messages.add(new java.util.logging.SimpleFormatter().formatMessage(r));
        }
      }

      @Override
      public void flush() {
      }

      @Override
      public void close() {
      }
    };
    logger.addHandler(h);
    try {
      action.run();
    } finally {
      logger.removeHandler(h);
    }
    return messages;
  }

  @Test
  void unknownMachineUnknownSignalAndWrongTypeAreLogged() {
    java.util.List<String> unknownMachine = captureWarnings(
        () -> send("PunchingMachine", "PunchingMachine01", "isExecuting", "true"));
    assertEquals(1, unknownMachine.size());
    assertTrue(unknownMachine.get(0).contains("PunchingMachine01"));

    java.util.List<String> otherType = captureWarnings(
        () -> send("HighBay", "HighBay01", "vacuumSensRotEncoderCounter", "100"));
    assertEquals(1, otherType.size());
    assertTrue(otherType.get(0).contains("vacuumSensRotEncoderCounter"));

    java.util.List<String> wrongType = captureWarnings(
        () -> send("HighBay", "HighBay01", "isExecuting", "\"yes\""));
    assertEquals(1, wrongType.size());
    assertTrue(wrongType.get(0).contains("boolean"));
  }

  @Test
  void repeatedCauseIsLoggedOnceAtWarning() {
    java.util.List<String> logged = captureWarnings(() -> {
      for (int i = 0; i < 50; i++) {
        send("ConveyorBelt", "ConveyorBelt01", "conveyorSensFeed", "true");
        send("PunchingMachine", "PunchingMachine01", "isExecuting", "true");
        send("HighBay", "HighBay01", "isExecuting", "\"yes\"");
      }
      // a different signal is a different cause
      send("ConveyorBelt", "ConveyorBelt01", "conveyorSensSwap", "true");
    });
    assertEquals(4, logged.size(), logged.toString());
    // every ignored message is still counted by the caller through the outcome
    assertEquals(Outcome.IGNORED,
        send("ConveyorBelt", "ConveyorBelt01", "conveyorSensFeed", "true"));
  }

  // ---- never fails (REL-1) ----

  @Test
  void malformedMessageBetweenValidOnesDoesNotMatter() {
    p.process(topic("HighBay", "HighBay01", "highbayActUp"), val("true"), T1);
    assertNotNull(p.process("garbage", "{{{", T1));
    p.process(topic("HighBay", "HighBay01", "highbayActDown"), val("true"), T2);
    TwinValues t = v("HighBay01");
    assertTrue(t.cantileverUp());
    assertTrue(t.cantileverDown());
    assertEquals(T2, t.timestamp());
  }

  @Test
  void anyTopicOrPayloadNeverThrows() {
    String[] topics = {"", "/", "//////", "a/b/c/d/e/f/g/h", "PLC/Island 1/x/HighBay01/y/z/",
        "PLC/Island 1/HighBay/HighBay01/measurements/output/isExecuting"};
    String[] payloads = {"", " ", "{", "null", "\"s\"", "{\"value\":", "{\"value\": 1e999}",
        "{\"value\": \"\\u0000\"}", "{\"value\": true}"};
    for (String t : topics) {
      for (String pl : payloads) {
        Outcome o = p.process(t, pl, T1);
        assertNotNull(o);
        assertTrue(o != Outcome.FAILED, t + " / " + pl);
      }
    }
  }
}
