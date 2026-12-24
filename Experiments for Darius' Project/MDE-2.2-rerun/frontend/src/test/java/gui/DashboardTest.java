/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DtpsManager;
import dtps.DtpsServerApplication;
import dtps.GlobalStats;
import dtps.MachineState;
import dtps.MonitoringMachine;
import dtps.machines.MachineConfiguration;
import dtps.machines.MachineRegistry;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.dashboard.Dashboard;
import gui.dashboard.DashboardMachine;
import gui.dashboard.StatisticsPanel;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class DashboardTest extends DtpsMockTestSetup {

  DashboardTest() {
    super(ClientSetup.of(1));
  }

  private static void start() {
    DtpsServerApplication.createInitialGlobalStats();
    MachineRegistry.register(MachineConfiguration.load("classpath:machines.json"), new Random(7));
  }

  private static List<String> names(List<MonitoringMachine> machines) {
    List<String> names = new ArrayList<>();
    for (MonitoringMachine machine : machines) {
      names.add(machine.getDisplayName());
    }
    return names;
  }

  /** The panel for the client's instance of the global statistics. */
  private StatisticsPanel panel() {
    getClients(0).activate();
    StatisticsPanel panel = new StatisticsPanel();
    panel.setStats(DtpsManager.getGlobalStatsList().get(0));
    panel.init();
    return panel;
  }

  private GlobalStats backendStats() {
    getBackend().activate();
    return DtpsManager.getGlobalStatsList().get(0);
  }

  @Test
  void showsNotAvailableAndZeroTotalsAfterStart() {
    getBackend().activate();
    start();

    StatisticsPanel panel = panel();

    assertEquals("N/A", panel.getUnknownValueValue());
    assertTrue(panel.isUnknown(panel.getStats().getHealthScore()));
    assertFalse(panel.isGood(panel.getStats().getHealthScore()) || panel.isFair(panel.getStats().getHealthScore())
        || panel.isPoor(panel.getStats().getHealthScore()));
    assertEquals("0.00 g", panel.getCo2ValueValue());
    assertEquals("0.00 kWh", panel.getEnergyValueValue());
  }

  @Test
  void showsTheScoreInItsBand() {
    getBackend().activate();
    start();
    backendStats().setHealthScore(80);
    StatisticsPanel good = panel();
    assertEquals("80 %", good.getGoodValueValue());
    assertTrue(good.isGood(good.getStats().getHealthScore()));

    backendStats().setHealthScore(79);
    StatisticsPanel fair = panel();
    assertEquals("79 %", fair.getFairValueValue());
    assertTrue(fair.isFair(fair.getStats().getHealthScore()));
    assertFalse(fair.isGood(fair.getStats().getHealthScore()));

    backendStats().setHealthScore(49);
    StatisticsPanel poor = panel();
    assertEquals("49 %", poor.getPoorValueValue());
    assertTrue(poor.isPoor(poor.getStats().getHealthScore()));
    assertFalse(poor.isFair(poor.getStats().getHealthScore()));
  }

  @Test
  void showsTheTotalsWithTwoDecimals() {
    getBackend().activate();
    start();
    backendStats().setTotalCo2Emissions(41_000.0);
    backendStats().setTotalEnergyConsumption(109.21);

    StatisticsPanel panel = panel();

    assertEquals("41000.00 g", panel.getCo2ValueValue());
    assertEquals("109.21 kWh", panel.getEnergyValueValue());
  }

  @Test
  void listsTheStripInLineOrderAndPreviewsTheFirstThreeRegistered() {
    getBackend().activate();
    start();
    getClients(0).activate();
    Dashboard dashboard = new Dashboard();
    dashboard.init();

    assertEquals(1, dashboard.getStats().size());
    assertEquals(List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2",
        "MultiProcessingwithOven #1", "HighBay #1"), names(dashboard.inLineOrder(dashboard.getMachines())));
    assertEquals(List.of("ConveyorBelt #1", "HighBay #1", "MultiProcessingwithOven #1"),
        names(dashboard.previewOf(dashboard.getMachines())));
    assertEquals("/gui/monitoring/MonitoringOverview", dashboard.getOverviewLinkTarget());
  }

  @Test
  void marksOnlyARunningMachineAsActive() {
    getBackend().activate();
    start();
    getClients(0).activate();
    DashboardMachine entry = new DashboardMachine();
    entry.setMachine(DtpsManager.getMonitoringMachineList().get(0));
    entry.init();

    for (MachineState state : MachineState.values()) {
      assertEquals(state == MachineState.RUNNING, entry.isActive(state), state.name());
    }
  }
}
