package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.GripperPosition;
import ftdt.MachineState;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

class MonitoringTest extends FtdtMockTestSetup {

  private static final List<String> ORDER = Arrays.asList(
      "SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01");

  MonitoringTest() {
    super(ClientSetup.of(1));
  }

  /** Creates the six live twins in the backend context, in a scrambled order. */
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
  }

  /**
   * The page loads the run control singleton for the banner; the mock only gives a client its
   * singleton while a dummy provider is set (see SimulationPageTest).
   */
  private static void initWithSingleton(Monitoring page) {
    ftdt.MockSingletons.loadSimulationServiceForClient();
    page.init();
  }

  private Monitoring openPage() {
    getClients(0).activate();
    Monitoring page = new Monitoring();
    initWithSingleton(page);
    page.setChartRefreshMillis(0); // tests expect every change at once; the browser throttles
    return page;
  }

  @Test
  void sixCardsInProcessOrder() {
    getBackend().activate();
    createTwins();
    Monitoring page = openPage();
    assertEquals(ORDER, page.getMachineNames());
  }

  @Test
  void stateTextShowsIdleAndRunning() {
    getBackend().activate();
    createTwins();
    FtdtManager.getHighBayTwinList().get(0).setState(MachineState.RUNNING);
    Monitoring page = openPage();
    assertEquals("State: IDLE", page.getStateText("SortingLine01"));
    assertEquals("State: RUNNING", page.getStateText("HighBay01"));
  }

  @Test
  void summaryOfAVacuumGripper() {
    getBackend().activate();
    createTwins();
    for (ftdt.VacuumGripperTwin t : FtdtManager.getVacuumGripperTwinList()) {
      if ("VacuumGripper02".equals(t.getMachineName())) {
        t.setRotation(124.7);
        t.setHeight(54);
        t.setForward(124);
      }
    }
    Monitoring page = openPage();
    assertEquals("rotation 124.7°, height 54 mm, forward 124 mm",
        page.getSummaryText("VacuumGripper02"));
    // a whole number keeps its decimal digit, a negative number its sign
    assertEquals("rotation 0.0°, height 0 mm, forward 0 mm",
        page.getSummaryText("VacuumGripper01"));
  }

  @Test
  void summariesOfTheOtherTypes() {
    getBackend().activate();
    createTwins();
    ftdt.SortingLineTwin sl = FtdtManager.getSortingLineTwinList().get(0);
    sl.setConveyorRunning(true);
    sl.setColorPresent(Colour.RED);
    sl.setEjectedToBranch(Branch.MIDDLE);
    ftdt.ConveyorBeltTwin cb = FtdtManager.getConveyorBeltTwinList().get(0);
    cb.setForward(true);
    ftdt.MultiProcessingTwin mp = FtdtManager.getMultiProcessingTwinList().get(0);
    mp.setGripperPosition(GripperPosition.TURNTABLE);
    mp.setSensOven(true);
    ftdt.HighBayTwin hb = FtdtManager.getHighBayTwinList().get(0);
    hb.setConveyorBackward(true);
    hb.setHorizontal(12L);
    hb.setHeight(34L);

    Monitoring page = openPage();
    assertEquals("conveyor on, colour RED, branch MIDDLE",
        page.getSummaryText("SortingLine01"));
    assertEquals("forward yes, running no", page.getSummaryText("ConveyorBelt01"));
    assertEquals("gripper TURNTABLE, oven sensor yes, compressor off",
        page.getSummaryText("MultiProcessing01"));
    assertEquals("horizontal 12, height 34, conveyor backward",
        page.getSummaryText("HighBay01"));
  }

  @Test
  void unknownMachineHasNoData() {
    getBackend().activate();
    createTwins();
    Monitoring page = openPage();
    assertEquals("State: no data", page.getStateText("PunchingMachine01"));
    assertEquals("no data", page.getSummaryText("PunchingMachine01"));
    assertTrue(page.getMachineNames().size() == 6);
  }

  // ------------------------------------------------------------------ chart

  private static void sample(String machine, boolean running, LocalDateTime t) {
    FtdtManager.activitySampleBuilder().machineName(machine).timestamp(t).running(running)
        .build().get();
  }

  private static List<Double> values(mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData d) {
    List<Double> out = new java.util.ArrayList<>();
    assertEquals(1, d.getSeriesList().size());
    for (mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataPoint p
        : d.getSeriesList().get(0).getDatapointsList()) {
      out.add(p.getValue());
    }
    return out;
  }

  @Test
  void samplesBecomeASeriesInTimeOrder() {
    getBackend().activate();
    createTwins();
    LocalDateTime t = LocalDateTime.of(2026, 1, 1, 10, 0, 0);
    sample("HighBay01", true, t);
    sample("HighBay01", true, t.plusSeconds(1));
    sample("HighBay01", false, t.plusSeconds(2));
    Monitoring page = openPage();
    assertEquals(Arrays.asList(1.0, 1.0, 0.0), values(page.getChartData("HighBay01")));
  }

  @Test
  void onlyTheNewestSixtySamplesAreDrawn() {
    getBackend().activate();
    createTwins();
    LocalDateTime t = LocalDateTime.of(2026, 1, 1, 10, 0, 0);
    for (int i = 0; i < 100; i++) {
      // the first 40 samples are running, the newest 60 are not
      sample("HighBay01", i < 40, t.plusSeconds(i));
    }
    Monitoring page = openPage();
    List<Double> v = values(page.getChartData("HighBay01"));
    assertEquals(60, v.size());
    for (Double d : v) {
      assertEquals(0.0, d);
    }
  }

  @Test
  void samplesOfOtherMachinesAreIgnored() {
    getBackend().activate();
    createTwins();
    LocalDateTime t = LocalDateTime.of(2026, 1, 1, 10, 0, 0);
    sample("HighBay01", true, t);
    sample("SortingLine01", false, t);
    sample("SortingLine01", false, t.plusSeconds(1));
    Monitoring page = openPage();
    assertEquals(Arrays.asList(1.0), values(page.getChartData("HighBay01")));
    assertEquals(Arrays.asList(0.0, 0.0), values(page.getChartData("SortingLine01")));
  }

  @Test
  void noSamplesGiveAnEmptySeries() {
    getBackend().activate();
    createTwins();
    Monitoring page = openPage();
    assertEquals(0, values(page.getChartData("HighBay01")).size());
  }

  @Test
  void unchangedSamplesGiveTheSameChartObjectAndChangesGiveANewOne() {
    getBackend().activate();
    createTwins();
    sample("HighBay01", true, LocalDateTime.of(2026, 1, 1, 10, 0, 0));
    Monitoring page = openPage();
    // the page asks on every change-detection cycle: an unchanged input must not be rebuilt,
    // or the chart would re-render forever
    mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData first = page.getChartData("HighBay01");
    assertTrue(first == page.getChartData("HighBay01"));
    assertTrue(first == page.getChartData("HighBay01"));
    assertEquals(Arrays.asList(1.0), values(first));

    getBackend().activate();
    sample("HighBay01", false, LocalDateTime.of(2026, 1, 1, 10, 0, 1));
    getClients(0).activate();
    mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData second = page.getChartData("HighBay01");
    assertTrue(first != second);
    assertEquals(Arrays.asList(1.0, 0.0), values(second));
    // the chart of another machine is independent
    assertEquals(0, values(page.getChartData("SortingLine01")).size());
  }

  // ---------------------------------------------------------------- details

  private static List<String> names(List<String> lines) {
    List<String> out = new java.util.ArrayList<>();
    for (String line : lines) {
      out.add(line.substring(0, line.indexOf(':')));
    }
    return out;
  }

  private List<String> detailNames(Monitoring page, String machine) {
    page.openDetails(machine).accept(null);
    return names(page.getDetailLines());
  }

  @Test
  void detailsListEveryAttributeOfEveryType() {
    getBackend().activate();
    createTwins();
    Monitoring page = openPage();
    assertEquals(Arrays.asList("state", "conveyorRunning", "colorPresent", "ejectedToBranch"),
        detailNames(page, "SortingLine01"));
    assertEquals(Arrays.asList("state", "rotation", "height", "forward"),
        detailNames(page, "VacuumGripper01"));
    assertEquals(Arrays.asList("state", "rotation", "height", "forward"),
        detailNames(page, "VacuumGripper02"));
    assertEquals(Arrays.asList("state", "forward", "conveyorRunning"),
        detailNames(page, "ConveyorBelt01"));
    assertEquals(Arrays.asList("state", "gripperPosition", "turntablePosVacuum",
        "turntablePosBelt", "turntablePosSaw", "sensOven", "ovenLight", "compressorOn"),
        detailNames(page, "MultiProcessing01"));
    assertEquals(Arrays.asList("state", "cantileverForward", "cantileverBackward",
        "cantileverUp", "cantileverDown", "conveyorForward", "conveyorBackward", "horizontal",
        "height"), detailNames(page, "HighBay01"));
  }

  @Test
  void clickingACardSelectsTheMachineAndOpensTheDialog() {
    getBackend().activate();
    createTwins();
    Monitoring page = openPage();
    assertTrue(page.getDetailLines().isEmpty());
    assertEquals(false, page.isDetailsOpen());
    page.openDetails("HighBay01").accept(null);
    assertEquals("HighBay01", page.getSelectedMachine());
    assertEquals(true, page.isDetailsOpen());
    assertEquals("state: IDLE", page.getDetailLines().get(0));
  }

  @Test
  void detailValuesAreShown() {
    getBackend().activate();
    createTwins();
    for (ftdt.VacuumGripperTwin t : FtdtManager.getVacuumGripperTwinList()) {
      if ("VacuumGripper01".equals(t.getMachineName())) {
        t.setRotation(296.5);
        t.setState(MachineState.RUNNING);
      }
    }
    ftdt.HighBayTwin hb = FtdtManager.getHighBayTwinList().get(0);
    hb.setCantileverUp(true);
    hb.setHorizontal(77L);
    Monitoring page = openPage();
    page.openDetails("VacuumGripper01").accept(null);
    assertEquals(Arrays.asList("state: RUNNING", "rotation: 296.5", "height: 0", "forward: 0"),
        page.getDetailLines());
    page.openDetails("HighBay01").accept(null);
    assertTrue(page.getDetailLines().contains("cantileverUp: true"));
    assertTrue(page.getDetailLines().contains("cantileverDown: false"));
    assertTrue(page.getDetailLines().contains("horizontal: 77"));
  }

  @Test
  void aBackendChangeShowsInTheOpenDetails() {
    getBackend().activate();
    createTwins();
    Monitoring page = openPage();
    page.openDetails("HighBay01").accept(null);
    assertTrue(page.getDetailLines().contains("cantileverUp: false"));

    getBackend().activate();
    FtdtManager.getHighBayTwinList().get(0).setCantileverUp(true);

    getClients(0).activate();
    assertTrue(page.getDetailLines().contains("cantileverUp: true"));
  }

  // ------------------------------------------------------- live propagation

  @Test
  void aBackendChangeChangesTheCardTextInTheClient() {
    getBackend().activate();
    createTwins();
    Monitoring page = openPage();
    assertEquals("State: IDLE", page.getStateText("VacuumGripper01"));
    assertEquals("rotation 0.0°, height 0 mm, forward 0 mm",
        page.getSummaryText("VacuumGripper01"));

    getBackend().activate();
    for (ftdt.VacuumGripperTwin t : FtdtManager.getVacuumGripperTwinList()) {
      if ("VacuumGripper01".equals(t.getMachineName())) {
        t.setState(MachineState.RUNNING);
        t.setRotation(296.5);
      }
    }

    getClients(0).activate();
    assertEquals("State: RUNNING", page.getStateText("VacuumGripper01"));
    assertEquals("rotation 296.5°, height 0 mm, forward 0 mm",
        page.getSummaryText("VacuumGripper01"));
    // other machines are unchanged
    assertEquals("State: IDLE", page.getStateText("VacuumGripper02"));
  }

  @Test
  void aNewActivitySampleExtendsTheChart() {
    getBackend().activate();
    createTwins();
    sample("HighBay01", false, LocalDateTime.of(2026, 1, 1, 10, 0, 0));
    Monitoring page = openPage();
    assertEquals(Arrays.asList(0.0), values(page.getChartData("HighBay01")));

    getBackend().activate();
    sample("HighBay01", true, LocalDateTime.of(2026, 1, 1, 10, 0, 1));

    getClients(0).activate();
    assertEquals(Arrays.asList(0.0, 1.0), values(page.getChartData("HighBay01")));
  }

  @Test
  void chartRebuildsAreThrottled() {
    getBackend().activate();
    createTwins();
    sample("HighBay01", true, LocalDateTime.of(2026, 1, 1, 10, 0, 0));
    getClients(0).activate();
    Monitoring page = new Monitoring();
    initWithSingleton(page); // default refresh interval of 2 seconds
    mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData first = page.getChartData("HighBay01");
    assertEquals(Arrays.asList(1.0), values(first));

    getBackend().activate();
    sample("HighBay01", false, LocalDateTime.of(2026, 1, 1, 10, 0, 1));
    getClients(0).activate();
    // the samples changed, but a rebuild within the refresh interval is not done
    assertTrue(first == page.getChartData("HighBay01"));

    page.setChartRefreshMillis(0);
    mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData second = page.getChartData("HighBay01");
    assertTrue(first != second);
    assertEquals(Arrays.asList(1.0, 0.0), values(second));
  }

  // -------------------------------------------------------------- schematic

  @Test
  void schematicStatesFollowTheLiveTwins() {
    getBackend().activate();
    createTwins();
    Monitoring page = openPage();
    for (String machine : ORDER) {
      assertEquals(MachineState.IDLE, page.getMachineState(machine), machine);
    }

    getBackend().activate();
    FtdtManager.getHighBayTwinList().get(0).setState(MachineState.RUNNING);
    for (ftdt.VacuumGripperTwin t : FtdtManager.getVacuumGripperTwinList()) {
      if ("VacuumGripper01".equals(t.getMachineName())) {
        t.setState(MachineState.OVERHEATED);
      }
    }

    getClients(0).activate();
    assertEquals(MachineState.RUNNING, page.getMachineState("HighBay01"));
    assertEquals(MachineState.OVERHEATED, page.getMachineState("VacuumGripper01"));
    assertEquals(MachineState.IDLE, page.getMachineState("VacuumGripper02"));
    assertEquals(MachineState.IDLE, page.getMachineState("SortingLine01"));
  }

  @Test
  void anUnknownMachineIsIdleInTheSchematic() {
    getBackend().activate();
    createTwins();
    Monitoring page = openPage();
    assertEquals(MachineState.IDLE, page.getMachineState("PunchingMachine01"));
  }

  @Test
  void theSchematicBoxVariantFollowsTheTwinState() {
    getBackend().activate();
    createTwins();
    Monitoring page = openPage();
    MachineBox box = new MachineBox();
    box.init();
    box.setName("HighBay01");
    box.setState(page.getMachineState("HighBay01"));
    assertTrue(box.isIdle());

    getBackend().activate();
    FtdtManager.getHighBayTwinList().get(0).setState(MachineState.RUNNING);
    getClients(0).activate();
    box.setState(page.getMachineState("HighBay01"));
    assertTrue(box.isRunning());
  }

  @Test
  void theSixSchematicHelpersGiveTheStatesOfTheirMachines() {
    getBackend().activate();
    createTwins();
    FtdtManager.getSortingLineTwinList().get(0).setState(MachineState.RUNNING);
    FtdtManager.getConveyorBeltTwinList().get(0).setState(MachineState.OVERHEATED);
    FtdtManager.getMultiProcessingTwinList().get(0).setState(MachineState.RUNNING);
    for (ftdt.VacuumGripperTwin t : FtdtManager.getVacuumGripperTwinList()) {
      if ("VacuumGripper02".equals(t.getMachineName())) {
        t.setState(MachineState.RUNNING);
      }
    }
    Monitoring page = openPage();
    assertEquals(MachineState.RUNNING, page.getSortingLine01State());
    assertEquals(MachineState.RUNNING, page.getVacuumGripper02State());
    assertEquals(MachineState.OVERHEATED, page.getConveyorBelt01State());
    assertEquals(MachineState.IDLE, page.getVacuumGripper01State());
    assertEquals(MachineState.RUNNING, page.getMultiProcessing01State());
    assertEquals(MachineState.IDLE, page.getHighBay01State());
  }
}
