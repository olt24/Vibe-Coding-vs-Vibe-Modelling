package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.LocalDateTime;
import org.junit.jupiter.api.Test;

/** sameAttributes, restore and initialValues. */
class TwinValuesStateTest {

  private static final LocalDateTime T = LocalDateTime.of(2026, 1, 1, 10, 0, 0);

  private static void send(MessageProcessor p, String machineType, String machine, String signal,
      String value) {
    p.process("PLC/Island 1/" + machineType + "/" + machine + "/measurements/output/" + signal,
        "{\"value\": " + value + "}", T);
  }

  @Test
  void sameAttributesIgnoresTimestampAndTransitions() {
    TwinState s = new TwinState();
    TwinValues a = s.get("HighBay01");
    TwinValues b = a.copy();
    b.timestamp = T.plusHours(1);
    b.stateTransitions = 99;
    assertTrue(a.sameAttributes(b));
    assertFalse(a.sameAttributes(null));
  }

  @Test
  void anyAttributeDifferenceIsDetected() {
    MessageProcessor p = new MessageProcessor();
    TwinValues base = p.state().get("HighBay01");
    String[][] changes = {
        {"highbayActCantileverForward", "true"}, {"highbayActCantileverBackward", "true"},
        {"highbayActUp", "true"}, {"highbayActDown", "true"},
        {"highbayActConveyorForward", "true"}, {"highbayActConveyorBackward", "true"},
        {"highbaySensHorizontalEncoderCounter", "5"}, {"highbaySensVerticalEncoderCounter", "6"},
        {"isExecuting", "true"}};
    for (String[] c : changes) {
      MessageProcessor q = new MessageProcessor();
      send(q, "HighBay", "HighBay01", c[0], c[1]);
      assertFalse(base.sameAttributes(q.state().get("HighBay01")), c[0]);
    }
    MessageProcessor v = new MessageProcessor();
    TwinValues vBase = v.state().get("VacuumGripper01");
    send(v, "VacuumGripper", "VacuumGripper01", "vacuumSensRotEncoderCounter", "100");
    assertFalse(vBase.sameAttributes(v.state().get("VacuumGripper01")));
  }

  @Test
  void restoreReplacesValuesWithoutMarkingChanged() {
    MessageProcessor source = new MessageProcessor();
    send(source, "HighBay", "HighBay01", "highbayActUp", "true");
    TwinValues saved = source.state().get("HighBay01");

    TwinState target = new TwinState();
    target.restore(saved);
    TwinValues got = target.get("HighBay01");
    assertTrue(got.cantileverUp());
    assertEquals(saved.timestamp(), got.timestamp());
    assertFalse(target.isChanged("HighBay01"));
    // the restored values are a copy, not shared with the argument
    saved.cantileverUp = false;
    assertTrue(target.get("HighBay01").cantileverUp());
  }

  @Test
  void restoreOfAnUnknownMachineIsIgnored() {
    TwinState s = new TwinState();
    TwinValues alien = new TwinValues("PunchingMachine01",
        MachineCatalog.MachineType.HIGH_BAY);
    s.restore(alien);
    assertNull(s.get("PunchingMachine01"));
  }

  @Test
  void initialValuesAreFreshDefaults() {
    TwinState s = new TwinState();
    assertTrue(s.initialValues("HighBay01").sameAttributes(s.get("HighBay01")));
    assertNull(s.initialValues("PunchingMachine01"));
  }
}
