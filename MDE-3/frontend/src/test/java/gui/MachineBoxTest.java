package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.MachineState;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

class MachineBoxTest extends FtdtMockTestSetup {

  MachineBoxTest() {
    super(ClientSetup.of(1));
  }

  private MachineBox box(MachineState state) {
    getClients(0).activate();
    MachineBox box = new MachineBox();
    box.init();
    box.setName("HighBay01");
    box.setState(state);
    return box;
  }

  private static int variants(MachineBox b) {
    int n = 0;
    n += b.isIdle() ? 1 : 0;
    n += b.isRunning() ? 1 : 0;
    n += b.isOverheated() ? 1 : 0;
    return n;
  }

  @Test
  void idleIsGrey() {
    MachineBox b = box(MachineState.IDLE);
    assertTrue(b.isIdle());
    assertFalse(b.isRunning());
    assertFalse(b.isOverheated());
    assertEquals("IDLE", b.getStateText());
  }

  @Test
  void runningIsGreen() {
    MachineBox b = box(MachineState.RUNNING);
    assertTrue(b.isRunning());
    assertFalse(b.isIdle());
    assertFalse(b.isOverheated());
    assertEquals("RUNNING", b.getStateText());
  }

  @Test
  void overheatedIsRed() {
    MachineBox b = box(MachineState.OVERHEATED);
    assertTrue(b.isOverheated());
    assertFalse(b.isIdle());
    assertFalse(b.isRunning());
    assertEquals("OVERHEATED", b.getStateText());
  }

  @Test
  void unknownStateCountsAsIdle() {
    MachineBox b = box(null);
    assertTrue(b.isIdle());
    assertEquals("IDLE", b.getStateText());
  }

  @Test
  void exactlyOneVariantForEveryState() {
    for (MachineState s : new MachineState[] {MachineState.IDLE, MachineState.RUNNING,
        MachineState.OVERHEATED, null}) {
      assertEquals(1, variants(box(s)), "state " + s);
    }
  }

  @Test
  void aChangedStateChangesTheVariant() {
    MachineBox b = box(MachineState.IDLE);
    assertTrue(b.isIdle());
    b.setState(MachineState.RUNNING);
    assertTrue(b.isRunning());
    assertFalse(b.isIdle());
  }
}
