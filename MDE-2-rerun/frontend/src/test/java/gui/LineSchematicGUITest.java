package gui;

import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.HighBayTwin;
import ftdt.MachineState;
import ftdt.SimPackage;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;

/*
 * A SimulatedGUI does not create the child components of a page, so the tests follow the bindings:
 * what the page hands to the schematic, and what the schematic hands to each box.
 */
class LineSchematicGUITest extends FtdtMockTestSetup {

  private static final LocalDateTime TIME = LocalDateTime.of(2025, 5, 2, 9, 5, 3);

  private long highBayId;

  LineSchematicGUITest() {
    super(ClientSetup.of(1));
  }

  private void createTwins() {
    getBackend().activate();
    FtdtManager.sortingLineTwinBuilder()
        .machineName("SortingLine01").timestamp(TIME).build().orElseThrow();
    FtdtManager.vacuumGripperTwinBuilder()
        .machineName("VacuumGripper02").timestamp(TIME).build().orElseThrow();
    FtdtManager.conveyorBeltTwinBuilder()
        .machineName("ConveyorBelt01").timestamp(TIME).build().orElseThrow();
    FtdtManager.vacuumGripperTwinBuilder()
        .machineName("VacuumGripper01").timestamp(TIME).build().orElseThrow();
    FtdtManager.multiProcessingTwinBuilder()
        .machineName("MultiProcessing01").timestamp(TIME).build().orElseThrow();
    highBayId = FtdtManager.highBayTwinBuilder()
        .machineName("HighBay01").timestamp(TIME).build().orElseThrow().getGemId();
  }

  private Monitoring openPage() {
    getClients(0).activate();
    Monitoring page = new Monitoring();
    page.init();
    return page;
  }

  private static LineSchematic schematic(Monitoring page) {
    LineSchematic schematic = new LineSchematic();
    schematic.setSortingLine01State(page.getSchematicSortingLine01State());
    schematic.setVacuumGripper02State(page.getSchematicVacuumGripper02State());
    schematic.setConveyorBelt01State(page.getSchematicConveyorBelt01State());
    schematic.setVacuumGripper01State(page.getSchematicVacuumGripper01State());
    schematic.setMultiProcessing01State(page.getSchematicMultiProcessing01State());
    schematic.setHighBay01State(page.getSchematicHighBay01State());
    schematic.setPackages(page.getSchematicPackages());
    schematic.init();
    return schematic;
  }

  private static LineMachineBox box(String machineName, MachineState state, List<SimPackage> packages) {
    LineMachineBox box = new LineMachineBox();
    box.setMachineName(machineName);
    box.setState(state);
    box.setPackages(packages);
    box.init();
    return box;
  }

  /** The boxes as the page currently fills them, in process order. */
  private static Map<String, LineMachineBox> boxes(Monitoring page) {
    LineSchematic s = schematic(page);
    List<LineMachineBox> boxes = List.of(
        box(s.getSortingLine01BoxMachineName(), s.getSortingLine01BoxState(), s.getSortingLine01BoxPackages()),
        box(s.getVacuumGripper02BoxMachineName(), s.getVacuumGripper02BoxState(), s.getVacuumGripper02BoxPackages()),
        box(s.getConveyorBelt01BoxMachineName(), s.getConveyorBelt01BoxState(), s.getConveyorBelt01BoxPackages()),
        box(s.getVacuumGripper01BoxMachineName(), s.getVacuumGripper01BoxState(), s.getVacuumGripper01BoxPackages()),
        box(s.getMultiProcessing01BoxMachineName(), s.getMultiProcessing01BoxState(), s.getMultiProcessing01BoxPackages()),
        box(s.getHighBay01BoxMachineName(), s.getHighBay01BoxState(), s.getHighBay01BoxPackages()));
    Map<String, LineMachineBox> byName = new LinkedHashMap<>();
    for (LineMachineBox box : boxes) {
      byName.put(box.getMachineName(), box);
    }
    return byName;
  }

  /** The names of the variants a box shows; exactly one is expected. Guards 0 to 2 are in file order. */
  private static List<String> variants(LineMachineBox box) {
    List<String> shown = new ArrayList<>();
    if (box.getGuard0Condition()) {
      shown.add(box.getIdleStateValue());
    }
    if (box.getGuard1Condition()) {
      shown.add(box.getRunningStateValue());
    }
    if (box.getGuard2Condition()) {
      shown.add(box.getOverheatedStateValue());
    }
    return shown;
  }

  private void setHighBayState(MachineState state) {
    getBackend().activate();
    HighBayTwin highBay = FtdtManager.getHighBayTwinSure(highBayId);
    highBay.setState(state);
    getClients(0).activate();
  }

  @Test
  void showsSixIdleBoxesNamedAfterTheMachines() {
    createTwins();

    Map<String, LineMachineBox> boxes = boxes(openPage());

    assertEquals(
        List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
            "MultiProcessing01", "HighBay01"),
        new ArrayList<>(boxes.keySet()));
    for (LineMachineBox box : boxes.values()) {
      assertEquals(List.of("IDLE"), variants(box));
      assertEquals(box.getMachineName(), box.getIdleNameValue());
    }
  }

  @Test
  void theBoxOfAMachineSetToRunningTakesTheRunningVariant() {
    createTwins();
    Monitoring page = openPage();
    assertEquals(List.of("IDLE"), variants(boxes(page).get("HighBay01")));

    setHighBayState(MachineState.RUNNING);

    Map<String, LineMachineBox> boxes = boxes(page);
    assertEquals(List.of("RUNNING"), variants(boxes.get("HighBay01")));
    assertEquals("HighBay01", boxes.get("HighBay01").getRunningNameValue());
    for (LineMachineBox box : boxes.values()) {
      if (!box.getMachineName().equals("HighBay01")) {
        assertEquals(List.of("IDLE"), variants(box), box.getMachineName());
      }
    }
  }

  @Test
  void aBoxFollowsTheStateToOverheatedAndBackToIdle() {
    createTwins();
    Monitoring page = openPage();

    setHighBayState(MachineState.OVERHEATED);
    assertEquals(List.of("OVERHEATED"), variants(boxes(page).get("HighBay01")));

    setHighBayState(MachineState.IDLE);
    assertEquals(List.of("IDLE"), variants(boxes(page).get("HighBay01")));
  }

  private void setRunActive(boolean active) {
    getBackend().activate();
    FtdtManager.getSimulationService().setRunActive(active);
    getClients(0).activate();
  }

  private SimPackage createPackage(long packageId, Colour colour, String machineName) {
    getBackend().activate();
    SimPackage created = FtdtManager.simPackageBuilder()
        .packageId(packageId).colour(colour).machineName(machineName).build().orElseThrow();
    getClients(0).activate();
    return created;
  }

  /** The marker a box shows, empty if it shows none. Guards 3 to 5 are red, blue and white. */
  private static List<String> markers(LineMachineBox box) {
    List<String> shown = new ArrayList<>();
    if (box.getGuard3Condition()) {
      shown.add("red " + box.getMarkerRedValue());
    }
    if (box.getGuard4Condition()) {
      shown.add("blue " + box.getMarkerBlueValue());
    }
    if (box.getGuard5Condition()) {
      shown.add("white " + box.getMarkerWhiteValue());
    }
    return shown;
  }

  /** The legend beside the line, empty if there is none. */
  private static List<String> legend(Monitoring page) {
    LineSchematic s = schematic(page);
    List<String> entries = new ArrayList<>();
    if (s.getGuard11Condition()) {
      for (SimPackage entry : s.getIt12Iterable()) {
        entries.add(s.getLegendEntryValue(entry));
      }
    }
    return entries;
  }

  @Test
  void aPackageThatAppearsGetsAMarkerAndALegendEntry() {
    createTwins();
    setRunActive(true);
    Monitoring page = openPage();
    assertEquals(List.of(), legend(page));

    createPackage(1, Colour.BLUE, "SortingLine01");

    assertEquals(List.of("#1 BLUE in SortingLine01"), legend(page));
    Map<String, LineMachineBox> boxes = boxes(page);
    assertEquals(List.of("blue #1"), markers(boxes.get("SortingLine01")));
    assertEquals(List.of(), markers(boxes.get("ConveyorBelt01")));
  }

  @Test
  void markerAndLegendMoveWithThePackageAndEndWhenItIsStored() {
    createTwins();
    setRunActive(true);
    SimPackage red = createPackage(1, Colour.RED, "SortingLine01");
    createPackage(0, Colour.WHITE, "MultiProcessing01");
    Monitoring page = openPage();
    assertEquals(
        List.of("#0 WHITE in MultiProcessing01", "#1 RED in SortingLine01"), legend(page));
    assertEquals(List.of("white #0"), markers(boxes(page).get("MultiProcessing01")));

    getBackend().activate();
    red.setMachineName("ConveyorBelt01");
    getClients(0).activate();

    assertEquals(List.of(), markers(boxes(page).get("SortingLine01")));
    assertEquals(List.of("red #1"), markers(boxes(page).get("ConveyorBelt01")));

    getBackend().activate();
    red.setCompleted(true);
    red.setMachineName("HighBay01");
    getClients(0).activate();

    assertEquals(List.of("#0 WHITE in MultiProcessing01"), legend(page));
    assertEquals(List.of(), markers(boxes(page).get("HighBay01")));
  }

  @Test
  void drawsNoPackagesWhileNoRunIsActive() {
    createTwins();
    createPackage(1, Colour.RED, "SortingLine01");
    setRunActive(false);

    Monitoring page = openPage();

    assertEquals(List.of(), legend(page));
    assertEquals(List.of(), markers(boxes(page).get("SortingLine01")));
  }

  @Test
  void showsIdleBoxesWhileThereAreNoTwins() {
    Monitoring page = openPage();

    for (LineMachineBox box : boxes(page).values()) {
      assertEquals(List.of("IDLE"), variants(box));
    }
  }
}
