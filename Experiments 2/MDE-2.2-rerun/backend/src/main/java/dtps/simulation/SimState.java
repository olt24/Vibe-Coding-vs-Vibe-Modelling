/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

/** The states a slot passes through: INIT, the states of the transitions of Table 4.1 and ERROR. */
@jsweet.lang.Erased
public enum SimState {
  INIT,
  DETECT_COLOR,
  SORT_ITEM,
  FINALIZING,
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
  ERROR
}
