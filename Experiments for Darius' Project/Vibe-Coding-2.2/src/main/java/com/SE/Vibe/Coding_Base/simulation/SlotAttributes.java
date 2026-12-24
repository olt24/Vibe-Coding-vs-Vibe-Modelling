package com.SE.Vibe.Coding_Base.simulation;

/**
 * The internal attributes of the slot machines (Table 5.1): itemGrabbed of the grippers; ovenLight, itemInOven,
 * sawRunning and turntablePosition of multiProcessing; itemOnCantilever, cranePosition and storedItems of highBay.
 * A slot uses its own subset. They are not shown in the UI and affect no result.
 */
public final class SlotAttributes {

	public enum TurntablePosition { VACUUM, SAW, BELT }

	public enum CranePosition { HOME, CONVEYOR, RACK }

	private boolean itemGrabbed;
	private boolean ovenLight;
	private boolean itemInOven;
	private boolean sawRunning;
	private TurntablePosition turntablePosition = TurntablePosition.VACUUM;
	private boolean itemOnCantilever;
	private CranePosition cranePosition = CranePosition.HOME;
	private int storedItems;

	public boolean isItemGrabbed() { return itemGrabbed; }
	public void setItemGrabbed(boolean v) { itemGrabbed = v; }
	public boolean isOvenLight() { return ovenLight; }
	public void setOvenLight(boolean v) { ovenLight = v; }
	public boolean isItemInOven() { return itemInOven; }
	public void setItemInOven(boolean v) { itemInOven = v; }
	public boolean isSawRunning() { return sawRunning; }
	public void setSawRunning(boolean v) { sawRunning = v; }
	public TurntablePosition getTurntablePosition() { return turntablePosition; }
	public void setTurntablePosition(TurntablePosition v) { turntablePosition = v; }
	public boolean isItemOnCantilever() { return itemOnCantilever; }
	public void setItemOnCantilever(boolean v) { itemOnCantilever = v; }
	public CranePosition getCranePosition() { return cranePosition; }
	public void setCranePosition(CranePosition v) { cranePosition = v; }
	public int getStoredItems() { return storedItems; }
	public void setStoredItems(int v) { storedItems = v; }

	/** An independent copy, for readers on another thread. */
	public SlotAttributes copy() {
		SlotAttributes c = new SlotAttributes();
		c.itemGrabbed = itemGrabbed;
		c.ovenLight = ovenLight;
		c.itemInOven = itemInOven;
		c.sawRunning = sawRunning;
		c.turntablePosition = turntablePosition;
		c.itemOnCantilever = itemOnCantilever;
		c.cranePosition = cranePosition;
		c.storedItems = storedItems;
		return c;
	}
}
