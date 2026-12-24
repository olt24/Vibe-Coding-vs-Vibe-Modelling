package gui;

import dtps.DtpsManager;
import dtps.GlobalStats;
import dtps.GlobalStatsInitializer;
import dtps.MachineState;
import dtps.MonitoringMachine;
import dtps.machines.MachineConfig;
import dtps.machines.MachineRegistry;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.dashboard.Dashboard;
import gui.dashboard.MetricsPanel;
import gui.logic.DashboardFormat;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class DashboardTest extends DtpsMockTestSetup {

  DashboardTest() {
    super(ClientSetup.of(1));
  }

  private Dashboard openDashboard() {
    getBackend().activate();
    GlobalStatsInitializer.createIfAbsent();
    MachineRegistry.registerIfAbsent(MachineConfig.load("classpath:machines.json"), new Random(1));
    getClients(0).activate();
    Dashboard page = new Dashboard();
    page.init();
    return page;
  }

  private static List<String> names(Dashboard page, List<MonitoringMachine> machines) {
    return machines.stream().map(page::getName).toList();
  }

  private static String band(MetricsPanel panel, GlobalStats stats) {
    return (panel.isUnknownHealth(stats) ? "unknown " : "") + (panel.isHighHealth(stats) ? "high " : "")
        + (panel.isMiddleHealth(stats) ? "middle " : "") + (panel.isLowHealth(stats) ? "low " : "")
        + panel.getHealthText(stats);
  }

  @Test
  void showsNotAvailableAndTheBandsOfTheHealthScore() {
    GlobalStats stats = openDashboard().getMetrics().get(0);
    MetricsPanel panel = new MetricsPanel();

    assertEquals("unknown N/A", band(panel, stats));
    String[][] expected = {{"100", "high 100 %"}, {"80", "high 80 %"}, {"79", "middle 79 %"},
        {"50", "middle 50 %"}, {"49", "low 49 %"}, {"0", "low 0 %"}};
    for (String[] value : expected) {
      stats.setHealthScore(Integer.parseInt(value[0]));
      assertEquals(value[1], band(panel, stats));
    }
  }

  @Test
  void showsTheTotalsWithTwoDecimals() {
    GlobalStats stats = openDashboard().getMetrics().get(0);
    MetricsPanel panel = new MetricsPanel();
    assertEquals("0.00 g", panel.getCo2Text(stats));
    assertEquals("0.00 kWh", panel.getEnergyText(stats));

    stats.setTotalCo2Emissions(41_000.000000001);
    stats.setTotalEnergyConsumption(109.20999999999);

    assertEquals("41000.00 g", panel.getCo2Text(stats));
    assertEquals("109.21 kWh", panel.getEnergyText(stats));
  }

  @Test
  void previewsTheFirstThreeMachinesInRegistrationOrder() {
    Dashboard page = openDashboard();

    assertEquals(List.of("ConveyorBelt #1", "HighBay #1", "MultiProcessingwithOven #1"),
        names(page, page.getPreviewMachines(page.getMachines())));
    assertTrue(DashboardFormat.preview(null).isEmpty());
  }

  @Test
  void showsTheStripInLineOrderAndMarksRunningMachines() {
    Dashboard page = openDashboard();
    getBackend().activate();
    MachineRegistry.inLineOrder().get(2).setState(MachineState.RUNNING);
    MachineRegistry.inLineOrder().get(3).setState(MachineState.INITIALIZED_ACTIVE);
    getClients(0).activate();

    List<MonitoringMachine> strip = page.getStripMachines(page.getMachines());

    assertEquals(List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2",
        "MultiProcessingwithOven #1", "HighBay #1"), names(page, strip));
    assertEquals(List.of("ConveyorBelt #1"), names(page, strip.stream().filter(page::isActive).toList()));
    assertEquals("INITIALIZED_ACTIVE", page.getStateName(strip.get(3)));
  }

  @Test
  void selectingAStripEntryOpensItsDetails() {
    Dashboard page = openDashboard();
    assertTrue(page.getSelectedMachines(page.getMachines(), page.getSelectedId()).isEmpty());

    page.openDetails(page.getStripMachines(page.getMachines()).get(5)).accept(null);

    assertTrue(page.isDetailsOpen());
    assertEquals(List.of("HighBay #1"),
        names(page, page.getSelectedMachines(page.getMachines(), page.getSelectedId())));
    assertEquals(1, DtpsManager.getGlobalStatsList().size());
  }
}
