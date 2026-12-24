package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;
import java.util.Map;

/** Stores finished workpieces; blue ones take longer. */
public class SimHighBay extends SimMachine {

	static final int BLUE_SURCHARGE_MS = 400;

	/** Where the crane stands. */
	public enum CranePosition {
		HOME,
		CONVEYOR,
		RACK
	}

	private boolean itemOnCantilever;
	private CranePosition cranePosition = CranePosition.HOME;
	private int storedItems;

	private final List<Transition> process = List.of(
			Transition.of(SlotState.INIT, 500, this::reset),
			Transition.of(SlotState.RECEIVE_ITEM, 1_500),
			Transition.of(SlotState.MOVE_TO_CONVEYOR, 1_500, () -> cranePosition = CranePosition.CONVEYOR),
			Transition.of(SlotState.PICK_ITEM, 1_000, () -> itemOnCantilever = true),
			Transition.of(SlotState.MOVE_TO_SLOT, 2_500, () -> cranePosition = CranePosition.RACK),
			Transition.of(SlotState.STORE_ITEM, 1_000, () -> {
				itemOnCantilever = false;
				storedItems++;
			}),
			Transition.of(SlotState.RETURN_HOME, 1_500, () -> cranePosition = CranePosition.HOME),
			Transition.of(SlotState.FINALIZING, 500, this::reset));

	SimHighBay() {
		super(SlotType.HIGH_BAY);
	}

	public boolean itemOnCantilever() {
		return itemOnCantilever;
	}

	public CranePosition cranePosition() {
		return cranePosition;
	}

	public int storedItems() {
		return storedItems;
	}

	@Override
	public Map<String, Object> internalAttributes() {
		Map<String, Object> attributes = super.internalAttributes();
		attributes.put("itemOnCantilever", itemOnCantilever);
		attributes.put("cranePosition", cranePosition.name());
		attributes.put("storedItems", storedItems);
		return attributes;
	}

	@Override
	public List<Transition> process() {
		return process;
	}

	@Override
	int extraTimeMs(int step, Workpiece workpiece) {
		return workpiece.colour() == Colour.BLUE ? BLUE_SURCHARGE_MS : 0;
	}

	@Override
	String succeeded(int step, Workpiece workpiece) {
		return surchargeLine(workpiece, extraTimeMs(step, workpiece));
	}

	/** The stored workpieces stay. */
	private void reset() {
		itemOnCantilever = false;
		cranePosition = CranePosition.HOME;
	}
}
