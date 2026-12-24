package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.ActivitySample;
import ftdt.Branch;
import ftdt.Colour;
import ftdt.ConveyorBeltTwin;
import ftdt.FtdtManager;
import ftdt.GripperPosition;
import ftdt.HighBayTwin;
import ftdt.MachineState;
import ftdt.MultiProcessingTwin;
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
 * Tests of the monitoring page: the helper logic with lists set directly on the page, and the
 * SimulatedGUI test that follows a change from the backend context to the client context.
 *
 * <p>The generated test base class runs {@code _init()} itself before every test; calling it again
 * here would create a second backend and leave the client wired to the first one.
 */
class MonitoringTest extends FtdtMockTestSetup {

  private static final String[] ORDER = {"SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"};

  MonitoringTest() {
    super(ClientSetup.of(1));
  }

  private SortingLineTwin sorting;
  private VacuumGripperTwin gripper1;
  private VacuumGripperTwin gripper2;
  private ConveyorBeltTwin belt;
  private MultiProcessingTwin multi;
  private HighBayTwin highBay;

  /** Creates the six twins in the backend context, in a different order than the process order. */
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
  }

  private static <T> List<T> listOf(T... values) {
    List<T> list = new ArrayList<>();
    for (T value : values) {
      list.add(value);
    }
    return list;
  }

  /** A page whose lists are set directly. */
  private Monitoring directPage() {
    Monitoring page = new Monitoring();
    page.setSortingLineTwins(listOf(sorting));
    page.setVacuumGripperTwins(listOf(gripper1, gripper2));
    page.setConveyorBeltTwins(listOf(belt));
    page.setMultiProcessingTwins(listOf(multi));
    page.setHighBayTwins(listOf(highBay));
    page.setActivitySamples(new ArrayList<ActivitySample>());
    return page;
  }

  private static String state(Monitoring p, String machine) {
    return p.getStateText(machine, p.getSortingLineTwins(), p.getVacuumGripperTwins(),
        p.getConveyorBeltTwins(), p.getMultiProcessingTwins(), p.getHighBayTwins());
  }

  private static String summary(Monitoring p, String machine) {
    return p.getSummary(machine, p.getSortingLineTwins(), p.getVacuumGripperTwins(),
        p.getConveyorBeltTwins(), p.getMultiProcessingTwins(), p.getHighBayTwins());
  }

  private static List<String> rows(Monitoring p, String machine) {
    return p.getDetailRows(machine, p.getSortingLineTwins(), p.getVacuumGripperTwins(),
        p.getConveyorBeltTwins(), p.getMultiProcessingTwins(), p.getHighBayTwins());
  }

  private static List<ActivitySample> samples(String machine, int count, boolean firstRunning) {
    List<ActivitySample> list = new ArrayList<>();
    for (int i = 0; i < count; i++) {
      list.add(FtdtManager.activitySampleBuilder().machineName(machine)
          .timestamp(LocalDateTime.of(2026, 5, 12, 12, 0, 0).plusSeconds(i))
          .running((i % 2 == 0) == firstRunning).build().get());
    }
    return list;
  }

  // --- names and texts ---------------------------------------------------------------------

  @Test
  void machineNamesAreInProcessOrderAndLabelIsLive() {
    Monitoring page = directPage();
    List<String> names = page.getMachineNames();
    assertEquals(6, names.size());
    for (int i = 0; i < ORDER.length; i++) {
      assertEquals(ORDER[i], names.get(i));
    }
    assertEquals("Live", page.getSourceLabel());
  }

  @Test
  void stateAndSummaryShowTheCurrentValuesOfEveryType() {
    sorting.setState(MachineState.RUNNING);
    sorting.setConveyorRunning(true);
    sorting.setColorPresent(Colour.RED);
    sorting.setEjectedToBranch(Branch.LEFT);
    gripper1.setRotation(124.7);
    gripper1.setHeight(54);
    belt.setForward(true);
    multi.setGripperPosition(GripperPosition.OVEN);
    multi.setOvenLight(true);
    highBay.setState(MachineState.OVERHEATED);
    highBay.setHorizontal(5L);
    highBay.setHeight(810L);
    Monitoring page = directPage();

    assertEquals("State: RUNNING", state(page, "SortingLine01"));
    assertEquals("State: OVERHEATED", state(page, "HighBay01"));
    assertEquals("State: IDLE", state(page, "ConveyorBelt01"));
    assertEquals("conveyor on, colour RED, branch LEFT", summary(page, "SortingLine01"));
    assertEquals("rotation 124.7 deg, height 54 mm", summary(page, "VacuumGripper01"));
    assertEquals("rotation 0.0 deg, height 0 mm", summary(page, "VacuumGripper02"));
    assertEquals("belt off, forward on", summary(page, "ConveyorBelt01"));
    assertEquals("gripper at OVEN, oven light on", summary(page, "MultiProcessing01"));
    assertEquals("horizontal 5, height 810", summary(page, "HighBay01"));
  }

  @Test
  void aSummaryFollowsAChangedAttribute() {
    Monitoring page = directPage();
    assertEquals("rotation 0.0 deg, height 0 mm", summary(page, "VacuumGripper01"));
    gripper1.setRotation(343.5);
    assertEquals("rotation 343.5 deg, height 0 mm", summary(page, "VacuumGripper01"));
  }

  @Test
  void numbersAreFormattedWithOneDecimal() {
    assertEquals("0.0", new Monitoring().oneDecimal(0));
    assertEquals("122.4", new Monitoring().oneDecimal(122.4489));
    assertEquals("343.5", new Monitoring().oneDecimal(343.45));
    assertEquals("360.0", new Monitoring().oneDecimal(359.99));
    assertEquals("-1.5", new Monitoring().oneDecimal(-1.5));
  }

  @Test
  void aMissingTwinStillGivesACardWithUnknownState() {
    Monitoring page = new Monitoring();
    assertEquals("State: unknown", state(page, "HighBay01"));
    assertEquals("no data", summary(page, "HighBay01"));
    assertTrue(rows(page, "").isEmpty());
    List<String> detail = rows(page, "HighBay01");
    assertEquals(2, detail.size());
    assertEquals("state: unknown", detail.get(1));
    // the other machines are unaffected
    page.setHighBayTwins(listOf(highBay));
    assertEquals("State: IDLE", state(page, "HighBay01"));
    assertEquals("State: unknown", state(page, "SortingLine01"));
  }

  @Test
  void theMachineStateComesFromTheTwinOrIsNullWhenTheTwinIsMissing() {
    sorting.setState(MachineState.RUNNING);
    highBay.setState(MachineState.OVERHEATED);
    Monitoring page = directPage();
    for (String machine : ORDER) {
      MachineState expected = "SortingLine01".equals(machine) ? MachineState.RUNNING
          : "HighBay01".equals(machine) ? MachineState.OVERHEATED : MachineState.IDLE;
      assertEquals(expected, page.getMachineState(machine, page.getSortingLineTwins(),
          page.getVacuumGripperTwins(), page.getConveyorBeltTwins(),
          page.getMultiProcessingTwins(), page.getHighBayTwins()), machine);
    }
    assertEquals(MachineState.RUNNING, page.sortingLine01State(page.getSortingLineTwins(),
        page.getVacuumGripperTwins(), page.getConveyorBeltTwins(), page.getMultiProcessingTwins(),
        page.getHighBayTwins()));
    assertEquals(MachineState.OVERHEATED, page.highBay01State(page.getSortingLineTwins(),
        page.getVacuumGripperTwins(), page.getConveyorBeltTwins(), page.getMultiProcessingTwins(),
        page.getHighBayTwins()));
    Monitoring empty = new Monitoring();
    assertNull(empty.getMachineState("HighBay01", null, null, null, null, null));
    assertNull(empty.getMachineState("Nope", empty.getSortingLineTwins(),
        empty.getVacuumGripperTwins(), empty.getConveyorBeltTwins(),
        empty.getMultiProcessingTwins(), empty.getHighBayTwins()));
  }

  // --- detail rows -------------------------------------------------------------------------

  private static void assertRows(List<String> actual, String... attributes) {
    assertEquals(3 + attributes.length, actual.size(), actual.toString());
    assertTrue(actual.get(0).startsWith("machineName: "));
    assertTrue(actual.get(1).startsWith("state: "));
    assertTrue(actual.get(2).startsWith("timestamp: "));
    for (int i = 0; i < attributes.length; i++) {
      assertTrue(actual.get(3 + i).startsWith(attributes[i] + ": "), actual.get(3 + i));
    }
  }

  @Test
  void theDialogListsEveryTable31AttributeOfTheType() {
    Monitoring page = directPage();
    assertRows(rows(page, "SortingLine01"), "conveyorRunning", "colorPresent", "ejectedToBranch");
    assertRows(rows(page, "VacuumGripper02"), "rotation", "height", "forward");
    assertRows(rows(page, "VacuumGripper01"), "rotation", "height", "forward");
    assertRows(rows(page, "ConveyorBelt01"), "forward", "conveyorRunning");
    assertRows(rows(page, "MultiProcessing01"), "gripperPosition", "turntablePosVacuum",
        "turntablePosBelt", "turntablePosSaw", "sensOven", "ovenLight", "compressorOn");
    assertRows(rows(page, "HighBay01"), "cantileverForward", "cantileverBackward",
        "cantileverUp", "cantileverDown", "conveyorForward", "conveyorBackward", "horizontal",
        "height");
  }

  @Test
  void theDialogShowsTheCurrentValues() {
    gripper1.setRotation(122.4);
    gripper1.setForward(7);
    highBay.setCantileverUp(true);
    Monitoring page = directPage();
    List<String> gripper = rows(page, "VacuumGripper01");
    assertEquals("machineName: VacuumGripper01", gripper.get(0));
    assertEquals("state: IDLE", gripper.get(1));
    assertEquals("rotation: 122.4", gripper.get(3));
    assertEquals("forward: 7", gripper.get(5));
    assertTrue(rows(page, "HighBay01").contains("cantileverUp: true"));
    gripper1.setRotation(10.0);
    assertEquals("rotation: 10.0", rows(page, "VacuumGripper01").get(3));
  }

  @Test
  void selectingACardOpensTheDialogForThatMachine() {
    Monitoring page = directPage();
    page.openDetails("HighBay01").accept(null);
    assertEquals("HighBay01", page.getSelectedMachine());
    assertTrue(page.isDialogOpen());
    assertEquals("HighBay01", page.getDialogTitle(page.getSelectedMachine(),
        page.getSortingLineTwins(), page.getVacuumGripperTwins(), page.getConveyorBeltTwins(),
        page.getMultiProcessingTwins(), page.getHighBayTwins()));
  }

  // --- chart -------------------------------------------------------------------------------

  @Test
  void theChartHoldsTheNewest60SamplesOfTheMachineInOrder() {
    List<ActivitySample> all = samples("HighBay01", 70, true);
    all.addAll(samples("SortingLine01", 5, true));
    // shuffled input: the newest sample first
    List<ActivitySample> shuffled = new ArrayList<>();
    for (int i = all.size() - 1; i >= 0; i--) {
      shuffled.add(all.get(i));
    }
    Monitoring page = directPage();
    List<ActivitySample> own = page.samplesOf("HighBay01", shuffled);

    assertEquals(60, own.size());
    assertEquals(all.get(10).getGemId(), own.get(0).getGemId());
    assertEquals(all.get(69).getGemId(), own.get(59).getGemId());
    for (int i = 1; i < own.size(); i++) {
      assertTrue(own.get(i - 1).getGemId() < own.get(i).getGemId());
      assertEquals("HighBay01", own.get(i).getMachineName());
    }
    assertEquals(5, page.samplesOf("SortingLine01", shuffled).size());
    assertEquals(0, page.samplesOf("ConveyorBelt01", shuffled).size());
    assertNotNull(page.getChartData("HighBay01", shuffled));
    assertEquals(70 + 5, shuffled.size()); // the bound list is not changed
  }

  @Test
  void theChartValuesAreOneForRunningAndZeroOtherwise() {
    List<ActivitySample> list = samples("VacuumGripper01", 6, true);
    Monitoring page = directPage();
    List<ActivitySample> own = page.samplesOf("VacuumGripper01", list);
    for (int i = 0; i < own.size(); i++) {
      assertEquals(i % 2 == 0, own.get(i).isRunning());
    }
    TimeSeriesData data = page.getChartData("VacuumGripper01", list);
    assertNotNull(data);
    assertFalse(data.getSeriesList().isEmpty());
    assertEquals(1, data.getSeriesList().size());
    assertEquals(6, data.getSeriesList().get(0).getDatapointsList().size());
    assertEquals(1.0, data.getSeriesList().get(0).getDatapointsList().get(0).getValue());
    assertEquals(0.0, data.getSeriesList().get(0).getDatapointsList().get(1).getValue());
  }

  @Test
  void theChartObjectIsOnlyReplacedWhenThePatternChanges() {
    // A new chart object makes the browser redraw the chart. Each machine gets a new sample every
    // second; with one new object each time six animated charts kept a browser at full load.
    List<ActivitySample> list = samples("HighBay01", 4, true); // 1,0,1,0
    Monitoring page = directPage();
    TimeSeriesData first = page.getChartData("HighBay01", list);
    assertSame(first, page.getChartData("HighBay01", list));
    assertSame(first, page.getChartData("HighBay01", new ArrayList<ActivitySample>(list)));
    // a sample of another machine does not matter
    List<ActivitySample> other = new ArrayList<>(list);
    other.addAll(samples("SortingLine01", 2, true));
    assertSame(first, page.getChartData("HighBay01", other));
    // a different pattern gives a new object
    List<ActivitySample> changed = new ArrayList<>(list);
    changed.addAll(samples("HighBay01", 1, true));
    TimeSeriesData second = page.getChartData("HighBay01", changed);
    assertNotSame(first, second);
    assertEquals(5, second.getSeriesList().get(0).getDatapointsList().size());
    // the charts of the machines are independent
    assertNotSame(second, page.getChartData("SortingLine01", other));
  }

  @Test
  void aMachineWithoutSamplesGivesAnEmptyChart() {
    Monitoring page = directPage();
    TimeSeriesData data = page.getChartData("HighBay01", new ArrayList<ActivitySample>());
    assertNotNull(data);
    assertEquals(1, data.getSeriesList().size());
    assertTrue(data.getSeriesList().get(0).getDatapointsList().isEmpty());
    assertTrue(page.getChartData("HighBay01", null).getSeriesList().get(0)
        .getDatapointsList().isEmpty());
  }

  // --- SimulatedGUI: backend change reaches the client context --------------------------------

  @Test
  void aBackendChangeChangesTheCardTextInTheClientContext() {
    getBackend().activate();
    FtdtManager.activitySampleBuilder().machineName("HighBay01")
        .timestamp(LocalDateTime.now()).running(false).build().get();

    getBackend().activate();
    ftdt.SimulationService service = FtdtManager.getSimulationService();
    getClients(0).activate();
    Monitoring page = new Monitoring();
    page.setSimulationService(service); // the mock transport cannot load the singleton
    page.init();

    List<String> names = page.getMachineNames();
    assertEquals(6, names.size());
    for (int i = 0; i < ORDER.length; i++) {
      assertEquals(ORDER[i], names.get(i));
      assertTrue(state(page, ORDER[i]).startsWith("State: IDLE"), ORDER[i]);
    }
    assertEquals(2, page.getVacuumGripperTwins().size());
    assertEquals("rotation 0.0 deg, height 0 mm", summary(page, "VacuumGripper01"));

    getBackend().activate();
    gripper1.setRotation(124.7);
    gripper1.setHeight(54);
    highBay.setState(MachineState.RUNNING);

    getClients(0).activate();
    assertEquals("State: RUNNING", state(page, "HighBay01"));
    assertEquals("rotation 124.7 deg, height 54 mm", summary(page, "VacuumGripper01"));
    assertTrue(rows(page, "VacuumGripper01").contains("height: 54"));
    assertEquals(1, page.samplesOf("HighBay01", page.getActivitySamples()).size());
  }
}
