/* (c) https://github.com/MontiCore/monticore */

package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.MachineState;
import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.Test;

class MessageProcessorTest extends ProcessorTestBase {

  @Test
  void validMessageIsApplied() {
    send("SortingLine01", "isExecuting", true, T1);

    assertEquals(MachineState.RUNNING, state.get("SortingLine01").getState());
    assertEquals(1, processor.getProcessed());
    assertEquals(0, processor.getIgnored());
    assertEquals(0, processor.getErrors());
  }

  @Test
  void topicWithFewerThanSevenSegmentsIsIgnored() {
    processor.process("received/Island 1/SortingLine/SortingLine01/isExecuting", value(true), T1);

    assertNothingChanged();
    assertEquals(1, processor.getIgnored());
  }

  @Test
  void sixSegmentTopicIsIgnored() {
    processor.process("PLC/Island 1/SortingLine/SortingLine01/measurements/isExecuting",
        value(true), T1);

    assertNothingChanged();
    assertEquals(1, processor.getIgnored());
  }

  @Test
  void nullInputsAreIgnored() {
    processor.process(null, value(true), T1);
    processor.process(topic("HighBay01", "isExecuting"), null, T1);

    assertNothingChanged();
    assertEquals(2, processor.getIgnored());
  }

  @Test
  void nonJsonPayloadIsIgnored() {
    processor.process(topic("HighBay01", "isExecuting"), "not json at all", T1);
    processor.process(topic("HighBay01", "isExecuting"), "{\"value\": tru", T1);
    processor.process(topic("HighBay01", "isExecuting"), "", T1);

    assertNothingChanged();
    assertEquals(3, processor.getIgnored());
  }

  @Test
  void payloadWithoutValueIsIgnored() {
    processor.process(topic("HighBay01", "isExecuting"), "{\"timestamp\": \"x\"}", T1);

    assertNothingChanged();
    assertEquals(1, processor.getIgnored());
  }

  @Test
  void payloadThatIsNotAnObjectIsIgnored() {
    processor.process(topic("HighBay01", "isExecuting"), "[true]", T1);
    processor.process(topic("HighBay01", "isExecuting"), "true", T1);

    assertNothingChanged();
    assertEquals(2, processor.getIgnored());
  }

  @Test
  void objectArrayAndNullValuesAreIgnored() {
    processor.process(topic("HighBay01", "isExecuting"), "{\"value\": {\"a\": 1}}", T1);
    processor.process(topic("HighBay01", "isExecuting"), "{\"value\": [true]}", T1);
    processor.process(topic("HighBay01", "isExecuting"), "{\"value\": null}", T1);

    assertNothingChanged();
    assertEquals(3, processor.getIgnored());
    assertEquals(0, processor.getErrors());
  }

  @Test
  void unknownMachineIsIgnored() {
    processor.process(topic("PunchingMachine01", "isExecuting"), value(true), T1);

    assertNothingChanged();
    assertEquals(1, processor.getIgnored());
  }

  @Test
  void signalNotInTable31IsIgnored() {
    send("SortingLine01", "sortingLineSensBlueLightBarrier", true, T1);
    send("HighBay01", "machine_feedback", "ok", T1);

    assertNothingChanged();
    assertEquals(2, processor.getIgnored());
  }

  @Test
  void signalOfAnotherMachineTypeIsIgnored() {
    send("VacuumGripper01", "highbaySensHorizontalEncoderCounter", 5, T1);
    send("HighBay01", "vacuumSensRotEncoderCounter", 5, T1);
    send("SortingLine01", "conveyorActForward", true, T1);

    assertNothingChanged();
    assertEquals(3, processor.getIgnored());
  }

  @Test
  void wrongValueTypeIsAnErrorAndChangesNothing() {
    send("HighBay01", "isExecuting", "yes", T1);
    send("VacuumGripper01", "vacuumSensRotEncoderCounter", true, T1);
    send("SortingLine01", "command", 5, T1);

    assertNothingChanged();
    assertEquals(3, processor.getErrors());
    assertEquals(0, processor.getIgnored());
    assertEquals(0, processor.getProcessed());
  }

  @Test
  void numberThatIsNotFiniteIsAnError() {
    processor.process(topic("VacuumGripper01", "vacuumSensRotEncoderCounter"),
        "{\"value\": 1e999}", T1);

    assertNothingChanged();
    assertEquals(1, processor.getErrors());
  }

  @Test
  void validMessageAfterMalformedOneStillApplies() {
    processor.process(topic("HighBay01", "isExecuting"), "{broken", T1);
    processor.process("garbage", "garbage", T1);
    send("HighBay01", "isExecuting", "yes", T1);
    send("HighBay01", "isExecuting", true, T2);

    assertEquals(MachineState.RUNNING, state.get("HighBay01").getState());
    assertEquals(T2, state.get("HighBay01").getTimestamp());
  }

  @Test
  void countersSeparateProcessedIgnoredAndErrors() {
    send("SortingLine01", "isExecuting", true, T1);
    processor.process("short/topic", value(true), T1);
    send("SortingLine01", "isExecuting", "bad", T1);

    assertEquals(1, processor.getProcessed());
    assertEquals(1, processor.getIgnored());
    assertEquals(1, processor.getErrors());
    assertEquals(3, processor.getTotal());
  }

  @Test
  void timestampIsTheArrivalTime() {
    send("ConveyorBelt01", "conveyorActForward", true, T1);
    assertEquals(T1, state.get("ConveyorBelt01").getTimestamp());

    send("ConveyorBelt01", "conveyorActForward", true, T2);
    assertEquals(T2, state.get("ConveyorBelt01").getTimestamp());
  }

  @Test
  void laterMessageWinsAndStateChangesAreCounted() {
    send("VacuumGripper02", "isExecuting", true, T1);
    send("VacuumGripper02", "isExecuting", true, T1);
    send("VacuumGripper02", "isExecuting", false, T2);

    assertEquals(MachineState.IDLE, state.get("VacuumGripper02").getState());
    assertEquals(2, state.getStateTransitions("VacuumGripper02"));
  }

  @Test
  void acceptedMessageMarksTheMachineAndDrainClearsIt() {
    send("HighBay01", "highbayActUp", false, T1);

    List<MachineRecord> changed = state.drainChanged();
    assertEquals(1, changed.size());
    assertEquals("HighBay01", changed.get(0).getMachineName());
    assertFalse(changed.get(0).isCantileverUp());
    assertNothingChanged();
  }

  @Test
  void neverThrowsForArbitraryInput() {
    String[] topics = {"", "/", "//////", "a/b/c/d/e/f/g", "PLC/Island 1/x/HighBay01/m/i/isExecuting"};
    String[] payloads = {"", " ", "null", "{", "{\"value\":", "\u0000", "{\"value\": 1.5e308}"};
    for (String t : topics) {
      for (String p : payloads) {
        processor.process(t, p, T1);
      }
    }
    assertEquals(topics.length * payloads.length, processor.getTotal());
  }
}
