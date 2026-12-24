/* (c) https://github.com/MontiCore/monticore */

package gui.common;

import dtps.DtpsManager;
import dtps.MachineConfig;
import dtps.MachineRegistry;
import dtps.MachineState;
import dtps.MonitoringConveyorBelt;
import dtps.MonitoringHighBay;
import dtps.MonitoringMachine;
import dtps.MonitoringMultiProcessing;
import dtps.MonitoringSortingLine;
import dtps.MonitoringVacuumGripper;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;

/** The rendered texts of the details and the state badge, as a simulated client sees them. */
class MachineDetailsTest extends DtpsMockTestSetup {

  MachineDetailsTest() {
    super(ClientSetup.of(1));
  }

  private void register() {
    getBackend().activate();
    MachineRegistry.register(MachineConfig.load("classpath:machines.json"), new Random(1));
    getClients(0).activate();
  }

  private static <M extends MonitoringMachine> M first(Class<M> type) {
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      if (type.isInstance(machine)) {
        return type.cast(machine);
      }
    }
    throw new AssertionError("no " + type.getSimpleName());
  }

  private static MachineDetails detailsOf(MonitoringMachine machine) {
    MachineDetails details = new MachineDetails();
    details.setMachine(machine);
    details.init();
    return details;
  }

  /** "Label=value" for every row, as the view renders them. */
  private static List<String> rows(MachineDetails details) {
    List<String> rows = new ArrayList<>();
    for (String label : details.getDetailLabels()) {
      rows.add(details.getDetailLabelValue(label) + "=" + details.getDetailValueValue(label));
    }
    return rows;
  }

  @Test
  void rendersNameCommonValuesAndTypeValuesOfEveryType() {
    register();
    List<Class<? extends MonitoringMachine>> types = List.of(MonitoringSortingLine.class,
        MonitoringVacuumGripper.class, MonitoringConveyorBelt.class, MonitoringMultiProcessing.class,
        MonitoringHighBay.class);
    List<Integer> typeRows = List.of(3, 8, 2, 11, 4);

    for (int i = 0; i < types.size(); i++) {
      MonitoringMachine machine = first(types.get(i));
      MachineDetails details = detailsOf(machine);

      assertEquals(machine.getDisplayName(), details.getDetailsNameValue());
      assertSame(machine, details.getDetailsStateMachine());
      List<String> rows = rows(details);
      assertEquals(4 + typeRows.get(i), rows.size(), types.get(i).getSimpleName());
      assertEquals(List.of("Last maintenance=Never", "Maintenance due=Unknown"), rows.subList(2, 4));
      assertEquals("RPM=" + machine.getRpm(), rows.get(1));
    }
  }

  private static String text(MachineDetails details, String label) {
    return details.getDetailValueValue(label);
  }

  @Test
  void rendersEveryReadableFormRule() {
    register();

    // booleans read yes or no
    MonitoringHighBay bay = first(MonitoringHighBay.class);
    MachineDetails bayDetails = detailsOf(bay);
    assertEquals("no", text(bayDetails, "Up"));
    bay.setActUp(true);
    assertEquals("yes", text(bayDetails, "Up"));

    // the belt's forward is its direction
    MonitoringConveyorBelt belt = first(MonitoringConveyorBelt.class);
    MachineDetails beltDetails = detailsOf(belt);
    assertEquals("backward", text(beltDetails, "Direction"));
    belt.setForward(true);
    assertEquals("forward", text(beltDetails, "Direction"));

    // each gripper axis is one value; with both signals the first wins
    MonitoringVacuumGripper gripper = first(MonitoringVacuumGripper.class);
    MachineDetails details = detailsOf(gripper);
    assertEquals(List.of("none", "none", "none"), axes(details));
    gripper.setActVerticalDown(true);
    gripper.setActRotLeft(true);
    gripper.setActArmIn(true);
    assertEquals(List.of("down", "left", "in"), axes(details));
    gripper.setActVerticalUp(true);
    gripper.setActRotRight(true);
    gripper.setActArmOut(true);
    assertEquals(List.of("up", "right", "out"), axes(details), "both signals set");
    gripper.setActVerticalDown(false);
    gripper.setActRotLeft(false);
    gripper.setActArmIn(false);
    assertEquals(List.of("up", "right", "out"), axes(details), "first signal only");

    // degrees with two decimals, positions in mm, temperature in degrees Celsius
    gripper.setRotation(124.70588235294117);
    gripper.setHeight(54);
    gripper.setForward(0);
    gripper.setTemperature(65.0);
    assertEquals("124.71°", text(details, "Rotation"));
    assertEquals("54 mm", text(details, "Height"));
    assertEquals("0 mm", text(details, "Forward"));
    assertEquals("65.00 °C", text(details, "Temperature"));
  }

  private static List<String> axes(MachineDetails details) {
    return List.of(text(details, "Vertical axis"), text(details, "Rotation axis"), text(details, "Arm axis"));
  }

  @Test
  void followsAChangeOfTheMachineOnTheBackend() {
    register();
    MonitoringVacuumGripper gripper = first(MonitoringVacuumGripper.class);
    MachineDetails details = detailsOf(gripper);
    List<String> labels = details.getDetailLabels();
    assertEquals("0 mm", details.getDetailValueValue("Forward"));

    getBackend().activate();
    MonitoringVacuumGripper original = first(MonitoringVacuumGripper.class);
    original.setForward(124);
    original.setActArmOut(true);
    original.setRotation(296.4705882352941);
    original.setTemperature(47.5);
    getClients(0).activate();

    assertEquals("124 mm", details.getDetailValueValue("Forward"));
    assertEquals("out", details.getDetailValueValue("Arm axis"));
    assertEquals("296.47°", details.getDetailValueValue("Rotation"));
    assertEquals("47.50 °C", details.getDetailValueValue("Temperature"));
    assertSame(labels, details.getDetailLabels(), "the rows are not rebuilt");
  }

  @Test
  void rendersNothingWhileItsMachineHasNotArrived() {
    MachineDetails details = new MachineDetails();
    assertEquals(List.of(), details.getDetailLabels());
    assertEquals("", details.getDetailText("Temperature"));

    StateBadge badge = new StateBadge();
    assertEquals(0, shownBadges(badge).size());
  }

  private static List<String> shownBadges(StateBadge badge) {
    List<String> shown = new ArrayList<>();
    if (badge.showsStopped()) {
      shown.add(badge.getBadgeStoppedValue());
    }
    if (badge.showsRunning()) {
      shown.add(badge.getBadgeRunningValue());
    }
    if (badge.showsUninitializedIdle()) {
      shown.add(badge.getBadgeUninitializedIdleValue());
    }
    if (badge.showsInitializedIdle()) {
      shown.add(badge.getBadgeInitializedIdleValue());
    }
    if (badge.showsUninitializedActive()) {
      shown.add(badge.getBadgeUninitializedActiveValue());
    }
    if (badge.showsInitializedActive()) {
      shown.add(badge.getBadgeInitializedActiveValue());
    }
    if (badge.showsError()) {
      shown.add(badge.getBadgeErrorValue());
    }
    return shown;
  }

  @Test
  void theBadgeShowsExactlyTheNameOfTheCurrentState() {
    register();
    StateBadge badge = new StateBadge();
    badge.setMachine(first(MonitoringHighBay.class));
    badge.init();

    for (MachineState state : MachineState.values()) {
      getBackend().activate();
      first(MonitoringHighBay.class).setState(state);
      getClients(0).activate();

      assertEquals(List.of(state.name()), shownBadges(badge));
    }
  }
}
