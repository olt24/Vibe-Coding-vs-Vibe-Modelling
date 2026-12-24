package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import java.util.List;
import org.junit.jupiter.api.Test;

class TwinStateTest {

  @Test
  void initialValuesOfAllMachines() {
    TwinState s = new TwinState();
    for (String name : MachineCatalog.machines()) {
      TwinValues v = s.get(name);
      assertEquals(name, v.machineName());
      assertEquals(MachineCatalog.typeOf(name).get(), v.type());
      assertEquals(MachineState.IDLE, v.state());
      assertEquals(0, v.stateTransitions());
      assertFalse(v.conveyorRunning());
      assertEquals(Colour.NONE, v.colorPresent());
      assertEquals(Branch.NONE, v.ejectedToBranch());
      assertEquals(0.0, v.rotation());
      assertEquals(0, v.gripperHeight());
      assertEquals(0, v.armForward());
      assertFalse(v.beltForward());
      assertEquals(GripperPosition.NONE, v.gripperPosition());
      assertFalse(v.turntablePosVacuum() || v.turntablePosBelt() || v.turntablePosSaw()
          || v.sensOven() || v.ovenLight() || v.compressorOn());
      assertFalse(v.cantileverForward() || v.cantileverBackward() || v.cantileverUp()
          || v.cantileverDown() || v.conveyorForward() || v.conveyorBackward());
      assertEquals(0L, v.bayHorizontal());
      assertEquals(0L, v.bayHeight());
      assertFalse(s.isChanged(name));
    }
  }

  @Test
  void unknownMachineHasNoValues() {
    TwinState s = new TwinState();
    assertNull(s.get("PunchingMachine01"));
    assertEquals(-1, s.stateTransitions("PunchingMachine01"));
  }

  @Test
  void copiesAreIndependentOfLiveState() {
    MessageProcessor p = new MessageProcessor();
    TwinValues before = p.state().get("HighBay01");
    p.process("PLC/Island 1/HighBay/HighBay01/measurements/output/highbayActUp",
        "{\"value\": true}", java.time.LocalDateTime.now());
    TwinValues after = p.state().get("HighBay01");
    assertNotSame(before, after);
    assertFalse(before.cantileverUp());
    assertTrue(after.cantileverUp());
  }

  @Test
  void markerAndTakeChanged() {
    MessageProcessor p = new MessageProcessor();
    java.time.LocalDateTime t = java.time.LocalDateTime.of(2026, 1, 1, 12, 0, 0);
    p.process("PLC/Island 1/HighBay/HighBay01/internal/internal/isExecuting",
        "{\"value\": true}", t);
    p.process("PLC/Island 1/SortingLine/SortingLine01/internal/internal/isExecuting",
        "{\"value\": true}", t);
    assertTrue(p.state().isChanged("HighBay01"));
    assertFalse(p.state().isChanged("ConveyorBelt01"));

    List<TwinValues> changed = p.state().takeChanged();
    assertEquals(2, changed.size());
    // process order: SortingLine01 before HighBay01
    assertEquals("SortingLine01", changed.get(0).machineName());
    assertEquals("HighBay01", changed.get(1).machineName());
    assertEquals(t, changed.get(1).timestamp());
    assertTrue(p.state().takeChanged().isEmpty());
    assertFalse(p.state().isChanged("HighBay01"));
  }

  @Test
  void clearChangedRemovesOneMarker() {
    MessageProcessor p = new MessageProcessor();
    p.process("PLC/Island 1/HighBay/HighBay01/internal/internal/isExecuting",
        "{\"value\": true}", java.time.LocalDateTime.now());
    p.state().clearChanged("HighBay01");
    assertFalse(p.state().isChanged("HighBay01"));
  }

  @Test
  void onlyRealTransitionsAreCounted() {
    MessageProcessor p = new MessageProcessor();
    String topic = "PLC/Island 1/HighBay/HighBay01/internal/internal/isExecuting";
    java.time.LocalDateTime t = java.time.LocalDateTime.now();
    p.process(topic, "{\"value\": true}", t);
    p.process(topic, "{\"value\": true}", t);
    assertEquals(1, p.state().stateTransitions("HighBay01"));
    p.process(topic, "{\"value\": false}", t);
    p.process(topic, "{\"value\": false}", t);
    assertEquals(2, p.state().stateTransitions("HighBay01"));
  }
}
