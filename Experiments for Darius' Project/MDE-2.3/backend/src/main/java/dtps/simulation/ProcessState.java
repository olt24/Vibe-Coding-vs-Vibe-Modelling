package dtps.simulation;

/** The state of a machine slot of a run (SRS Table 4.1). A slot is in {@link #INIT} until it starts. */
public enum ProcessState {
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
