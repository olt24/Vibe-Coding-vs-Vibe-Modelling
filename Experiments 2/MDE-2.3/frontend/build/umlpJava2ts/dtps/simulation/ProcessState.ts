/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * The state of a machine slot of a run (SRS Table 4.1). A slot is in {@link #INIT} until it starts.
 * @enum
 * @property {ProcessState} INIT
 * @property {ProcessState} DETECT_COLOR
 * @property {ProcessState} SORT_ITEM
 * @property {ProcessState} ROTATE_ARM_LEFT
 * @property {ProcessState} GRAB_ITEM
 * @property {ProcessState} ROTATE_ARM_RIGHT
 * @property {ProcessState} RELEASE_ITEM
 * @property {ProcessState} TRANSPORT_ITEM
 * @property {ProcessState} LOAD_OVEN
 * @property {ProcessState} BAKE
 * @property {ProcessState} UNLOAD_OVEN
 * @property {ProcessState} TRANSFER_TO_TURNTABLE
 * @property {ProcessState} SAW
 * @property {ProcessState} TRANSFER_TO_CONVEYOR
 * @property {ProcessState} TRANSPORT_OUT
 * @property {ProcessState} RECEIVE_ITEM
 * @property {ProcessState} MOVE_TO_CONVEYOR
 * @property {ProcessState} PICK_ITEM
 * @property {ProcessState} MOVE_TO_SLOT
 * @property {ProcessState} STORE_ITEM
 * @property {ProcessState} RETURN_HOME
 * @property {ProcessState} FINALIZING
 * @property {ProcessState} ERROR
 * @class
 */
export enum ProcessState {
    INIT, DETECT_COLOR, SORT_ITEM, ROTATE_ARM_LEFT, GRAB_ITEM, ROTATE_ARM_RIGHT, RELEASE_ITEM, TRANSPORT_ITEM, LOAD_OVEN, BAKE, UNLOAD_OVEN, TRANSFER_TO_TURNTABLE, SAW, TRANSFER_TO_CONVEYOR, TRANSPORT_OUT, RECEIVE_ITEM, MOVE_TO_CONVEYOR, PICK_ITEM, MOVE_TO_SLOT, STORE_ITEM, RETURN_HOME, FINALIZING, ERROR
}


