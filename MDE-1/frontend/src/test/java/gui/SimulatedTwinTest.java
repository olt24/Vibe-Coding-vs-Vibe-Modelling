package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.ActivitySample;
import ftdt.ConveyorBeltTwin;
import ftdt.FtdtManager;
import ftdt.HighBayTwin;
import ftdt.MachineState;
import ftdt.MultiProcessingTwin;
import ftdt.SimulatedActivitySample;
import ftdt.SimulatedTwin;
import ftdt.SimulationService;
import ftdt.SortingLineTwin;
import ftdt.VacuumGripperTwin;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * The monitoring page with simulated twins (SRS MON-5, MON-3): the data source label, the state of
 * the cards and the schematic, the details and the chart follow the simulated twins while a run is
 * active and the live twins otherwise.
 *
 * <p>The mock transport cannot load a singleton, so the page gets the backend's instance.
 */
class SimulatedTwinTest extends FtdtMockTestSetup {

  private static final String[] ORDER = {"SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"};

  SimulatedTwinTest() {
    super(ClientSetup.of(1));
  }

  private SortingLineTwin sorting;
  private VacuumGripperTwin gripper1;
  private VacuumGripperTwin gripper2;
  private ConveyorBeltTwin belt;
  private MultiProcessingTwin multi;
  private HighBayTwin highBay;
  private SimulationService service;
  private final List<SimulatedTwin> simulated = new ArrayList<>();

  /** Six live twins (IDLE) and six simulated twins (IDLE) in the backend context. */
  @BeforeEach
  void createTwins() {
    getBackend().activate();
    LocalDateTime now = LocalDateTime.now();
    highBay = FtdtManager.highBayTwinBuilder().machineName("HighBay01")
        .state(MachineState.IDLE).timestamp(now).build().get();
    multi = FtdtManager.multiProcessingTwinBuilder().machineName("MultiProcessing01")
        .state(MachineState.IDLE).timestamp(now).build().get();
    gripper1 = FtdtManager.vacuumGripperTwinBuilder().machineName("VacuumGripper01")
        .state(MachineState.IDLE).timestamp(now).build().get();
    belt = FtdtManager.conveyorBeltTwinBuilder().machineName("ConveyorBelt01")
        .state(MachineState.IDLE).timestamp(now).build().get();
    gripper2 = FtdtManager.vacuumGripperTwinBuilder().machineName("VacuumGripper02")
        .state(MachineState.IDLE).timestamp(now).build().get();
    sorting = FtdtManager.sortingLineTwinBuilder().machineName("SortingLine01")
        .state(MachineState.IDLE).timestamp(now).build().get();
    for (String name : ORDER) {
      simulated.add(FtdtManager.simulatedTwinBuilder().machineName(name)
          .state(MachineState.IDLE).stateName("Waiting").heatLevel(0).overloadPercent(0)
          .overheatingCounter(0).build().get());
    }
    service = FtdtManager.getSimulationService();
  }

  private SimulatedTwin simulatedOf(String machine) {
    for (SimulatedTwin twin : simulated) {
      if (machine.equals(twin.getMachineName())) {
        return twin;
      }
    }
    throw new IllegalArgumentException(machine);
  }

  private Monitoring page() {
    getClients(0).activate();
    Monitoring page = new Monitoring();
    page.setSimulationService(service);
    page.init();
    return page;
  }

  private String card(Monitoring p, String machine) {
    return p.cardStateInfo(machine, p.getSortingLineTwins(), p.getVacuumGripperTwins(),
        p.getConveyorBeltTwins(), p.getMultiProcessingTwins(), p.getHighBayTwins(),
        p.getSimulatedTwins(), p.getSimulationService());
  }

  private String summary(Monitoring p, String machine) {
    return p.cardSummaryInfo(machine, p.getSortingLineTwins(), p.getVacuumGripperTwins(),
        p.getConveyorBeltTwins(), p.getMultiProcessingTwins(), p.getHighBayTwins(),
        p.getSimulatedTwins(), p.getSimulationService());
  }

  private List<String> rows(Monitoring p, String machine) {
    return p.detailRowsInfo(machine, p.getSortingLineTwins(), p.getVacuumGripperTwins(),
        p.getConveyorBeltTwins(), p.getMultiProcessingTwins(), p.getHighBayTwins(),
        p.getSimulatedTwins(), p.getSimulationService());
  }

  private MachineState shown(Monitoring p, String which) {
    switch (which) {
      case "sorting":
        return p.sortingLine01Shown(p.getSortingLineTwins(), p.getVacuumGripperTwins(),
            p.getConveyorBeltTwins(), p.getMultiProcessingTwins(), p.getHighBayTwins(),
            p.getSimulatedTwins(), p.getSimulationService());
      case "gripper2":
        return p.vacuumGripper02Shown(p.getSortingLineTwins(), p.getVacuumGripperTwins(),
            p.getConveyorBeltTwins(), p.getMultiProcessingTwins(), p.getHighBayTwins(),
            p.getSimulatedTwins(), p.getSimulationService());
      default:
        return p.highBay01Shown(p.getSortingLineTwins(), p.getVacuumGripperTwins(),
            p.getConveyorBeltTwins(), p.getMultiProcessingTwins(), p.getHighBayTwins(),
            p.getSimulatedTwins(), p.getSimulationService());
    }
  }

  // --- the label --------------------------------------------------------------------------

  @Test
  void theLabelSwitchesBetweenLiveAndTheRunWhenRunActiveToggles() {
    Monitoring p = page();
    assertEquals("Live", p.sourceInfo(p.getSimulationService()));

    getBackend().activate();
    service.setActiveRunId(42L);
    service.setRunActive(true);
    getClients(0).activate();
    assertEquals("Simulation — run 42", p.sourceInfo(p.getSimulationService()));

    getBackend().activate();
    service.setRunActive(false);
    service.setActiveRunId(0L);
    getClients(0).activate();
    assertEquals("Live", p.sourceInfo(p.getSimulationService()));
  }

  // --- cards, schematic, details ----------------------------------------------------------

  @Test
  void theCardStateFollowsTheSimulatedTwinWhileARunIsActive() {
    Monitoring p = page();
    getBackend().activate();
    sorting.setState(MachineState.IDLE);
    SimulatedTwin twin = simulatedOf("SortingLine01");
    twin.setState(MachineState.RUNNING);
    twin.setStateName("Sorting");
    twin.setOverloadPercent(105);
    twin.setOverheatingCounter(1);

    getClients(0).activate();
    assertEquals("State: IDLE", card(p, "SortingLine01"));
    assertEquals("conveyor off, colour NONE, branch NONE", summary(p, "SortingLine01"));
    assertEquals(MachineState.IDLE, shown(p, "sorting"));

    getBackend().activate();
    service.setActiveRunId(7L);
    service.setRunActive(true);

    getClients(0).activate();
    assertEquals("State: RUNNING (Sorting)", card(p, "SortingLine01"));
    assertEquals("overload 105 %, overheating counter 1", summary(p, "SortingLine01"));
    assertEquals(MachineState.RUNNING, shown(p, "sorting"));
    assertEquals("State: IDLE (Waiting)", card(p, "HighBay01"));

    getBackend().activate();
    service.setRunActive(false);
    getClients(0).activate();
    assertEquals("State: IDLE", card(p, "SortingLine01"));
    assertEquals(MachineState.IDLE, shown(p, "sorting"));
  }

  @Test
  void theSchematicShowsTheSimulatedStateOfEveryMachineInsteadOfTheLiveOne() {
    Monitoring p = page();
    getBackend().activate();
    gripper2.setState(MachineState.RUNNING); // live
    simulatedOf("VacuumGripper02").setState(MachineState.IDLE);
    simulatedOf("HighBay01").setState(MachineState.OVERHEATED);
    service.setRunActive(true);

    getClients(0).activate();
    assertEquals(MachineState.IDLE, shown(p, "gripper2"));
    assertEquals(MachineState.OVERHEATED, shown(p, "highbay"));

    getBackend().activate();
    service.setRunActive(false);
    getClients(0).activate();
    assertEquals(MachineState.RUNNING, shown(p, "gripper2"));
    assertEquals(MachineState.IDLE, shown(p, "highbay"));
  }

  @Test
  void theDetailsLabelLiveAndSimulationRowsDuringARun() {
    Monitoring p = page();
    getBackend().activate();
    SimulatedTwin twin = simulatedOf("VacuumGripper01");
    twin.setState(MachineState.OVERHEATED);
    twin.setStateName("Overheated");
    twin.setOverloadPercent(105);
    twin.setOverheatingCounter(1);

    getClients(0).activate();
    List<String> idle = rows(p, "VacuumGripper01");
    assertTrue(idle.contains("machineName: VacuumGripper01"));
    for (String row : idle) {
      assertFalse(row.startsWith("live ") || row.startsWith("simulation "), row);
    }

    getBackend().activate();
    service.setRunActive(true);
    getClients(0).activate();
    List<String> during = rows(p, "VacuumGripper01");
    assertTrue(during.contains("live machineName: VacuumGripper01"), during.toString());
    assertTrue(during.contains("live rotation: 0.0"), during.toString());
    assertTrue(during.contains("simulation state: OVERHEATED"));
    assertTrue(during.contains("simulation stateName: Overheated"));
    assertTrue(during.contains("simulation overload: 105 % of HEAT_THRESHOLD"));
    assertTrue(during.contains("simulation overheatingCounter: 1"));
  }

  // --- the chart --------------------------------------------------------------------------

  private SimulatedActivitySample sample(String machine, boolean running) {
    return FtdtManager.simulatedActivitySampleBuilder().machineName(machine)
        .timestamp(LocalDateTime.now()).running(running).build().get();
  }

  @Test
  void theChartUsesTheSimulatedSamplesWhileARunIsActive() {
    getBackend().activate();
    sample("HighBay01", true);
    sample("HighBay01", false);
    sample("HighBay01", true);
    FtdtManager.activitySampleBuilder().machineName("HighBay01").timestamp(LocalDateTime.now())
        .running(false).build().get();
    Monitoring p = page();

    TimeSeriesData live = p.chartInfo("HighBay01", p.getActivitySamples(),
        p.getSimulatedSamples(), p.getSimulationService());
    assertEquals(1, live.getSeriesList().get(0).getDatapointsList().size());

    getBackend().activate();
    service.setRunActive(true);
    getClients(0).activate();
    TimeSeriesData during = p.chartInfo("HighBay01", p.getActivitySamples(),
        p.getSimulatedSamples(), p.getSimulationService());
    assertEquals(3, during.getSeriesList().get(0).getDatapointsList().size());
    assertEquals(1.0, during.getSeriesList().get(0).getDatapointsList().get(0).getValue());
    assertEquals(0.0, during.getSeriesList().get(0).getDatapointsList().get(1).getValue());
    assertSame(during, p.chartInfo("HighBay01", p.getActivitySamples(),
        p.getSimulatedSamples(), p.getSimulationService()), "same pattern, same chart object");

    getBackend().activate();
    sample("HighBay01", true);
    sample("HighBay01", true);
    getClients(0).activate();
    TimeSeriesData more = p.chartInfo("HighBay01", p.getActivitySamples(),
        p.getSimulatedSamples(), p.getSimulationService());
    assertNotSame(during, more);
    assertEquals(5, more.getSeriesList().get(0).getDatapointsList().size());
  }

  // --- the plain logic --------------------------------------------------------------------

  @Test
  void theTextsAndTheSampleSelectionOfTheLogic() {
    assertEquals("RUNNING (Welding)", SimulatedTwinLogic.stateText("RUNNING", "Welding"));
    assertEquals("IDLE", SimulatedTwinLogic.stateText("IDLE", ""));
    assertEquals("IDLE", SimulatedTwinLogic.stateText("IDLE", null));
    assertEquals("overload 0 %, overheating counter 0", SimulatedTwinLogic.summaryText(0, 0));
    getBackend().activate();
    List<SimulatedActivitySample> list = new ArrayList<>();
    for (int i = 0; i < 70; i++) {
      list.add(sample(i % 2 == 0 ? "HighBay01" : "SortingLine01", i % 4 == 0));
    }
    assertEquals(35, SimulatedTwinLogic.newest("HighBay01", list, 60).size());
    assertEquals(10, SimulatedTwinLogic.newest("HighBay01", list, 10).size());
    assertEquals(0, SimulatedTwinLogic.newest("Nope", list, 60).size());
    assertEquals(0, SimulatedTwinLogic.newest(null, list, 60).size());
    assertEquals(35, SimulatedTwinLogic.pattern("HighBay01", list).length());
    List<SimulatedActivitySample> small = new ArrayList<>();
    small.add(list.get(0));
    assertEquals(2, SimulatedTwinLogic.withAdded(small, list.get(2)).size());
    assertEquals(1, SimulatedTwinLogic.withAdded(small, list.get(0)).size(), "no duplicate");
    assertEquals(0, SimulatedTwinLogic.without(small, list.get(0).getGemId()).size());
    assertEquals(1, small.size(), "the given list is not changed");
  }

  @Test
  void theLiveSamplesAreNotTouchedByTheSimulatedOnes() {
    getBackend().activate();
    ActivitySample liveSample = FtdtManager.activitySampleBuilder().machineName("HighBay01")
        .timestamp(LocalDateTime.now()).running(true).build().get();
    sample("HighBay01", false);
    Monitoring p = page();
    assertEquals(1, p.getActivitySamples().size());
    assertEquals(liveSample.getGemId(), p.getActivitySamples().get(0).getGemId());
    assertEquals(1, p.getSimulatedSamples().size());
  }
}
