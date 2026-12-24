package com.SE.Vibe.Coding_Base.twin;

/**
 * Told when the state or an attribute value of a live twin changes.
 *
 * <p>Called on the thread that processes the message, in arrival order. An implementation must not
 * block or do database or network I/O; it should only record or enqueue.
 */
@FunctionalInterface
public interface TwinChangeListener {

	void onTwinChanged(TwinSnapshot twin);
}
