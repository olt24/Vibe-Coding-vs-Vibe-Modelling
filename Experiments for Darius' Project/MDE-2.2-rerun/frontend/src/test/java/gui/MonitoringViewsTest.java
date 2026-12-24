/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DtpsManager;
import dtps.MonitoringConveyorBelt;
import dtps.MonitoringHighBay;
import dtps.MonitoringMachine;
import dtps.MonitoringMultiProcessing;
import dtps.MonitoringSortingLine;
import dtps.MonitoringVacuumGripper;
import dtps.machines.MachineConfiguration;
import dtps.machines.MachineRegistry;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.common.ConveyorBeltDetails;
import gui.common.HighBayDetails;
import gui.common.MachineDetails;
import gui.common.MultiProcessingDetails;
import gui.common.SortingLineDetails;
import gui.common.VacuumGripperDetails;
import gui.monitoring.MachineEntry;
import gui.monitoring.MonitoringOverview;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MonitoringViewsTest extends DtpsMockTestSetup {

  MonitoringViewsTest() {
    super(ClientSetup.of(1));
  }

  private static void register() {
    MachineRegistry.register(MachineConfiguration.load("classpath:machines.json"), new Random(7));
  }

  private static MonitoringMachine backendMachine(String scheduleKey) {
    return MachineRegistry.byScheduleKey(scheduleKey).orElseThrow();
  }

  /** The client's instance of the machine with the given display name. */
  private static MonitoringMachine machine(String displayName) {
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      if (machine.getDisplayName().equals(displayName)) {
        return machine;
      }
    }
    throw new AssertionError("no machine " + displayName);
  }

  @Test
  void overviewListsTheMachinesInLineOrderAndSwitchesItsLayout() {
    getBackend().activate();
    register();
    getClients(0).activate();
    MonitoringOverview overview = new MonitoringOverview();
    overview.init();

    List<String> names = new ArrayList<>();
    for (MonitoringMachine machine : overview.inLineOrder(overview.getMachines())) {
      names.add(machine.getDisplayName());
    }
    assertEquals(List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2",
        "MultiProcessingwithOven #1", "HighBay #1"), names);

    assertFalse(overview.isListView(), "cards come first");
    overview.showList().accept(null);
    assertTrue(overview.isListView());
    overview.showCards().accept(null);
    assertFalse(overview.isListView());
  }

  @Test
  void anEntryShowsNameAndStateAndOpensAndClosesItsDetails() {
    getBackend().activate();
    register();
    getClients(0).activate();
    MachineEntry entry = new MachineEntry();
    entry.setMachine(machine("HighBay #1"));
    entry.setAsRow(true);
    entry.init();

    assertEquals("HighBay #1", entry.getRowNameValue());
    assertEquals("HighBay #1", entry.getCardNameValue());
    assertFalse(entry.isDetailsOpen());
    entry.openDetails().accept(null);
    assertTrue(entry.isDetailsOpen());
    entry.closeDetails().accept(null);
    assertFalse(entry.isDetailsOpen());
  }

  @Test
  void detailsShowTheCommonValuesAndPickTheTypesSection() {
    getBackend().activate();
    register();
    MonitoringMachine belt = backendMachine("conveyorBelt");
    double temperature = belt.getTemperature();
    int rpm = belt.getRpm();

    getClients(0).activate();
    MachineDetails details = new MachineDetails();
    details.setMachine(machine("ConveyorBelt #1"));
    details.init();

    assertEquals("ConveyorBelt #1", details.getDetailsCardTitle());
    assertEquals(gui.logic.MachineFormat.celsius(temperature), details.getTemperatureValueValue());
    assertEquals("" + rpm, details.getRpmValueValue());
    assertEquals("Never", details.getLastMaintenanceValueValue());
    assertEquals("Unknown", details.getMaintenanceDueValueValue());
    assertTrue(details.isConveyorBelt(details.getMachine()));
    assertFalse(details.isSortingLine(details.getMachine()) || details.isVacuumGripper(details.getMachine())
        || details.isMultiProcessing(details.getMachine()) || details.isHighBay(details.getMachine()));
  }

  @Test
  void sortingLineValuesReadYesOrNo() {
    getBackend().activate();
    register();
    ((MonitoringSortingLine) backendMachine("sortingLine")).setCompressorRunning(true);

    getClients(0).activate();
    SortingLineDetails details = new SortingLineDetails();
    details.setSortingLine((MonitoringSortingLine) machine("SortingLine #1"));
    details.init();

    assertEquals("no", details.getConveyorRunningValueValue());
    assertEquals("yes", details.getCompressorRunningValueValue());
    assertEquals("no", details.getRedEjectorValueValue());
  }

  @Test
  void gripperValuesAreReadable() {
    getBackend().activate();
    register();
    MonitoringVacuumGripper gripper = (MonitoringVacuumGripper) backendMachine("vacuumGripper1");
    gripper.setActVerticalDown(true);
    gripper.setActRotLeft(true);
    gripper.setValve(true);
    gripper.setRotation(343.5294117647);
    gripper.setHeight(54);
    gripper.setForward(124);

    getClients(0).activate();
    VacuumGripperDetails details = new VacuumGripperDetails();
    details.setGripper((MonitoringVacuumGripper) machine("VacuumGripper #1"));
    details.init();

    assertEquals("down", details.getVerticalValueValue());
    assertEquals("left", details.getTurningValueValue());
    assertEquals("none", details.getArmValueValue());
    assertEquals("no", details.getCompressorOnValueValue());
    assertEquals("yes", details.getValveValueValue());
    assertEquals("343.53 °", details.getRotationValueValue());
    assertEquals("54 mm", details.getHeightValueValue());
    assertEquals("124 mm", details.getForwardValueValue());
  }

  @Test
  void gripperAxesPreferTheFirstNamedDirection() {
    getBackend().activate();
    register();
    MonitoringVacuumGripper gripper = (MonitoringVacuumGripper) backendMachine("vacuumGripper2");
    gripper.setActVerticalUp(true);
    gripper.setActVerticalDown(true);
    gripper.setActRotRight(true);
    gripper.setActRotLeft(true);
    gripper.setActArmOut(true);
    gripper.setActArmIn(true);

    getClients(0).activate();
    VacuumGripperDetails details = new VacuumGripperDetails();
    details.setGripper((MonitoringVacuumGripper) machine("VacuumGripper #2"));
    details.init();

    assertEquals("up", details.getVerticalValueValue());
    assertEquals("right", details.getTurningValueValue());
    assertEquals("out", details.getArmValueValue());
  }

  @Test
  void beltValuesShowTheDirection() {
    getBackend().activate();
    register();
    ((MonitoringConveyorBelt) backendMachine("conveyorBelt")).setConveyorRunning(true);

    getClients(0).activate();
    ConveyorBeltDetails details = new ConveyorBeltDetails();
    details.setBelt((MonitoringConveyorBelt) machine("ConveyorBelt #1"));
    details.init();

    assertEquals("backward", details.getDirectionValueValue());
    assertEquals("yes", details.getConveyorRunningValueValue());
  }

  @Test
  void multiProcessingShowsAllElevenValues() {
    getBackend().activate();
    register();
    MonitoringMultiProcessing station = (MonitoringMultiProcessing) backendMachine("multiProcessing");
    station.setSensOven(true);
    station.setCompressor(true);

    getClients(0).activate();
    MultiProcessingDetails details = new MultiProcessingDetails();
    details.setStation((MonitoringMultiProcessing) machine("MultiProcessingwithOven #1"));
    details.init();

    assertEquals(List.of("no", "no", "yes", "no", "no", "no", "no", "no", "no", "no", "yes"), List.of(
        details.getConveyorRunningValueValue(), details.getOvenInwardValueValue(), details.getSensOvenValueValue(),
        details.getOvenLightValueValue(), details.getGripperToOvenValueValue(),
        details.getTurntableVacuumValueValue(), details.getClockwiseValueValue(),
        details.getTurntableSawValueValue(), details.getSawValueValue(),
        details.getConveyorForwardValueValue(), details.getCompressorValueValue()));
  }

  @Test
  void highBayShowsAllFourValues() {
    getBackend().activate();
    register();
    ((MonitoringHighBay) backendMachine("highBay")).setActUp(true);

    getClients(0).activate();
    HighBayDetails details = new HighBayDetails();
    details.setHighBay((MonitoringHighBay) machine("HighBay #1"));
    details.init();

    assertEquals(List.of("no", "yes", "no", "no"), List.of(details.getDownValueValue(), details.getUpValueValue(),
        details.getCantileverForwardValueValue(), details.getCantileverBackwardValueValue()));
  }
}
