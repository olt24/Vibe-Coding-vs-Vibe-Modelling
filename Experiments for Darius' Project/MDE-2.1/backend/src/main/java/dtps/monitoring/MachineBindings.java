/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.MonitoringConveyorBelt;
import dtps.MonitoringHighBay;
import dtps.MonitoringMachine;
import dtps.MonitoringMultiProcessing;
import dtps.MonitoringSortingLine;
import dtps.MonitoringVacuumGripper;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.function.BiConsumer;
import java.util.function.Function;

/**
 * The only place that maps the attributes of a {@link MachineSnapshot} to the domain model:
 * for every attribute of SRS Table 3.1 its getter and setter.
 */
@jsweet.lang.Erased
public final class MachineBindings {

  /** Reads and writes one attribute of a domain machine. */
  @jsweet.lang.Erased
  public record Binding(String attribute, Function<MonitoringMachine, Object> get,
                        BiConsumer<MonitoringMachine, Object> set) {
  }

  private static final Map<MachineKind, List<Binding>> BINDINGS = new EnumMap<>(MachineKind.class);

  static {
    BINDINGS.put(MachineKind.SORTING_LINE, List.of(
        flag(MonitoringSortingLine.class, "conveyorRunning",
            MonitoringSortingLine::isConveyorRunning, MonitoringSortingLine::setConveyorRunning),
        flag(MonitoringSortingLine.class, "compressorRunning",
            MonitoringSortingLine::isCompressorRunning, MonitoringSortingLine::setCompressorRunning),
        flag(MonitoringSortingLine.class, "actRedEjector",
            MonitoringSortingLine::isActRedEjector, MonitoringSortingLine::setActRedEjector)));

    BINDINGS.put(MachineKind.VACUUM_GRIPPER, List.of(
        flag(MonitoringVacuumGripper.class, "actVerticalUp",
            MonitoringVacuumGripper::isActVerticalUp, MonitoringVacuumGripper::setActVerticalUp),
        flag(MonitoringVacuumGripper.class, "actVerticalDown",
            MonitoringVacuumGripper::isActVerticalDown, MonitoringVacuumGripper::setActVerticalDown),
        flag(MonitoringVacuumGripper.class, "actRotRight",
            MonitoringVacuumGripper::isActRotRight, MonitoringVacuumGripper::setActRotRight),
        flag(MonitoringVacuumGripper.class, "actRotLeft",
            MonitoringVacuumGripper::isActRotLeft, MonitoringVacuumGripper::setActRotLeft),
        flag(MonitoringVacuumGripper.class, "actArmOut",
            MonitoringVacuumGripper::isActArmOut, MonitoringVacuumGripper::setActArmOut),
        flag(MonitoringVacuumGripper.class, "actArmIn",
            MonitoringVacuumGripper::isActArmIn, MonitoringVacuumGripper::setActArmIn),
        flag(MonitoringVacuumGripper.class, "compressorOn",
            MonitoringVacuumGripper::isCompressorOn, MonitoringVacuumGripper::setCompressorOn),
        flag(MonitoringVacuumGripper.class, "valve",
            MonitoringVacuumGripper::isValve, MonitoringVacuumGripper::setValve),
        binding(MonitoringVacuumGripper.class, Double.class, "rotation",
            MonitoringVacuumGripper::getRotation, MonitoringVacuumGripper::setRotation),
        binding(MonitoringVacuumGripper.class, Integer.class, "height",
            MonitoringVacuumGripper::getHeight, MonitoringVacuumGripper::setHeight),
        binding(MonitoringVacuumGripper.class, Integer.class, "forward",
            MonitoringVacuumGripper::getForward, MonitoringVacuumGripper::setForward)));

    BINDINGS.put(MachineKind.CONVEYOR_BELT, List.of(
        flag(MonitoringConveyorBelt.class, "forward",
            MonitoringConveyorBelt::isForward, MonitoringConveyorBelt::setForward),
        flag(MonitoringConveyorBelt.class, "conveyorRunning",
            MonitoringConveyorBelt::isConveyorRunning, MonitoringConveyorBelt::setConveyorRunning)));

    BINDINGS.put(MachineKind.MULTI_PROCESSING, List.of(
        flag(MonitoringMultiProcessing.class, "conveyorRunning",
            MonitoringMultiProcessing::isConveyorRunning, MonitoringMultiProcessing::setConveyorRunning),
        flag(MonitoringMultiProcessing.class, "actOvenInward",
            MonitoringMultiProcessing::isActOvenInward, MonitoringMultiProcessing::setActOvenInward),
        flag(MonitoringMultiProcessing.class, "sensOven",
            MonitoringMultiProcessing::isSensOven, MonitoringMultiProcessing::setSensOven),
        flag(MonitoringMultiProcessing.class, "ovenLight",
            MonitoringMultiProcessing::isOvenLight, MonitoringMultiProcessing::setOvenLight),
        flag(MonitoringMultiProcessing.class, "actGripperToOven",
            MonitoringMultiProcessing::isActGripperToOven, MonitoringMultiProcessing::setActGripperToOven),
        flag(MonitoringMultiProcessing.class, "sensTurntablePosVacuum",
            MonitoringMultiProcessing::isSensTurntablePosVacuum,
            MonitoringMultiProcessing::setSensTurntablePosVacuum),
        flag(MonitoringMultiProcessing.class, "actRotClockwise",
            MonitoringMultiProcessing::isActRotClockwise, MonitoringMultiProcessing::setActRotClockwise),
        flag(MonitoringMultiProcessing.class, "sensTurntablePosSaw",
            MonitoringMultiProcessing::isSensTurntablePosSaw, MonitoringMultiProcessing::setSensTurntablePosSaw),
        flag(MonitoringMultiProcessing.class, "actSaw",
            MonitoringMultiProcessing::isActSaw, MonitoringMultiProcessing::setActSaw),
        flag(MonitoringMultiProcessing.class, "conveyorForward",
            MonitoringMultiProcessing::isConveyorForward, MonitoringMultiProcessing::setConveyorForward),
        flag(MonitoringMultiProcessing.class, "compressor",
            MonitoringMultiProcessing::isCompressor, MonitoringMultiProcessing::setCompressor)));

    BINDINGS.put(MachineKind.HIGH_BAY, List.of(
        flag(MonitoringHighBay.class, "actDown", MonitoringHighBay::isActDown, MonitoringHighBay::setActDown),
        flag(MonitoringHighBay.class, "actUp", MonitoringHighBay::isActUp, MonitoringHighBay::setActUp),
        flag(MonitoringHighBay.class, "actCantileverForward",
            MonitoringHighBay::isActCantileverForward, MonitoringHighBay::setActCantileverForward),
        flag(MonitoringHighBay.class, "actCantileverBackward",
            MonitoringHighBay::isActCantileverBackward, MonitoringHighBay::setActCantileverBackward)));
  }

  private MachineBindings() {
  }

  public static List<Binding> of(MachineKind kind) {
    return BINDINGS.get(kind);
  }

  public static MachineKind kindOf(MonitoringMachine machine) {
    if (machine instanceof MonitoringSortingLine) {
      return MachineKind.SORTING_LINE;
    }
    if (machine instanceof MonitoringVacuumGripper) {
      return MachineKind.VACUUM_GRIPPER;
    }
    if (machine instanceof MonitoringConveyorBelt) {
      return MachineKind.CONVEYOR_BELT;
    }
    if (machine instanceof MonitoringMultiProcessing) {
      return MachineKind.MULTI_PROCESSING;
    }
    if (machine instanceof MonitoringHighBay) {
      return MachineKind.HIGH_BAY;
    }
    throw new IllegalArgumentException("unsupported machine " + machine.getClass().getName());
  }

  private static <M extends MonitoringMachine> Binding flag(
      Class<M> type, String attribute, Function<M, Boolean> get, BiConsumer<M, Boolean> set) {
    return binding(type, Boolean.class, attribute, get, set);
  }

  private static <M extends MonitoringMachine, V> Binding binding(
      Class<M> type, Class<V> valueType, String attribute, Function<M, V> get, BiConsumer<M, V> set) {
    return new Binding(attribute,
        machine -> get.apply(type.cast(machine)),
        (machine, value) -> set.accept(type.cast(machine), valueType.cast(value)));
  }
}
