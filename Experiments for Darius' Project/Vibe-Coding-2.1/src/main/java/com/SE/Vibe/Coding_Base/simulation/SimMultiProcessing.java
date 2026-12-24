package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;
import java.util.Map;

/** The multi-processing station with oven, turntable and saw; red workpieces take longer. */
public class SimMultiProcessing extends SimMachine {

	static final int RED_SURCHARGE_MS = 500;

	/** Where the turntable stands. */
	public enum TurntablePosition {
		VACUUM,
		SAW,
		BELT
	}

	private boolean ovenLight;
	private boolean itemInOven;
	private boolean sawRunning;
	private TurntablePosition turntablePosition = TurntablePosition.VACUUM;

	private final List<Transition> process = List.of(
			Transition.of(SlotState.INIT, 500, this::reset),
			Transition.of(SlotState.LOAD_OVEN, 1_000, () -> itemInOven = true),
			Transition.of(SlotState.BAKE, 3_000, () -> ovenLight = true),
			Transition.of(SlotState.UNLOAD_OVEN, 1_000, () -> {
				ovenLight = false;
				itemInOven = false;
			}),
			Transition.of(SlotState.TRANSFER_TO_TURNTABLE, 1_500, () -> turntablePosition = TurntablePosition.VACUUM),
			Transition.of(SlotState.SAW, 2_000, () -> {
				turntablePosition = TurntablePosition.SAW;
				sawRunning = true;
			}),
			Transition.of(SlotState.TRANSFER_TO_CONVEYOR, 1_000, () -> {
				sawRunning = false;
				turntablePosition = TurntablePosition.BELT;
			}),
			Transition.of(SlotState.TRANSPORT_OUT, 1_500),
			Transition.of(SlotState.FINALIZING, 500, this::reset));

	SimMultiProcessing() {
		super(SlotType.MULTI_PROCESSING);
	}

	public boolean ovenLight() {
		return ovenLight;
	}

	public boolean itemInOven() {
		return itemInOven;
	}

	public boolean sawRunning() {
		return sawRunning;
	}

	public TurntablePosition turntablePosition() {
		return turntablePosition;
	}

	@Override
	public Map<String, Object> internalAttributes() {
		Map<String, Object> attributes = super.internalAttributes();
		attributes.put("ovenLight", ovenLight);
		attributes.put("itemInOven", itemInOven);
		attributes.put("sawRunning", sawRunning);
		attributes.put("turntablePosition", turntablePosition.name());
		return attributes;
	}

	@Override
	public List<Transition> process() {
		return process;
	}

	@Override
	int extraTimeMs(int step, Workpiece workpiece) {
		return workpiece.colour() == Colour.RED ? RED_SURCHARGE_MS : 0;
	}

	@Override
	String succeeded(int step, Workpiece workpiece) {
		return surchargeLine(workpiece, extraTimeMs(step, workpiece));
	}

	private void reset() {
		ovenLight = false;
		itemInOven = false;
		sawRunning = false;
		turntablePosition = TurntablePosition.VACUUM;
	}
}
