package gui;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.GripperPosition;
import ftdt.HighBayTwin;
import ftdt.MachineData;
import ftdt.MachineState;
import ftdt.SimulatedTwin;
import ftdt.SimulationService;
import ftdt.SortingLineTwin;
import ftdt.VacuumGripperTwin;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeries;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataPoint;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MonitoringGUITest extends FtdtMockTestSetup {

  private static final LocalDateTime TIME = LocalDateTime.of(2025, 5, 2, 9, 5, 3);

  private long sortingLineId;
  private long gripperId;
  private long highBayId;

  MonitoringGUITest() {
    super(ClientSetup.of(1));
  }

  /** Creates the twins in an order that differs from the process order. */
  private void createTwins() {
    getBackend().activate();
    highBayId = FtdtManager.highBayTwinBuilder()
        .machineName("HighBay01").timestamp(TIME).build().orElseThrow().getGemId();
    FtdtManager.multiProcessingTwinBuilder()
        .machineName("MultiProcessing01").timestamp(TIME).build().orElseThrow();
    gripperId = FtdtManager.vacuumGripperTwinBuilder()
        .machineName("VacuumGripper01").timestamp(TIME).build().orElseThrow().getGemId();
    FtdtManager.conveyorBeltTwinBuilder()
        .machineName("ConveyorBelt01").timestamp(TIME).build().orElseThrow();
    FtdtManager.vacuumGripperTwinBuilder()
        .machineName("VacuumGripper02").timestamp(TIME).build().orElseThrow();
    sortingLineId = FtdtManager.sortingLineTwinBuilder()
        .machineName("SortingLine01").timestamp(TIME).build().orElseThrow().getGemId();
  }

  private void createSample(String machine, int second, boolean running) {
    FtdtManager.activitySampleBuilder()
        .machineName(machine).timestamp(TIME.plusSeconds(second)).running(running).build().orElseThrow();
  }

  private Monitoring openPage() {
    getClients(0).activate();
    Monitoring page = new Monitoring();
    page.init();
    return page;
  }

  private List<MachineData> cards(Monitoring page) {
    List<MachineData> cards = new ArrayList<>();
    for (MachineData twin : page.getIt1Iterable()) {
      cards.add(twin);
    }
    return cards;
  }

  private MachineData card(Monitoring page, String machine) {
    return cards(page).stream().filter(t -> t.getMachineName().equals(machine)).findFirst().orElseThrow();
  }

  private List<String> details(Monitoring page, String machine) {
    page.openDetails(machine).accept(null);
    List<String> lines = new ArrayList<>();
    for (String line : page.getIt4Iterable()) {
      lines.add(line);
    }
    return lines;
  }

  private static List<String> names(List<String> lines) {
    List<String> names = new ArrayList<>();
    for (String line : lines) {
      names.add(line.substring(0, line.indexOf(':')));
    }
    return names;
  }

  @Test
  void showsTheProductNameAndTheDataSource() {
    Monitoring page = openPage();

    assertEquals("FT-DT", page.getTitleValue());
    assertEquals("Live", page.getDataSourceValue());
  }

  @Test
  void showsSixCardsInProcessOrder() {
    createTwins();

    Monitoring page = openPage();

    List<String> machines = new ArrayList<>();
    for (MachineData twin : cards(page)) {
      machines.add(twin.getMachineName());
      assertEquals("IDLE", page.getMachineStateValue(twin));
    }
    assertEquals(
        List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
            "MultiProcessing01", "HighBay01"),
        machines);
  }

  @Test
  void aTwinChangedInTheBackendChangesItsCard() {
    createTwins();
    Monitoring page = openPage();
    assertEquals("rotation 0.0° · height 0 mm · forward 0 mm",
        page.getMachineSummaryValue(card(page, "VacuumGripper01")));

    getBackend().activate();
    VacuumGripperTwin gripper = FtdtManager.getVacuumGripperTwinSure(gripperId);
    gripper.setRotation((2690 / 61.2 * 360) % 360);
    gripper.setHeight(54);
    gripper.setForward(124);
    gripper.setState(MachineState.RUNNING);

    getClients(0).activate();
    MachineData shown = card(page, "VacuumGripper01");
    assertEquals("RUNNING", page.getMachineStateValue(shown));
    assertEquals("rotation 343.5° · height 54 mm · forward 124 mm", page.getMachineSummaryValue(shown));
  }

  @Test
  void summarisesEveryType() {
    createTwins();
    SortingLineTwin sorting = FtdtManager.getSortingLineTwinSure(sortingLineId);
    sorting.setColorPresent(Colour.RED);
    sorting.setEjectedToBranch(Branch.MIDDLE);
    HighBayTwin highBay = FtdtManager.getHighBayTwinSure(highBayId);
    highBay.setHorizontal(1200L);
    highBay.setCantileverUp(true);
    highBay.setConveyorForward(true);

    Monitoring page = openPage();

    assertEquals("conveyor off · colour RED · branch MIDDLE",
        page.getMachineSummaryValue(card(page, "SortingLine01")));
    assertEquals("forward off · conveyor off", page.getMachineSummaryValue(card(page, "ConveyorBelt01")));
    assertEquals("gripper NONE · nothing active",
        page.getMachineSummaryValue(card(page, "MultiProcessing01")));
    assertEquals("horizontal 1200 · height 0 · cantilever up, conveyor forward",
        page.getMachineSummaryValue(card(page, "HighBay01")));
  }

  @Test
  void clickingACardOpensItsDetails() {
    createTwins();
    Monitoring page = openPage();
    assertEquals(false, page.getDetailsDialogIsOpen());

    page.openDetails("HighBay01").accept(null);

    assertEquals(true, page.getDetailsDialogIsOpen());
    assertEquals("HighBay01", page.getDetailsPanelTitle());
  }

  @Test
  void detailsListEveryAttributeOfTable31() {
    createTwins();
    Monitoring page = openPage();

    assertEquals(List.of("state", "timestamp", "conveyorRunning", "colorPresent", "ejectedToBranch"),
        names(details(page, "SortingLine01")));
    for (String gripper : new String[] {"VacuumGripper01", "VacuumGripper02"}) {
      assertEquals(List.of("state", "timestamp", "rotation", "height", "forward"),
          names(details(page, gripper)));
    }
    assertEquals(List.of("state", "timestamp", "forward", "conveyorRunning"),
        names(details(page, "ConveyorBelt01")));
    assertEquals(List.of("state", "timestamp", "gripperPosition", "turntablePosVacuum", "turntablePosBelt",
        "turntablePosSaw", "sensOven", "ovenLight", "compressorOn"),
        names(details(page, "MultiProcessing01")));
    List<String> highBay = details(page, "HighBay01");
    assertEquals(List.of("state", "timestamp", "cantileverForward", "cantileverBackward", "cantileverUp",
        "cantileverDown", "conveyorForward", "conveyorBackward", "horizontal", "height"), names(highBay));
    assertEquals("state: IDLE", highBay.get(0));
    assertEquals("timestamp: 2025-05-02 09:05:03", highBay.get(1));
    assertEquals("cantileverUp: false", highBay.get(4));
    assertEquals("horizontal: 0", highBay.get(8));
  }

  @Test
  void openDetailsShowAChangedValue() {
    createTwins();
    Monitoring page = openPage();
    details(page, "HighBay01");

    getBackend().activate();
    FtdtManager.getHighBayTwinSure(highBayId).setHorizontal(77L);

    getClients(0).activate();
    List<String> lines = new ArrayList<>();
    for (String line : page.getIt4Iterable()) {
      lines.add(line);
    }
    assertTrue(lines.contains("horizontal: 77"), lines.toString());
  }

  private static List<TimeSeriesDataPoint> points(TimeSeriesData data) {
    List<TimeSeriesDataPoint> points = new ArrayList<>();
    for (TimeSeries series : data.getSeriesList()) {
      for (TimeSeriesDataPoint point : series.getDatapointsList()) {
        points.add(point);
      }
    }
    return points;
  }

  @Test
  void chartsTheNewest60SamplesAsOnesAndZeros() {
    createTwins();
    // 70 samples, running from the 41st on; another machine's samples in between
    for (int i = 0; i < 70; i++) {
      createSample("HighBay01", i, i >= 40);
      createSample("ConveyorBelt01", i, true);
    }
    Monitoring page = openPage();

    List<TimeSeriesDataPoint> points = points(page.getActivityChartData(card(page, "HighBay01")));

    assertEquals(60, points.size());
    assertEquals(TIME.plusSeconds(10), points.get(0).getTimestamp());
    assertEquals(TIME.plusSeconds(69), points.get(59).getTimestamp());
    assertEquals(0.0, points.get(29).getValue());
    assertEquals(1.0, points.get(30).getValue());
    assertEquals(1.0, points.get(59).getValue());
    assertTrue(points(page.getActivityChartData(card(page, "SortingLine01"))).isEmpty());
  }

  /** Six idle simulated twins, whose state names tell them apart. */
  private void createSimulatedTwins() {
    getBackend().activate();
    for (String machine : new String[] {"SortingLine01", "VacuumGripper02", "ConveyorBelt01",
        "VacuumGripper01", "MultiProcessing01", "HighBay01"}) {
      FtdtManager.simulatedTwinBuilder().machineName(machine).stateName("Waiting " + machine)
          .build().orElseThrow();
    }
  }

  private SimulatedTwin simulated(String machine) {
    getBackend().activate();
    return FtdtManager.getSimulatedTwinList().stream()
        .filter(t -> t.getMachineName().equals(machine)).findFirst().orElseThrow();
  }

  private void setRun(boolean active, long runId) {
    getBackend().activate();
    SimulationService service = FtdtManager.getSimulationService();
    service.setActiveRunId(runId);
    service.setRunActive(active);
    getClients(0).activate();
  }

  @Test
  void theSourceLabelFollowsTheRun() {
    setRun(false, 0);
    Monitoring page = openPage();
    assertEquals("Live", page.getDataSourceValue());

    setRun(true, 42);
    assertEquals("Simulation — run 42", page.getDataSourceValue());

    setRun(false, 0);
    assertEquals("Live", page.getDataSourceValue());
  }

  @Test
  void cardsAndSchematicFollowTheSimulatedTwinsDuringARun() {
    createTwins();
    createSimulatedTwins();
    setRun(false, 0);
    Monitoring page = openPage();

    setRun(true, 1);
    SimulatedTwin gripper = simulated("VacuumGripper01");
    gripper.setState(MachineState.RUNNING);
    gripper.setStateName("Conveyor");
    getClients(0).activate();

    MachineData card = card(page, "VacuumGripper01");
    assertEquals("RUNNING", page.getMachineStateValue(card));
    assertEquals("Conveyor", page.getMachineSummaryValue(card));
    assertEquals(MachineState.RUNNING, page.getSchematicVacuumGripper01State());
    assertEquals(MachineState.IDLE, page.getSchematicHighBay01State());

    simulated("VacuumGripper01").setState(MachineState.OVERHEATED);
    getClients(0).activate();
    assertEquals("OVERHEATED", page.getMachineStateValue(card(page, "VacuumGripper01")));
    assertEquals(MachineState.OVERHEATED, page.getSchematicVacuumGripper01State());

    setRun(false, 0);
    card = card(page, "VacuumGripper01");
    assertEquals("IDLE", page.getMachineStateValue(card));
    assertEquals("rotation 0.0° · height 0 mm · forward 0 mm", page.getMachineSummaryValue(card));
    assertEquals(MachineState.IDLE, page.getSchematicVacuumGripper01State());
  }

  @Test
  void liveTwinsAreNotShownDuringARun() {
    createTwins();
    createSimulatedTwins();
    setRun(true, 1);
    Monitoring page = openPage();

    getBackend().activate();
    FtdtManager.getHighBayTwinSure(highBayId).setState(MachineState.RUNNING);
    getClients(0).activate();

    assertEquals("IDLE", page.getMachineStateValue(card(page, "HighBay01")));
    assertEquals(MachineState.IDLE, page.getSchematicHighBay01State());
  }

  @Test
  void detailsDuringARunShowLiveAndSimulatedValues() {
    createTwins();
    createSimulatedTwins();
    setRun(true, 1);
    SimulatedTwin gripper = simulated("VacuumGripper01");
    gripper.setState(MachineState.OVERHEATED);
    gripper.setStateName("Highbay");
    gripper.setOverloadPercent(85);
    gripper.setOverheatingCounter(2);
    getClients(0).activate();
    Monitoring page = openPage();

    assertEquals(
        List.of("live", "state: IDLE", "timestamp: 2025-05-02 09:05:03", "rotation: 0.0°",
            "height: 0 mm", "forward: 0 mm", "simulation", "state: OVERHEATED", "stateName: Highbay",
            "overload: 85 % of HEAT_THRESHOLD", "overheatingCounter: 2"),
        details(page, "VacuumGripper01"));

    setRun(false, 0);
    assertEquals(List.of("state", "timestamp", "rotation", "height", "forward"),
        names(details(page, "VacuumGripper01")));
  }

  @Test
  void chartsShowTheSamplesOfTheShownKind() {
    createTwins();
    createSample("HighBay01", 0, false);
    createSample("HighBay01", 1, false);
    FtdtManager.activitySampleBuilder()
        .machineName("HighBay01").timestamp(TIME.plusSeconds(2)).running(true).simulated(true)
        .build().orElseThrow();
    setRun(false, 0);
    Monitoring page = openPage();
    assertEquals(2, points(page.getActivityChartData(card(page, "HighBay01"))).size());

    setRun(true, 1);
    List<TimeSeriesDataPoint> during = points(page.getActivityChartData(card(page, "HighBay01")));
    assertEquals(1, during.size());
    assertEquals(1.0, during.get(0).getValue());

    setRun(false, 0);
    assertEquals(2, points(page.getActivityChartData(card(page, "HighBay01"))).size());
  }

  @Test
  void aChartGetsNewDataOnlyWhenItsSamplesChange() {
    createTwins();
    createSample("HighBay01", 0, false);
    Monitoring page = openPage();
    TimeSeriesData first = page.getActivityChartData(card(page, "HighBay01"));
    assertSame(first, page.getActivityChartData(card(page, "HighBay01")));

    getBackend().activate();
    createSample("ConveyorBelt01", 1, true);
    getClients(0).activate();
    assertSame(first, page.getActivityChartData(card(page, "HighBay01")));

    getBackend().activate();
    createSample("HighBay01", 1, true);
    getClients(0).activate();
    TimeSeriesData second = page.getActivityChartData(card(page, "HighBay01"));
    assertNotSame(first, second);
    assertEquals(2, points(second).size());
    assertEquals(1.0, points(second).get(1).getValue());
  }
}
