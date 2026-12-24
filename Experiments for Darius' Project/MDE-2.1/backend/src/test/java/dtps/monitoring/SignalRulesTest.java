/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.MachineState;
import dtps.ingestion.SignalEvent;
import dtps.ingestion.SignalValue;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.EnumSource;
import org.junit.jupiter.params.provider.MethodSource;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.stream.Stream;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SignalRulesTest {

  private static MachineSnapshot machine(MachineKind kind) {
    return new MachineSnapshot(kind, "topic", "name", 1, 1);
  }

  private static boolean send(MachineSnapshot machine, String signal, SignalValue value) {
    return SignalRules.apply(machine, new SignalEvent(machine.mqttTopic(), signal, value, 0));
  }

  private static boolean send(MachineSnapshot machine, String signal, boolean value) {
    return send(machine, signal, new SignalValue.Flag(value));
  }

  private static boolean send(MachineSnapshot machine, String signal, long counter) {
    return send(machine, signal, new SignalValue.IntegerValue(counter));
  }

  private static boolean feedback(MachineSnapshot machine, String status) {
    return send(machine, "machine_feedback", new SignalValue.Feedback("MACHINE_FEEDBACK", status, ""));
  }

  /** The attributes that differ from their initial values. */
  private static Map<String, Object> changed(MachineSnapshot machine) {
    return machine.values().entrySet().stream()
        .filter(e -> !e.getValue().equals(machine.kind().initialValues().get(e.getKey())))
        .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue));
  }

  /** Table 3.1: type, signal, and the only attribute it sets. */
  static Stream<Arguments> copiedFlags() {
    return Stream.of(
        "SORTING_LINE sortingLineActMotorConveyor conveyorRunning",
        "SORTING_LINE sortingLineActCompressorOn compressorRunning",
        "SORTING_LINE sortingLineActRedEjector actRedEjector",
        "VACUUM_GRIPPER vacuumActVerticalUp actVerticalUp",
        "VACUUM_GRIPPER vacuumActVerticalDown actVerticalDown",
        "VACUUM_GRIPPER vacuumActRotRight actRotRight",
        "VACUUM_GRIPPER vacuumActRotLeft actRotLeft",
        "VACUUM_GRIPPER vacuumActArmOut actArmOut",
        "VACUUM_GRIPPER vacuumActArmIn actArmIn",
        "VACUUM_GRIPPER vacuumActCompressorOn compressorOn",
        "VACUUM_GRIPPER vacuumActValve valve",
        "MULTI_PROCESSING multiProcessingActOvenInward actOvenInward",
        "MULTI_PROCESSING multiProcessingSensOven sensOven",
        "MULTI_PROCESSING multiProcessingOvenLight ovenLight",
        "MULTI_PROCESSING multiProcessingActGripperToOven actGripperToOven",
        "MULTI_PROCESSING multiProcessingSensTurntablePosVacuum sensTurntablePosVacuum",
        "MULTI_PROCESSING multiProcessingActRotClockwise actRotClockwise",
        "MULTI_PROCESSING multiProcessingSensTurntablePosSaw sensTurntablePosSaw",
        "MULTI_PROCESSING multiProcessingActSaw actSaw",
        "MULTI_PROCESSING multiProcessingActConveyorForward conveyorForward",
        "MULTI_PROCESSING multiProcessingCompressor compressor",
        "HIGH_BAY highbayActDown actDown",
        "HIGH_BAY highbayActUp actUp",
        "HIGH_BAY highbayActCantileverForward actCantileverForward",
        "HIGH_BAY highbayActCantileverBackward actCantileverBackward")
        .map(row -> row.split(" "))
        .map(row -> Arguments.of(MachineKind.valueOf(row[0]), row[1], row[2]));
  }

  @ParameterizedTest
  @MethodSource("copiedFlags")
  void anActuatorSignalSetsExactlyItsAttributeToTheReceivedValue(MachineKind kind, String signal,
                                                                String attribute) {
    MachineSnapshot machine = machine(kind);

    assertFalse(send(machine, signal, true));
    assertEquals(Map.of(attribute, true), changed(machine));
    send(machine, signal, false);
    assertEquals(Map.of(), changed(machine));
    assertEquals(MachineState.STOPPED, machine.state());
  }

  @ParameterizedTest
  @EnumSource(MachineKind.class)
  void aSignalWithoutARuleForTheTypeChangesNothing(MachineKind kind) {
    MachineSnapshot machine = machine(kind);
    // every rule's signal that belongs to another type, and signals of M-1 without any rule
    copiedFlags().map(Arguments::get).filter(row -> row[0] != kind)
        .forEach(row -> send(machine, (String) row[1], true));
    if (kind != MachineKind.CONVEYOR_BELT) {
      send(machine, "conveyorActForward", true);
      send(machine, "conveyorActBackward", true);
    }
    if (kind != MachineKind.VACUUM_GRIPPER) {
      send(machine, "vacuumSensRotEncoderCounter", 100);
      send(machine, "vacuumSensArmEncoderCounter", 100);
    }
    for (String unlisted : List.of("vacuumSensVerticalEndUp", "multiProcessingActRotCounterclockwise",
        "multiProcessingSensEndConveyor", "highbayActConveyorForward", "highbaySensInside",
        "sortingLineActWhiteEjector", "conveyorSensFeed")) {
      send(machine, unlisted, true);
    }
    send(machine, "highbaySensVerticalEncoderCounter", 500);
    send(machine, "command", new SignalValue.Text("x"));

    assertEquals(Map.of(), changed(machine));
    assertEquals(MachineState.STOPPED, machine.state());
  }

  @ParameterizedTest
  @EnumSource(MachineKind.class)
  void isExecutingSetsTheStateOfEveryType(MachineKind kind) {
    MachineSnapshot machine = machine(kind);

    assertTrue(send(machine, "isExecuting", true));
    assertEquals(MachineState.RUNNING, machine.state());
    assertFalse(send(machine, "isExecuting", true), "no change");
    assertTrue(send(machine, "isExecuting", false));
    assertEquals(MachineState.STOPPED, machine.state());
    assertTrue(send(machine, "isExecuting", new SignalValue.Unreadable()));
    assertEquals(MachineState.ERROR, machine.state());
    assertTrue(send(machine, "isExecuting", true));
    assertEquals(MachineState.RUNNING, machine.state());
  }

  @ParameterizedTest
  @CsvSource({"STOPPED", "RUNNING", "UNINITIALIZED_IDLE", "INITIALIZED_IDLE", "ERROR"})
  void feedbackSetsTheStateItNames(MachineState state) {
    MachineSnapshot machine = machine(MachineKind.HIGH_BAY);
    feedback(machine, state == MachineState.ERROR ? "RUNNING" : "ERROR");

    assertTrue(feedback(machine, state.name()));
    assertEquals(state, machine.state());
  }

  @ParameterizedTest
  @CsvSource({"UNINITIALIZED_ACTIVE", "INITIALIZED_ACTIVE", "MUST_CONTINUE", "initialized_idle", "''"})
  void otherFeedbackStatusesAreIgnored(String status) {
    MachineSnapshot machine = machine(MachineKind.HIGH_BAY);
    feedback(machine, "INITIALIZED_IDLE");

    assertFalse(feedback(machine, status));
    assertEquals(MachineState.INITIALIZED_IDLE, machine.state());
  }

  @Test
  void isExecutingFalseStopsTheConveyorOfTheSortingLine() {
    MachineSnapshot line = machine(MachineKind.SORTING_LINE);
    send(line, "sortingLineActMotorConveyor", true);
    send(line, "sortingLineActCompressorOn", true);

    send(line, "isExecuting", true);
    assertEquals(true, line.value("conveyorRunning"));
    send(line, "isExecuting", new SignalValue.Unreadable());
    assertEquals(true, line.value("conveyorRunning"), "unreadable changes only the state");
    send(line, "isExecuting", false);
    assertEquals(false, line.value("conveyorRunning"));
    assertEquals(true, line.value("compressorRunning"));
  }

  @Test
  void conveyorRunningOfTheMultiProcessingStationTakesTheIsExecutingValue() {
    MachineSnapshot station = machine(MachineKind.MULTI_PROCESSING);

    send(station, "isExecuting", true);
    assertEquals(true, station.value("conveyorRunning"));
    send(station, "isExecuting", new SignalValue.Unreadable());
    assertEquals(true, station.value("conveyorRunning"));
    send(station, "isExecuting", false);
    assertEquals(false, station.value("conveyorRunning"));
  }

  @Test
  void theBeltRunsWhileTheLatestValueOfEitherActuatorIsTrue() {
    MachineSnapshot belt = machine(MachineKind.CONVEYOR_BELT);

    send(belt, "conveyorActForward", true);
    assertEquals(List.of(true, true), List.of(belt.value("forward"), belt.value("conveyorRunning")));
    send(belt, "conveyorActBackward", true);
    send(belt, "conveyorActForward", false);
    assertEquals(List.of(false, true), List.of(belt.value("forward"), belt.value("conveyorRunning")));
    send(belt, "conveyorActBackward", false);
    assertEquals(false, belt.value("conveyorRunning"));
  }

  @Test
  void isExecutingFalseStopsTheBeltAndALaterActuatorSignalUsesBothLatestValues() {
    MachineSnapshot belt = machine(MachineKind.CONVEYOR_BELT);
    send(belt, "conveyorActForward", true);

    send(belt, "isExecuting", false);
    assertEquals(false, belt.value("conveyorRunning"));
    assertEquals(true, belt.value("forward"));
    send(belt, "conveyorActBackward", false); // the forward actuator is still on
    assertEquals(true, belt.value("conveyorRunning"));
  }

  @Test
  void computesTheGripperPositionFromTheCounters() {
    MachineSnapshot gripper = machine(MachineKind.VACUUM_GRIPPER);

    send(gripper, "vacuumSensRotEncoderCounter", 2690);
    send(gripper, "vacuumSensVerticalEncoderCounter", 810);
    send(gripper, "vacuumSensArmEncoderCounter", 1860);

    assertEquals(343.5294, (double) gripper.value("rotation"), 0.0001);
    assertEquals(54, gripper.value("height"));
    assertEquals(124, gripper.value("forward"));
  }

  @ParameterizedTest
  @CsvSource({"0,0", "612,0", "153,180", "-153,180", "-1,354.1176470588", "62,4.7058823529"})
  void rotationStaysWithin0And360(long count, double degrees) {
    assertEquals(degrees, SignalRules.rotation(count), 1e-6);
    assertTrue(SignalRules.rotation(count) >= 0 && SignalRules.rotation(count) < 360);
  }

  @ParameterizedTest
  @CsvSource({"0,0", "7,0", "8,1", "22,1", "23,2", "1900,127", "-23,-2", "9223372036854775807,2147483647"})
  void millimetresAreRounded(long count, int millimetres) {
    assertEquals(millimetres, SignalRules.millimetres(count));
  }
}
