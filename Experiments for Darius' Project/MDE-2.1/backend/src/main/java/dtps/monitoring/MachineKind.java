/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** The machine types of SRS Table 3.1 with the attributes of each and their initial values. */
@jsweet.lang.Erased
public enum MachineKind {

  SORTING_LINE(flags("conveyorRunning", "compressorRunning", "actRedEjector")),

  VACUUM_GRIPPER(with(flags("actVerticalUp", "actVerticalDown", "actRotRight", "actRotLeft",
      "actArmOut", "actArmIn", "compressorOn", "valve"),
      Map.entry("rotation", 0.0), Map.entry("height", 0), Map.entry("forward", 0))),

  /** {@code forward} of the belt is a direction, unlike that of the gripper, which is a length. */
  CONVEYOR_BELT(flags("forward", "conveyorRunning")),

  MULTI_PROCESSING(flags("conveyorRunning", "actOvenInward", "sensOven", "ovenLight",
      "actGripperToOven", "sensTurntablePosVacuum", "actRotClockwise", "sensTurntablePosSaw",
      "actSaw", "conveyorForward", "compressor")),

  HIGH_BAY(flags("actDown", "actUp", "actCantileverForward", "actCantileverBackward"));

  private final Map<String, Object> initialValues;

  MachineKind(Map<String, Object> initialValues) {
    this.initialValues = Collections.unmodifiableMap(initialValues);
  }

  /** Attribute names of the model, mapped to the values a registered machine starts with. */
  public Map<String, Object> initialValues() {
    return initialValues;
  }

  private static Map<String, Object> flags(String... names) {
    Map<String, Object> values = new LinkedHashMap<>();
    List.of(names).forEach(name -> values.put(name, false));
    return values;
  }

  @SafeVarargs
  private static Map<String, Object> with(Map<String, Object> values, Map.Entry<String, Object>... more) {
    for (Map.Entry<String, Object> entry : more) {
      values.put(entry.getKey(), entry.getValue());
    }
    return values;
  }
}
