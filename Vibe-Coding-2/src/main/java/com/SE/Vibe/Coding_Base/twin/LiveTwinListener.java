package com.SE.Vibe.Coding_Base.twin;

/**
 * Learns of changes to live twins. It is called on the thread that applies the
 * message, while the store is locked. It must therefore return quickly, do no
 * input or output, and not update the store.
 */
@FunctionalInterface
public interface LiveTwinListener {

	/** @param twin the twin after a change of its state or of an attribute */
	void twinChanged(LiveTwin twin);
}
