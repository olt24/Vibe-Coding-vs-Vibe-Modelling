/* (c) https://github.com/MontiCore/monticore */

package gui.monitoring;

import dtps.DtpsManager;
import dtps.MachineConfig;
import dtps.MachineRegistry;
import dtps.MachineState;
import dtps.MonitoringMachine;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * The monitoring overview as a simulated client sees it. Angular is not involved: layout,
 * dialog and redrawing are checked in a browser.
 */
class MonitoringOverviewTest extends DtpsMockTestSetup {

  private static final List<String> LINE = List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1",
      "VacuumGripper #2", "MultiProcessingwithOven #1", "HighBay #1");

  MonitoringOverviewTest() {
    super(ClientSetup.of(1));
  }

  private MonitoringOverview openOverview() {
    getBackend().activate();
    MachineRegistry.register(MachineConfig.load("classpath:machines.json"), new Random(1));
    getClients(0).activate();
    MonitoringOverview page = new MonitoringOverview();
    page.init();
    return page;
  }

  /** Changes the machine of this name on the backend and returns to the client. */
  private void onBackend(String displayName, java.util.function.Consumer<MonitoringMachine> change) {
    getBackend().activate();
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      if (machine.getDisplayName().equals(displayName)) {
        change.accept(machine);
      }
    }
    getClients(0).activate();
  }

  private static List<String> names(MonitoringOverview page, List<MonitoringMachine> machines) {
    List<String> names = new ArrayList<>();
    for (MonitoringMachine machine : machines) {
      names.add(page.getCardNameValue(machine));
    }
    return names;
  }

  @Test
  void listsTheSixMachinesInLineOrderAsCardsAndRows() {
    MonitoringOverview page = openOverview();

    assertEquals(LINE, names(page, page.getCardMachines()));
    for (MonitoringMachine machine : page.getRowMachines()) {
      assertEquals(machine.getDisplayName(), page.getRowNameValue(machine));
      assertSame(machine, page.getRowStateMachine(machine), "the row's badge shows its machine");
      assertSame(machine, page.getCardStateMachine(machine), "the card's badge shows its machine");
    }
    assertEquals(page.getCardMachines(), page.getRowMachines());
  }

  @Test
  void keepsItsListWhileTheMachinesStayTheSameSoThatNothingIsRebuilt() {
    MonitoringOverview page = openOverview();
    List<MonitoringMachine> cards = page.getCardMachines();

    onBackend("HighBay #1", m -> m.setState(MachineState.RUNNING));

    assertSame(cards, page.getCardMachines());
    assertEquals(MachineState.RUNNING, cards.get(5).getState(), "the listed object follows the backend");
  }

  @Test
  void opensAsCardsAndSwitchesToRowsAndBack() {
    MonitoringOverview page = openOverview();
    assertFalse(page.isListView());
    assertTrue(page.getCardsButtonDisabled(), "the shown layout cannot be chosen again");
    assertFalse(page.getRowsButtonDisabled());

    page.rowsButtonLeftClick(null);
    assertTrue(page.isListView());
    assertFalse(page.getCardsButtonDisabled());
    assertTrue(page.getRowsButtonDisabled());

    page.cardsButtonLeftClick(null);
    assertFalse(page.isListView());
  }

  @Test
  void anEntryOfEitherLayoutOpensTheDetailsOfItsMachineAndCloseClosesThem() {
    MonitoringOverview page = openOverview();
    assertFalse(page.isDetailsOpen());
    assertEquals(List.of(), page.getSelection());

    MonitoringMachine gripper = page.getCardMachines().get(1);
    page.cardEntryLeftClick(null, gripper);
    assertTrue(page.getDetailsDialogIsOpen());
    List<MonitoringMachine> selection = page.getSelection();
    assertEquals(List.of(gripper), selection);
    assertSame(gripper, page.getShownDetailsMachine(selection.get(0)));
    assertSame(selection, page.getSelection(), "unchanged choice, unchanged list");

    page.closeButtonLeftClick(null);
    assertFalse(page.isDetailsOpen());

    page.rowsButtonLeftClick(null);
    MonitoringMachine bay = page.getRowMachines().get(5);
    page.rowEntryLeftClick(null, bay);
    assertTrue(page.isDetailsOpen());
    assertEquals(List.of(bay), page.getSelection());
  }

  @Test
  void theDialogClosingItselfIsRemembered() {
    MonitoringOverview page = openOverview();
    page.cardEntryLeftClick(null, page.getCardMachines().get(0));

    page.setDetailsDialogIsOpen(false);

    assertFalse(page.isDetailsOpen());
  }
}
