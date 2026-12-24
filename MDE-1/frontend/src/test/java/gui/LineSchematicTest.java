package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.HighBayTwin;
import ftdt.MachineState;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * Tests of the line schematic: the box variant per state, the order, the arrows and the link, and
 * a SimulatedGUI test that follows a state change from the backend to the schematic variant.
 *
 * <p>The generated test base class runs {@code _init()} itself; it must not be called again.
 */
class LineSchematicTest extends FtdtMockTestSetup {

  private static final String[] ORDER = {"SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"};

  LineSchematicTest() {
    super(ClientSetup.of(1));
  }

  private static boolean running(LineSchematic s, String machine, MachineState... states) {
    return s.isRunning(machine, states[0], states[1], states[2], states[3], states[4], states[5]);
  }

  private static boolean overheated(LineSchematic s, String machine, MachineState... states) {
    return s.isOverheated(machine, states[0], states[1], states[2], states[3], states[4],
        states[5]);
  }

  private static MachineState[] all(MachineState state) {
    MachineState[] states = new MachineState[6];
    for (int i = 0; i < states.length; i++) {
      states[i] = state;
    }
    return states;
  }

  @Test
  void boxesAreInProcessOrderWithAnArrowAfterEveryBoxButTheLast() {
    LineSchematic schematic = new LineSchematic();
    List<String> names = schematic.getMachineNames();
    assertEquals(6, names.size());
    int arrows = 0;
    for (int i = 0; i < ORDER.length; i++) {
      assertEquals(ORDER[i], names.get(i));
      if (schematic.showArrow(names.get(i))) {
        arrows++;
      }
    }
    assertEquals(5, arrows);
    assertFalse(schematic.showArrow("HighBay01"));
    assertTrue(schematic.showArrow("SortingLine01"));
  }

  @Test
  void theSecondLinkNamesBothMachinesAndSaysTheyCarryTwice() {
    String text = new LineSchematic().getLinkText();
    assertTrue(text.contains("VacuumGripper01"), text);
    assertTrue(text.contains("HighBay01"), text);
    assertTrue(text.contains("twice"), text);
  }

  @Test
  void everyStateGivesExactlyOneVariant() {
    LineSchematic schematic = new LineSchematic();
    for (String machine : ORDER) {
      assertTrue(running(schematic, machine, all(MachineState.RUNNING)), machine);
      assertFalse(overheated(schematic, machine, all(MachineState.RUNNING)), machine);
      assertTrue(overheated(schematic, machine, all(MachineState.OVERHEATED)), machine);
      assertFalse(running(schematic, machine, all(MachineState.OVERHEATED)), machine);
      // idle is the variant that is neither running nor overheated
      assertFalse(running(schematic, machine, all(MachineState.IDLE)), machine);
      assertFalse(overheated(schematic, machine, all(MachineState.IDLE)), machine);
    }
  }

  @Test
  void anUnknownStateIsShownAsIdle() {
    LineSchematic schematic = new LineSchematic();
    MachineState[] none = new MachineState[6];
    for (String machine : ORDER) {
      assertFalse(running(schematic, machine, none), machine);
      assertFalse(overheated(schematic, machine, none), machine);
    }
    assertFalse(running(schematic, "Unknown01", all(MachineState.RUNNING)));
  }

  @Test
  void eachBoxFollowsItsOwnParameter() {
    LineSchematic schematic = new LineSchematic();
    MachineState[] states = all(MachineState.IDLE);
    states[5] = MachineState.RUNNING; // HighBay01
    states[2] = MachineState.OVERHEATED; // ConveyorBelt01
    for (int i = 0; i < ORDER.length; i++) {
      assertEquals(i == 5, running(schematic, ORDER[i], states), ORDER[i]);
      assertEquals(i == 2, overheated(schematic, ORDER[i], states), ORDER[i]);
    }
  }

  @Test
  void aBackendStateChangeChangesTheBoxOfThatMachineInTheClientContext() {
    getBackend().activate();
    LocalDateTime now = LocalDateTime.now();
    HighBayTwin highBay = FtdtManager.highBayTwinBuilder().machineName("HighBay01")
        .state(MachineState.IDLE).timestamp(now).build().get();

    getBackend().activate();
    ftdt.SimulationService service = FtdtManager.getSimulationService();
    getClients(0).activate();
    Monitoring page = new Monitoring();
    page.setSimulationService(service); // the mock transport cannot load the singleton
    page.init();
    LineSchematic schematic = new LineSchematic();
    assertEquals(MachineState.IDLE, highBayState(page));
    assertNull(page.sortingLine01State(page.getSortingLineTwins(), page.getVacuumGripperTwins(),
        page.getConveyorBeltTwins(), page.getMultiProcessingTwins(), page.getHighBayTwins()));
    assertFalse(box(schematic, page, "HighBay01"));

    getBackend().activate();
    highBay.setState(MachineState.RUNNING);

    getClients(0).activate();
    assertEquals(MachineState.RUNNING, highBayState(page));
    assertTrue(box(schematic, page, "HighBay01"));
    assertFalse(box(schematic, page, "SortingLine01"));
  }

  private static MachineState highBayState(Monitoring page) {
    return page.highBay01State(page.getSortingLineTwins(), page.getVacuumGripperTwins(),
        page.getConveyorBeltTwins(), page.getMultiProcessingTwins(), page.getHighBayTwins());
  }

  /** Whether the box of the machine is the running variant, with the states the page passes. */
  private static boolean box(LineSchematic schematic, Monitoring page, String machine) {
    MachineState s1 = page.sortingLine01State(page.getSortingLineTwins(),
        page.getVacuumGripperTwins(), page.getConveyorBeltTwins(), page.getMultiProcessingTwins(),
        page.getHighBayTwins());
    MachineState s2 = page.vacuumGripper02State(page.getSortingLineTwins(),
        page.getVacuumGripperTwins(), page.getConveyorBeltTwins(), page.getMultiProcessingTwins(),
        page.getHighBayTwins());
    MachineState s3 = page.conveyorBelt01State(page.getSortingLineTwins(),
        page.getVacuumGripperTwins(), page.getConveyorBeltTwins(), page.getMultiProcessingTwins(),
        page.getHighBayTwins());
    MachineState s4 = page.vacuumGripper01State(page.getSortingLineTwins(),
        page.getVacuumGripperTwins(), page.getConveyorBeltTwins(), page.getMultiProcessingTwins(),
        page.getHighBayTwins());
    MachineState s5 = page.multiProcessing01State(page.getSortingLineTwins(),
        page.getVacuumGripperTwins(), page.getConveyorBeltTwins(), page.getMultiProcessingTwins(),
        page.getHighBayTwins());
    MachineState s6 = highBayState(page);
    return schematic.isRunning(machine, s1, s2, s3, s4, s5, s6);
  }
}
