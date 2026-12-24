/* (c) https://github.com/MontiCore/monticore */

package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import org.junit.jupiter.api.Test;

/** One test per rule of SRS Table 3.1. */
class MessageProcessorRulesTest extends ProcessorTestBase {

  private static final String SORTING = "SortingLine01";
  private static final String GRIPPER1 = "VacuumGripper01";
  private static final String GRIPPER2 = "VacuumGripper02";
  private static final String BELT = "ConveyorBelt01";
  private static final String MULTI = "MultiProcessing01";
  private static final String HIGH_BAY = "HighBay01";

  private void command(String text) {
    send(SORTING, "command", text, T1);
  }

  // --- isExecuting / state, all machine types ---

  @Test
  void isExecutingSetsRunningAndIdleForEveryMachine() {
    for (String machine : MachineCatalog.machineNames()) {
      send(machine, "isExecuting", true, T1);
      assertEquals(MachineState.RUNNING, state.get(machine).getState(), machine);
      send(machine, "isExecuting", false, T2);
      assertEquals(MachineState.IDLE, state.get(machine).getState(), machine);
    }
  }

  @Test
  void overheatedNeverResultsFromAMessage() {
    for (String machine : MachineCatalog.machineNames()) {
      send(machine, "isExecuting", true, T1);
      assertTrue(state.get(machine).getState() != MachineState.OVERHEATED);
    }
  }

  // --- SortingLine ---

  @Test
  void motorConveyorSetsConveyorRunning() {
    send(SORTING, "sortingLineActMotorConveyor", true, T1);
    assertTrue(state.get(SORTING).isConveyorRunning());
    send(SORTING, "sortingLineActMotorConveyor", false, T2);
    assertFalse(state.get(SORTING).isConveyorRunning());
  }

  @Test
  void commandSetsTheColour() {
    command("COMMAND SORTING 4 EJECT [<Color.RED: 1>]");
    assertEquals(Colour.RED, state.get(SORTING).getColorPresent());
    command("COMMAND SORTING 4 EJECT [<Color.BLUE: 2>]");
    assertEquals(Colour.BLUE, state.get(SORTING).getColorPresent());
    command("COMMAND SORTING 4 EJECT [<Color.WHITE: 3>]");
    assertEquals(Colour.WHITE, state.get(SORTING).getColorPresent());
  }

  @Test
  void commandWithoutColourKeepsTheColourButIsAccepted() {
    command("COMMAND SORTING 4 EJECT [<Color.RED: 1>]");
    command("COMMAND SORTING 1 STOP");

    assertEquals(Colour.RED, state.get(SORTING).getColorPresent());
    assertEquals(2, processor.getProcessed());
  }

  @Test
  void ejectorsSetTheBranchFromTheColourPresent() {
    command("EJECT [<Color.RED: 1>]");
    send(SORTING, "sortingLineActRedEjector", true, T1);
    assertEquals(Branch.MIDDLE, state.get(SORTING).getEjectedToBranch());

    command("EJECT [<Color.BLUE: 2>]");
    send(SORTING, "sortingLineActBlueEjector", true, T1);
    assertEquals(Branch.LEFT, state.get(SORTING).getEjectedToBranch());

    command("EJECT [<Color.WHITE: 3>]");
    send(SORTING, "sortingLineActWhiteEjector", true, T1);
    assertEquals(Branch.RIGHT, state.get(SORTING).getEjectedToBranch());
  }

  @Test
  void ejectorIsIgnoredWhileNoColourIsPresent() {
    send(SORTING, "sortingLineActRedEjector", true, T1);
    assertEquals(Branch.NONE, state.get(SORTING).getEjectedToBranch());
  }

  @Test
  void falseEjectorValueLeavesTheBranchUnchanged() {
    command("EJECT [<Color.RED: 1>]");
    send(SORTING, "sortingLineActRedEjector", true, T1);
    send(SORTING, "sortingLineActRedEjector", false, T2);
    send(SORTING, "sortingLineActBlueEjector", false, T2);
    assertEquals(Branch.MIDDLE, state.get(SORTING).getEjectedToBranch());
  }

  // --- VacuumGripper ---

  @Test
  void rotationIsConvertedToDegrees() {
    send(GRIPPER2, "vacuumSensRotEncoderCounter", 1000, T1);
    assertEquals(1000 / 61.2 * 360 % 360, state.get(GRIPPER2).getRotation(), 1e-9);
    assertEquals(122.4, state.get(GRIPPER2).getRotation(), 0.05);
    send(GRIPPER2, "vacuumSensRotEncoderCounter", 21.2, T1);
    assertEquals(124.7, state.get(GRIPPER2).getRotation(), 0.05);
  }

  @Test
  void rotationIsKeptInZeroToThreeSixty() {
    send(GRIPPER1, "vacuumSensRotEncoderCounter", 61.2, T1);
    assertEquals(0.0, state.get(GRIPPER1).getRotation(), 1e-9);
    send(GRIPPER1, "vacuumSensRotEncoderCounter", -10, T1);
    double r = state.get(GRIPPER1).getRotation();
    assertTrue(r >= 0 && r < 360, "rotation " + r);
    assertEquals(360 + (-10 / 61.2 * 360) % 360, r, 1e-9);
  }

  @Test
  void heightAndForwardAreConvertedToMillimetres() {
    send(GRIPPER2, "vacuumSensVerticalEncoderCounter", 810, T1);
    send(GRIPPER2, "vacuumSensArmEncoderCounter", 1870, T1);
    assertEquals(54, state.get(GRIPPER2).getHeight());
    assertEquals(125, state.get(GRIPPER2).getForwardMm());
  }

  @Test
  void decimalCountersAreAccepted() {
    send(GRIPPER1, "vacuumSensVerticalEncoderCounter", 810.4, T1);
    assertEquals(54, state.get(GRIPPER1).getHeight());
    assertEquals(0, processor.getErrors());
  }

  // --- ConveyorBelt ---

  @Test
  void conveyorForwardIsStoredAsReceived() {
    send(BELT, "conveyorActForward", true, T1);
    assertTrue(state.get(BELT).isBeltForward());
    send(BELT, "conveyorActForward", false, T2);
    assertFalse(state.get(BELT).isBeltForward());
  }

  @Test
  void beltIsExecutingAlsoSetsConveyorRunning() {
    send(BELT, "isExecuting", true, T1);
    assertTrue(state.get(BELT).isConveyorRunning());
    assertEquals(MachineState.RUNNING, state.get(BELT).getState());
    send(BELT, "isExecuting", false, T2);
    assertFalse(state.get(BELT).isConveyorRunning());
  }

  @Test
  void isExecutingDoesNotSetConveyorRunningOnOtherTypes() {
    send(HIGH_BAY, "isExecuting", true, T1);
    send(GRIPPER1, "isExecuting", true, T1);
    assertFalse(state.get(HIGH_BAY).isConveyorRunning());
    assertFalse(state.get(GRIPPER1).isConveyorRunning());
  }

  // --- MultiProcessing ---

  @Test
  void gripperPositionFollowsTheTrueSignals() {
    send(MULTI, "multiProcessingSensVacuumGripperAtOven", true, T1);
    assertEquals(GripperPosition.OVEN, state.get(MULTI).getGripperPosition());
    send(MULTI, "multiProcessingActGripperToTurntable", true, T1);
    assertEquals(GripperPosition.MOVING, state.get(MULTI).getGripperPosition());
    send(MULTI, "multiProcessingSensVacuumGripperAtTurntable", true, T1);
    assertEquals(GripperPosition.TURNTABLE, state.get(MULTI).getGripperPosition());
    send(MULTI, "multiProcessingActGripperToOven", true, T1);
    assertEquals(GripperPosition.MOVING, state.get(MULTI).getGripperPosition());
  }

  @Test
  void falseGripperSignalsLeaveThePositionUnchanged() {
    send(MULTI, "multiProcessingSensVacuumGripperAtTurntable", true, T1);
    send(MULTI, "multiProcessingSensVacuumGripperAtOven", false, T2);
    send(MULTI, "multiProcessingActGripperToOven", false, T2);
    send(MULTI, "multiProcessingActGripperToTurntable", false, T2);
    assertEquals(GripperPosition.TURNTABLE, state.get(MULTI).getGripperPosition());
  }

  @Test
  void multiProcessingBooleansComeFromTheirSignals() {
    send(MULTI, "multiProcessingSensTurntablePosVacuum", true, T1);
    assertTrue(state.get(MULTI).isTurntablePosVacuum());
    send(MULTI, "multiProcessingSensTurntablePosBelt", true, T1);
    assertTrue(state.get(MULTI).isTurntablePosBelt());
    send(MULTI, "multiProcessingSensTurntablePosSaw", true, T1);
    assertTrue(state.get(MULTI).isTurntablePosSaw());
    send(MULTI, "multiProcessingSensOven", true, T1);
    assertTrue(state.get(MULTI).isSensOven());
    send(MULTI, "multiProcessingOvenLight", true, T1);
    assertTrue(state.get(MULTI).isOvenLight());
    send(MULTI, "multiProcessingCompressor", true, T1);
    assertTrue(state.get(MULTI).isCompressorOn());

    send(MULTI, "multiProcessingSensOven", false, T2);
    assertFalse(state.get(MULTI).isSensOven());
    assertTrue(state.get(MULTI).isCompressorOn());
  }

  // --- HighBay ---

  @Test
  void cantileverUpAndDownComeFromHighbayActUpAndDown() {
    send(HIGH_BAY, "highbayActUp", true, T1);
    assertTrue(state.get(HIGH_BAY).isCantileverUp());
    assertFalse(state.get(HIGH_BAY).isCantileverDown());

    send(HIGH_BAY, "highbayActDown", true, T1);
    assertTrue(state.get(HIGH_BAY).isCantileverDown());

    send(HIGH_BAY, "highbayActUp", false, T2);
    assertFalse(state.get(HIGH_BAY).isCantileverUp());
    assertTrue(state.get(HIGH_BAY).isCantileverDown());
  }

  @Test
  void otherHighBayBooleansComeFromTheirSignals() {
    send(HIGH_BAY, "highbayActCantileverForward", true, T1);
    send(HIGH_BAY, "highbayActCantileverBackward", true, T1);
    send(HIGH_BAY, "highbayActConveyorForward", true, T1);
    send(HIGH_BAY, "highbayActConveyorBackward", true, T1);

    MachineRecord r = state.get(HIGH_BAY);
    assertTrue(r.isCantileverForward());
    assertTrue(r.isCantileverBackward());
    assertTrue(r.isConveyorForward());
    assertTrue(r.isConveyorBackward());
    assertFalse(r.isCantileverUp());
  }

  @Test
  void highBayEncoderCountsAreWholeNumbers() {
    send(HIGH_BAY, "highbaySensHorizontalEncoderCounter", 1500, T1);
    send(HIGH_BAY, "highbaySensVerticalEncoderCounter", 322.6, T1);

    assertEquals(1500, state.get(HIGH_BAY).getHorizontal());
    assertEquals(323, state.get(HIGH_BAY).getHeight());
  }

  @Test
  void vacuumGripperHeightDoesNotAffectHighBayHeight() {
    send(GRIPPER1, "vacuumSensVerticalEncoderCounter", 810, T1);
    assertEquals(0, state.get(HIGH_BAY).getHeight());
  }
}
