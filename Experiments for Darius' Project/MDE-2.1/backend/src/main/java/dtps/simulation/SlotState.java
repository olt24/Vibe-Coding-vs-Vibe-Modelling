/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

/** Every state a simulated slot can be in: those of SRS Table 4.1, and ERROR. */
@jsweet.lang.Erased
public enum SlotState {
  /** Also the state of a slot that has not started (MOD-8). */
  INIT,
  DETECT_COLOR,
  SORT_ITEM,
  ROTATE_ARM_LEFT,
  GRAB_ITEM,
  ROTATE_ARM_RIGHT,
  RELEASE_ITEM,
  TRANSPORT_ITEM,
  LOAD_OVEN,
  BAKE,
  UNLOAD_OVEN,
  TRANSFER_TO_TURNTABLE,
  SAW,
  TRANSFER_TO_CONVEYOR,
  TRANSPORT_OUT,
  RECEIVE_ITEM,
  MOVE_TO_CONVEYOR,
  PICK_ITEM,
  MOVE_TO_SLOT,
  STORE_ITEM,
  RETURN_HOME,
  FINALIZING,
  ERROR
}
