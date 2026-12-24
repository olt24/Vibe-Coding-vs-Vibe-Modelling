/* (c) https://github.com/MontiCore/monticore */

package gui.dashboard;

import dtps.DtpsManager;
import dtps.DtpsServerApplication;
import dtps.GlobalStats;
import dtps.MachineState;
import dtps.MonitoringMachine;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * The dashboard as a simulated client sees it, following changes made on the backend.
 * Angular is not involved: colours, link and redrawing are checked in a browser.
 */
class DashboardTest extends DtpsMockTestSetup {

  DashboardTest() {
    super(ClientSetup.of(1));
  }

  /** The data the server creates at its start: the statistics and the configured machines. */
  private static final class StartedServer extends DtpsServerApplication {
    void create() {
      initEntities();
    }
  }

  /** The data as the backend has it after a start, and the dashboard on the client. */
  private Dashboard openDashboard() {
    getBackend().activate();
    new StartedServer().create();
    getClients(0).activate();
    Dashboard page = new Dashboard();
    page.init();
    return page;
  }

  private void statsOnBackend(Consumer<GlobalStats> change) {
    getBackend().activate();
    change.accept(DtpsManager.getGlobalStatsList().get(0));
    getClients(0).activate();
  }

  private void machineOnBackend(String displayName, Consumer<MonitoringMachine> change) {
    getBackend().activate();
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      if (machine.getDisplayName().equals(displayName)) {
        change.accept(machine);
      }
    }
    getClients(0).activate();
  }

  /** The band badges whose guards hold, as the view nests them: at most one is drawn. */
  private static List<String> shownBands(Dashboard page) {
    List<String> shown = new ArrayList<>();
    if (page.isHealthGood()) {
      shown.add(page.getBandGoodValue());
    } else if (page.isHealthFair()) {
      shown.add(page.getBandFairValue());
    } else if (page.isHealthPoor()) {
      shown.add(page.getBandPoorValue());
    }
    return shown;
  }

  @Test
  void showsNotAvailableAndNoBandWhileTheScoreIsUnknown() {
    Dashboard page = openDashboard();

    assertEquals("N/A", page.getHealthValueValue());
    assertEquals(List.of(), shownBands(page));
    assertFalse(page.isHealthGood() || page.isHealthFair() || page.isHealthPoor());
  }

  @Test
  void showsThePercentageInOneOfThreeBandsAndFollowsTheScore() {
    Dashboard page = openDashboard();
    int[] scores = {100, 80, 79, 50, 49, 0};
    String[] bands = {"Good", "Good", "Fair", "Fair", "Poor", "Poor"};

    for (int i = 0; i < scores.length; i++) {
      int score = scores[i];
      statsOnBackend(stats -> stats.setHealthScore(score));

      assertEquals(score + " %", page.getHealthValueValue());
      assertEquals(List.of(bands[i]), shownBands(page), "score " + score);
      long guards = List.of(page.isHealthGood(), page.isHealthFair(), page.isHealthPoor()).stream()
          .filter(holds -> holds).count();
      assertEquals(1, guards, "exactly one band for " + score);
    }
    statsOnBackend(stats -> stats.setHealthScore(-1));
    assertEquals("N/A", page.getHealthValueValue());
    assertEquals(List.of(), shownBands(page));
  }

  @Test
  void showsBothTotalsWithTwoDecimalsAndFollowsThem() {
    Dashboard page = openDashboard();
    assertEquals("0.00 g", page.getCo2ValueValue());
    assertEquals("0.00 kWh", page.getEnergyValueValue());

    statsOnBackend(stats -> {
      stats.setTotalCo2Emissions(41000.0);
      stats.setTotalEnergyConsumption(109.21000000000001);
    });
    assertEquals("41000.00 g", page.getCo2ValueValue());
    assertEquals("109.21 kWh", page.getEnergyValueValue());

    statsOnBackend(stats -> stats.setTotalCo2Emissions(123456789012.345));
    assertEquals("123456789012.35 g", page.getCo2ValueValue());
  }

  @Test
  void showsNoTotalsAndNoBandBeforeTheStatisticsAreLoaded() {
    Dashboard page = new Dashboard();
    page.setStats(new ArrayList<>());

    assertEquals("N/A", page.getHealthText());
    assertEquals("", page.getCo2Text());
    assertEquals("", page.getEnergyText());
    assertEquals(List.of(), shownBands(page));
  }

  @Test
  void theStripListsTheMachinesInLineOrderWithTheirState() {
    Dashboard page = openDashboard();
    List<MonitoringMachine> strip = page.getStripMachines();

    assertEquals(List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2",
        "MultiProcessingwithOven #1", "HighBay #1"), strip.stream().map(page::getStripNameValue).toList());
    for (MonitoringMachine machine : strip) {
      assertSame(machine, page.getStripStateMachine(machine));
    }
    assertSame(strip, page.getStripMachines(), "unchanged machines, unchanged list");
  }

  @Test
  void onlyARunningMachineIsMarkedActive() {
    Dashboard page = openDashboard();
    MonitoringMachine bay = page.getStripMachines().get(5);

    for (MachineState state : MachineState.values()) {
      machineOnBackend("HighBay #1", machine -> machine.setState(state));

      assertEquals(state == MachineState.RUNNING, page.isActive(bay), state.name());
    }
    assertEquals("Active", page.getActiveMarkValue(bay));
  }

  @Test
  void aStripEntryOpensTheDetailsOfItsMachineAndCloseClosesThem() {
    Dashboard page = openDashboard();
    assertFalse(page.isDetailsOpen());
    assertEquals(List.of(), page.getSelection());

    MonitoringMachine bay = page.getStripMachines().get(5);
    page.stripEntryLeftClick(null, bay);

    assertTrue(page.getDetailsDialogIsOpen());
    List<MonitoringMachine> selection = page.getSelection();
    assertEquals(List.of(bay), selection);
    assertSame(bay, page.getShownDetailsMachine(selection.get(0)));

    page.closeButtonLeftClick(null);
    assertFalse(page.isDetailsOpen());
    page.stripEntryLeftClick(null, bay);
    page.setDetailsDialogIsOpen(false);
    assertFalse(page.isDetailsOpen(), "the dialog closing itself is remembered");
  }

  @Test
  void thePreviewShowsTheFirstThreeInRegistrationOrderAndLinksToTheOverview() {
    Dashboard page = openDashboard();
    List<MonitoringMachine> preview = page.getPreviewMachines();

    assertEquals(List.of("ConveyorBelt #1", "HighBay #1", "MultiProcessingwithOven #1"),
        preview.stream().map(page::getPreviewNameValue).toList());
    for (MonitoringMachine machine : preview) {
      assertSame(machine, page.getPreviewStateMachine(machine));
    }
    machineOnBackend("HighBay #1", machine -> machine.setState(MachineState.ERROR));
    assertSame(preview, page.getPreviewMachines(), "unchanged order, unchanged list");
    assertEquals(MachineState.ERROR, preview.get(1).getState());
    assertEquals("/gui/monitoring/MonitoringOverview", page.getOverviewLinkTarget());
  }
}
