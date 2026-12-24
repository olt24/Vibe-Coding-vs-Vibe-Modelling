package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.twin.Twin;

/**
 * Told when a message changed the state or an attribute value of a live twin.
 *
 * <p>Called in arrival order on the thread that processes the message, which for MQTT is the client's
 * callback thread. An implementation must return quickly and must not do I/O; it hands the work over.
 */
@FunctionalInterface
public interface TwinListener {

	void twinChanged(Twin previous, Twin current);
}
