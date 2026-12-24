package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.MachineState;
import ftdt.SimulatedTwin;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataPoint;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * The Monitoring page shows the simulated twins instead of the live ones while a run is active
 * and says which source it shows (SRS MON-5, MON-3).
 */
class MonitoringSimulationTest extends FtdtMockTestSetup {

  private static final List<String> ORDER = Arrays.asList(
      "SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01");

  MonitoringSimulationTest() {
    super(ClientSetup.of(1));
  }

  /** The six live twins (all IDLE) and the six simulated twins (all IDLE, initial names). */
  private void createTwins() {
    LocalDateTime now = LocalDateTime.now();
    FtdtManager.highBayTwinBuilder().machineName("HighBay01").timestamp(now).build().get();
    FtdtManager.multiProcessingTwinBuilder().machineName("MultiProcessing01").timestamp(now)
        .build().get();
    FtdtManager.vacuumGripperTwinBuilder().machineName("VacuumGripper01").timestamp(now)
        .build().get();
    FtdtManager.vacuumGripperTwinBuilder().machineName("VacuumGripper02").timestamp(now)
        .build().get();
    FtdtManager.conveyorBeltTwinBuilder().machineName("ConveyorBelt01").timestamp(now)
        .build().get();
    FtdtManager.sortingLineTwinBuilder().machineName("SortingLine01").timestamp(now)
        .build().get();
    for (String machine : ORDER) {
      FtdtManager.simulatedTwinBuilder().machineName(machine).state(MachineState.IDLE)
          .stateName("initial").heatLevel(0).overloadPercent(0).overheatingCounter(0)
          .build().get();
    }
  }

  private Monitoring openPage() {
    getBackend().activate();
    createTwins();
    FtdtManager.getSimulationService();
    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();
    Monitoring page = new Monitoring();
    page.init();
    page.setChartRefreshMillis(0);
    return page;
  }

  private void run(boolean active, long id) {
    getBackend().activate();
    FtdtManager.getSimulationService().setActiveRunId(id);
    FtdtManager.getSimulationService().setRunActive(active);
    getClients(0).activate();
  }

  private void simulated(String machine, MachineState state, String stateName, int heat,
      int overload, int counter) {
    getBackend().activate();
    for (SimulatedTwin t : FtdtManager.getSimulatedTwinList()) {
      if (t.getMachineName().equals(machine)) {
        t.setState(state);
        t.setStateName(stateName);
        t.setHeatLevel(heat);
        t.setOverloadPercent(overload);
        t.setOverheatingCounter(counter);
      }
    }
    getClients(0).activate();
  }

  private static List<Double> values(TimeSeriesData d) {
    List<Double> out = new ArrayList<>();
    assertEquals(1, d.getSeriesList().size());
    for (TimeSeriesDataPoint p : d.getSeriesList().get(0).getDatapointsList()) {
      out.add(p.getValue());
    }
    return out;
  }

  // ----------------------------------------------------------------- the label

  @Test
  void theSourceLabelSwitchesWithTheRun() {
    Monitoring page = openPage();
    assertEquals("Source: Live", page.getSourceLabel());
    assertFalse(page.isSimulationActive());
    run(true, 12);
    assertTrue(page.isSimulationActive());
    assertEquals("Source: Simulation — run 12", page.getSourceLabel());
    run(true, 13);
    assertEquals("Source: Simulation — run 13", page.getSourceLabel());
    run(false, 0);
    assertEquals("Source: Live", page.getSourceLabel());
  }

  // ----------------------------------------------------------------- cards and schematic

  @Test
  void theCardAndTheSchematicFollowTheSimulatedTwinWhileARunIsActive() {
    Monitoring page = openPage();
    simulated("VacuumGripper02", MachineState.RUNNING, "P2toP3", 0, 0, 0);
    simulated("HighBay01", MachineState.OVERHEATED, "StoringPacket", 0, 0, 1);
    // the live twins are all IDLE
    assertEquals("State: IDLE", page.getStateText("VacuumGripper02"));
    assertEquals(MachineState.IDLE, page.getVacuumGripper02State());

    run(true, 5);
    assertEquals("State: RUNNING — P2toP3", page.getStateText("VacuumGripper02"));
    assertEquals(MachineState.RUNNING, page.getVacuumGripper02State());
    assertEquals(MachineState.RUNNING, page.getMachineState("VacuumGripper02"));
    assertEquals("State: OVERHEATED — StoringPacket", page.getStateText("HighBay01"));
    assertEquals(MachineState.OVERHEATED, page.getHighBay01State());
    assertEquals(MachineState.IDLE, page.getSortingLine01State(), "simulated twin is idle");
  }

  @Test
  void theCardsFollowFurtherChangesOfTheSimulatedTwin() {
    Monitoring page = openPage();
    run(true, 5);
    assertEquals(MachineState.IDLE, page.getConveyorBelt01State());
    simulated("ConveyorBelt01", MachineState.RUNNING, "Running", 0, 0, 0);
    assertEquals(MachineState.RUNNING, page.getConveyorBelt01State());
    simulated("ConveyorBelt01", MachineState.IDLE, "WaitingOutgoing", 0, 0, 0);
    assertEquals(MachineState.IDLE, page.getConveyorBelt01State());
    assertEquals("State: IDLE — WaitingOutgoing", page.getStateText("ConveyorBelt01"));
  }

  @Test
  void theSummaryShowsHeatOverloadAndEventsDuringARun() {
    Monitoring page = openPage();
    simulated("VacuumGripper01", MachineState.RUNNING, "Conveyor", 12, 60, 1);
    run(true, 5);
    assertEquals("heat level 12, overload 60 %, overheating events 1",
        page.getSummaryText("VacuumGripper01"));
    run(false, 0);
    assertTrue(page.getSummaryText("VacuumGripper01").startsWith("rotation"),
        "the live summary again");
  }

  @Test
  void theLiveTwinsKeepUpdatingUnderneathAndShowAgainAfterTheRun() {
    Monitoring page = openPage();
    run(true, 5);
    getBackend().activate();
    FtdtManager.getHighBayTwinList().get(0).setState(MachineState.RUNNING);
    getClients(0).activate();
    assertEquals(MachineState.IDLE, page.getHighBay01State(), "the simulation is shown");
    run(false, 0);
    assertEquals(MachineState.RUNNING, page.getHighBay01State(), "the live twin is back");
    assertEquals("State: RUNNING", page.getStateText("HighBay01"));
  }

  @Test
  void withoutARunTheSimulatedTwinsAreIgnored() {
    Monitoring page = openPage();
    simulated("SortingLine01", MachineState.RUNNING, "Running", 3, 15, 0);
    assertEquals(MachineState.IDLE, page.getSortingLine01State());
    assertEquals("State: IDLE", page.getStateText("SortingLine01"));
  }

  @Test
  void aMachineWithoutASimulatedTwinFallsBackToTheLiveOne() {
    getBackend().activate();
    LocalDateTime now = LocalDateTime.now();
    FtdtManager.highBayTwinBuilder().machineName("HighBay01").timestamp(now).build().get();
    FtdtManager.getSimulationService().setRunActive(true);
    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();
    Monitoring page = new Monitoring();
    page.init();
    assertEquals(MachineState.IDLE, page.getHighBay01State());
    assertEquals("State: IDLE", page.getStateText("HighBay01"));
  }

  // ----------------------------------------------------------------- the chart

  private void liveSample(String machine, boolean running, LocalDateTime t) {
    getBackend().activate();
    FtdtManager.activitySampleBuilder().machineName(machine).timestamp(t).running(running)
        .build().get();
    getClients(0).activate();
  }

  private void simulatedSample(String machine, boolean running, LocalDateTime t) {
    getBackend().activate();
    FtdtManager.simulatedSampleBuilder().machineName(machine).timestamp(t).running(running)
        .build().get();
    getClients(0).activate();
  }

  @Test
  void theChartReadsTheSimulatedSamplesDuringARunAndTheLiveOnesOtherwise() {
    Monitoring page = openPage();
    LocalDateTime t = LocalDateTime.of(2026, 1, 1, 10, 0, 0);
    liveSample("HighBay01", true, t);
    liveSample("HighBay01", true, t.plusSeconds(1));
    liveSample("HighBay01", true, t.plusSeconds(2));
    liveSample("HighBay01", false, t.plusSeconds(3));
    simulatedSample("HighBay01", false, t);
    simulatedSample("HighBay01", true, t.plusSeconds(1));

    assertEquals(Arrays.asList(1.0, 1.0, 1.0, 0.0), values(page.getChartData("HighBay01")));
    run(true, 5);
    assertEquals(Arrays.asList(0.0, 1.0), values(page.getChartData("HighBay01")),
        "the simulated samples");
    simulatedSample("HighBay01", true, t.plusSeconds(2));
    assertEquals(Arrays.asList(0.0, 1.0, 1.0), values(page.getChartData("HighBay01")));
    run(false, 0);
    assertEquals(Arrays.asList(1.0, 1.0, 1.0, 0.0), values(page.getChartData("HighBay01")),
        "the live samples again");
  }

  @Test
  void onlyTheNewestSixtySimulatedSamplesAreDrawnAndOtherMachinesAreIgnored() {
    Monitoring page = openPage();
    run(true, 5);
    LocalDateTime t = LocalDateTime.of(2026, 1, 1, 10, 0, 0);
    for (int i = 0; i < 100; i++) {
      simulatedSample("HighBay01", i < 40, t.plusSeconds(i));
    }
    simulatedSample("SortingLine01", true, t);
    List<Double> v = values(page.getChartData("HighBay01"));
    assertEquals(60, v.size());
    for (Double d : v) {
      assertEquals(0.0, d);
    }
    assertEquals(Arrays.asList(1.0), values(page.getChartData("SortingLine01")));
  }

  // ----------------------------------------------------------------- the details

  @Test
  void duringARunTheDetailsLabelTheLiveAttributesAndShowTheSimulation() {
    Monitoring page = openPage();
    simulated("VacuumGripper01", MachineState.OVERHEATED, "Conveyor", 21, 105, 1);
    run(true, 5);
    page.openDetails("VacuumGripper01").accept(null);
    List<String> lines = page.getDetailLines();
    assertTrue(lines.contains("live · state: IDLE"), lines.toString());
    assertTrue(lines.contains("live · rotation: 0.0"), lines.toString());
    assertTrue(lines.contains("live · height: 0"), lines.toString());
    assertTrue(lines.contains("simulation · state: OVERHEATED"), lines.toString());
    assertTrue(lines.contains("simulation · stateName: Conveyor"), lines.toString());
    assertTrue(lines.contains("simulation · overload: 105 % of the overheating threshold"),
        lines.toString());
    assertTrue(lines.contains("simulation · overheatingCounter: 1"), lines.toString());
    for (String line : lines) {
      assertTrue(line.startsWith("live · ") || line.startsWith("simulation · "), line);
    }
  }

  @Test
  void withoutARunTheDetailsShowTheLiveAttributesOnly() {
    Monitoring page = openPage();
    simulated("VacuumGripper01", MachineState.OVERHEATED, "Conveyor", 21, 105, 1);
    page.openDetails("VacuumGripper01").accept(null);
    List<String> lines = page.getDetailLines();
    assertTrue(lines.contains("state: IDLE"), lines.toString());
    for (String line : lines) {
      assertFalse(line.contains("simulation"), line);
      assertFalse(line.startsWith("live"), line);
    }
  }

  @Test
  void theDetailsOfAnOpenDialogFollowTheStartAndTheEndOfARun() {
    Monitoring page = openPage();
    page.openDetails("HighBay01").accept(null);
    assertTrue(page.getDetailLines().contains("state: IDLE"));
    run(true, 5);
    assertTrue(page.getDetailLines().contains("live · state: IDLE"));
    run(false, 0);
    assertTrue(page.getDetailLines().contains("state: IDLE"));
  }
}
