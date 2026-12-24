package com.SE.Vibe.Coding_Base.simulation;

/**
 * State of a slot. A slot is in {@link #INIT} until it starts; after each successful transition it is in
 * that transition's state. Several processes share state names.
 */
public enum SlotState {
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
