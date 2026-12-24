package ftdt;

import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.List;

import static ftdt.LiveTwinAssertions.assertSixInitialTwins;
import static ftdt.LiveTwinAssertions.liveTwinIds;
import static ftdt.LiveTwinAssertions.liveTwins;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class LiveTwinInitializationTest extends FtdtMockTestSetup {

  private static final LocalDateTime TIME = LocalDateTime.of(2025, 5, 12, 11, 59, 13);

  LiveTwinInitializationTest() {
    super(ClientSetup.of(0));
  }

  private void start() {
    new FtdtServerApplication().initEntities();
  }

  @Test
  void firstStartCreatesSixTwinsWithInitialValues() {
    getBackend().activate();

    start();

    assertSixInitialTwins();
  }

  @Test
  void secondStartKeepsTheTwinsAndTheirValues() {
    getBackend().activate();
    start();
    List<Long> ids = liveTwinIds();
    HighBayTwin highBay = FtdtManager.getHighBayTwinList().iterator().next();
    highBay.setState(MachineState.RUNNING);
    highBay.setHorizontal(1200L);

    start();

    assertEquals(ids, liveTwinIds());
    HighBayTwin after = FtdtManager.getHighBayTwinList().iterator().next();
    assertEquals(MachineState.RUNNING, after.getState());
    assertEquals(1200L, after.getHorizontal());
  }

  @Test
  void onlyAMissingTwinIsCreated() {
    getBackend().activate();
    start();
    ConveyorBeltTwin belt = FtdtManager.getConveyorBeltTwinList().iterator().next();
    long removed = belt.getGemId();
    FtdtManager.deleteConveyorBeltTwin(removed);
    List<Long> remaining = liveTwinIds();

    start();

    List<Long> ids = liveTwinIds();
    assertEquals(6, ids.size());
    assertTrue(ids.containsAll(remaining));
    assertFalse(ids.contains(removed));
    assertEquals("ConveyorBelt01",
        FtdtManager.getConveyorBeltTwinList().iterator().next().getMachineName());
  }

  @Test
  void surplusTwinsAreDeleted() {
    getBackend().activate();
    start();
    List<Long> originals = liveTwinIds();
    // a duplicate, a twin of the wrong type and a twin of an unknown machine
    FtdtManager.vacuumGripperTwinBuilder().machineName("VacuumGripper01").timestamp(TIME).build().orElseThrow();
    FtdtManager.conveyorBeltTwinBuilder().machineName("HighBay01").timestamp(TIME).build().orElseThrow();
    FtdtManager.highBayTwinBuilder().machineName("PunchingMachine01").timestamp(TIME).build().orElseThrow();
    assertEquals(9, liveTwins().size());

    start();

    assertEquals(originals, liveTwinIds());
    assertSixInitialTwins();
  }
}
