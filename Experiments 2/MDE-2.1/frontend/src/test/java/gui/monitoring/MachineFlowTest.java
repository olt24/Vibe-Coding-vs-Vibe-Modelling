/* (c) https://github.com/MontiCore/monticore */

package gui.monitoring;

import dtps.DtpsManager;
import dtps.MachineConfig;
import dtps.MachineRegistry;
import dtps.MachineState;
import dtps.MonitoringMachine;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import umlp.test_rte.ClientSetup;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.function.BiConsumer;
import java.util.function.Supplier;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * The machine flow as a simulated client sees it. The drawing is read from the grid cells
 * and arrow icons of the view; how it looks, and colours, are checked in a browser.
 */
class MachineFlowTest extends DtpsMockTestSetup {

  MachineFlowTest() {
    super(ClientSetup.of(1));
  }

  private MachineFlow open(String configuration) {
    getBackend().activate();
    MachineRegistry.register(MachineConfig.load(configuration), new Random(1));
    getClients(0).activate();
    MachineFlow page = new MachineFlow();
    page.init();
    return page;
  }

  /** One node of the drawing: where it is, its machine (none or one) and its click. */
  private record Node(List<Integer> cell, Supplier<List<MonitoringMachine>> machine,
                      BiConsumer<MachineFlow, MonitoringMachine> click) {
  }

  /** The six nodes in line order, under the position of SRS Table 1.2. */
  private static List<Node> nodes(MachineFlow page) {
    return List.of(
        new Node(page.getSortingCellA(), page::getSortingLine, (p, m) -> p.sortingNodeLeftClick(null, m)),
        new Node(page.getGripper1CellA(), page::getFirstGripper, (p, m) -> p.gripper1NodeLeftClick(null, m)),
        new Node(page.getBeltCellA(), page::getBelt, (p, m) -> p.beltNodeLeftClick(null, m)),
        new Node(page.getGripper2CellA(), page::getSecondGripper, (p, m) -> p.gripper2NodeLeftClick(null, m)),
        new Node(page.getOvenCellA(), page::getOven, (p, m) -> p.ovenNodeLeftClick(null, m)),
        new Node(page.getHighBayCellA(), page::getHighBay, (p, m) -> p.highBayNodeLeftClick(null, m)));
  }

  private static String names(List<MonitoringMachine> machines) {
    return String.join("+", machines.stream().map(MonitoringMachine::getDisplayName).toList());
  }

  private static List<String> drawn(MachineFlow page) {
    return nodes(page).stream().map(node -> names(node.machine().get())).toList();
  }

  @Test
  void drawsEachOfTheSixMachinesOnceInItsPlace() {
    MachineFlow page = open("classpath:machines.json");

    assertEquals(List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2",
        "MultiProcessingwithOven #1", "HighBay #1"), drawn(page));
    assertEquals(6, nodes(page).stream().map(Node::cell).distinct().count(), "six different places");

    MonitoringMachine gripper2 = page.getSecondGripper().get(0);
    assertEquals(gripper2.getDisplayName(), page.getGripper2NameValue(gripper2));
    assertSame(gripper2, page.getGripper2StateMachine(gripper2));
  }

  /** An arrow of the drawing: the cell it is in and its icon. */
  private record Arrow(List<Integer> cell, String icon) {
  }

  /** "A>B": the node an arrow comes from and the one it points to, by the grid. */
  private static String connection(Arrow arrow, Map<List<Integer>, String> nodeAt) {
    int column = arrow.cell().get(0);
    int row = arrow.cell().get(1);
    // the neighbouring cells along the arrow's axis, in reading direction
    boolean horizontal = arrow.icon().equals("arrow_forward");
    String before = nodeAt.get(List.of(horizontal ? column - 1 : column, horizontal ? row : row - 1));
    String after = nodeAt.get(List.of(horizontal ? column + 1 : column, horizontal ? row : row + 1));
    return arrow.icon().equals("arrow_upward") ? after + ">" + before : before + ">" + after;
  }

  @Test
  void theSixArrowsConnectThePathOfAWorkpieceWithGripper2Twice() {
    MachineFlow page = open("classpath:machines.json");
    Map<List<Integer>, String> nodeAt = new LinkedHashMap<>();
    List<String> ids = List.of("sorting", "gripper1", "belt", "gripper2", "oven", "highBay");
    for (int i = 0; i < ids.size(); i++) {
      nodeAt.put(nodes(page).get(i).cell(), ids.get(i));
    }
    List<Arrow> arrows = List.of(
        new Arrow(page.getSortingToGripper1CellA(), page.getSortingToGripper1Name()),
        new Arrow(page.getGripper1ToBeltCellA(), page.getGripper1ToBeltName()),
        new Arrow(page.getBeltToGripper2CellA(), page.getBeltToGripper2Name()),
        new Arrow(page.getOvenLinksCellA(), page.getGripper2ToOvenName()),
        new Arrow(page.getOvenLinksCellA(), page.getOvenToGripper2Name()),
        new Arrow(page.getGripper2ToHighBayCellA(), page.getGripper2ToHighBayName()));

    List<String> connections = arrows.stream().map(arrow -> connection(arrow, nodeAt)).toList();

    assertEquals(List.of("sorting>gripper1", "gripper1>belt", "belt>gripper2", "gripper2>oven",
        "oven>gripper2", "gripper2>highBay"), connections);
    assertEquals(2, connections.stream().filter(c -> c.endsWith(">gripper2")).count(), "two inputs");
    assertEquals(2, connections.stream().filter(c -> c.startsWith("gripper2>")).count(), "two outputs");
  }

  @Test
  void everyNodeOpensTheDetailsOfItsOwnMachine() {
    MachineFlow page = open("classpath:machines.json");
    assertFalse(page.isDetailsOpen());
    assertEquals(List.of(), page.getSelection());

    for (Node node : nodes(page)) {
      MonitoringMachine machine = node.machine().get().get(0);

      node.click().accept(page, machine);

      assertTrue(page.getDetailsDialogIsOpen());
      List<MonitoringMachine> selection = page.getSelection();
      assertEquals(List.of(machine), selection, machine.getDisplayName());
      assertSame(machine, page.getShownDetailsMachine(selection.get(0)));
      page.closeButtonLeftClick(null);
      assertFalse(page.isDetailsOpen());
    }
    page.gripper2NodeLeftClick(null, page.getSecondGripper().get(0));
    page.setDetailsDialogIsOpen(false);
    assertFalse(page.isDetailsOpen(), "the dialog closing itself is remembered");
  }

  @Test
  void aNodeFollowsTheStateOfItsMachineAndKeepsItsList() {
    MachineFlow page = open("classpath:machines.json");
    List<MonitoringMachine> oven = page.getOven();

    for (MachineState state : MachineState.values()) {
      getBackend().activate();
      for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
        if (machine.getDisplayName().startsWith("MultiProcessing")) {
          machine.setState(state);
        }
      }
      getClients(0).activate();

      assertEquals(state, page.getOvenStateMachine(oven.get(0)).getState());
      assertSame(oven, page.getOven(), "unchanged machine, unchanged list: the node is not rebuilt");
    }
  }

  @Test
  void aMissingMachineLeavesItsPlaceEmptyAndAFurtherOneIsNotDrawn(@TempDir Path directory)
      throws IOException {
    List<String> entries = new ArrayList<>();
    // no ConveyorBelt01; HighBay02 in addition
    for (String instance : List.of("SortingLine:SortingLine01", "VacuumGripper:VacuumGripper01",
        "VacuumGripper:VacuumGripper02", "MultiProcessingwithOven:MultiProcessing01", "HighBay:HighBay02",
        "HighBay:HighBay01")) {
      String[] part = instance.split(":");
      entries.add("{\"type\":\"" + part[0] + "\",\"co2PerEvent\":1,\"electricityKwhPerEvent\":1,"
          + "\"instances\":[\"X/" + part[1] + "\"]}");
    }
    MachineFlow page = open(Files.writeString(directory.resolve("m.json"),
        "{\"baseTopic\":\"PLC/Island 1/\",\"machineTypes\":[" + String.join(",", entries) + "]}").toString());

    assertEquals(List.of("SortingLine #1", "VacuumGripper #1", "", "VacuumGripper #2",
        "MultiProcessingwithOven #1", "HighBay #1"), drawn(page));
  }
}
