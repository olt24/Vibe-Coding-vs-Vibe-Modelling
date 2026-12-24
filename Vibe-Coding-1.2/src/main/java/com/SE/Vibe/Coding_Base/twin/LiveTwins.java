package com.SE.Vibe.Coding_Base.twin;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicReferenceArray;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/**
 * The current live twin of each machine. A twin is replaced as a whole, so readers on any thread see
 * either the old or the new one.
 */
@Component
public class LiveTwins {

	private static final Logger log = LoggerFactory.getLogger(LiveTwins.class);

	private final AtomicReferenceArray<TwinSnapshot> twins = new AtomicReferenceArray<>(Machine.values().length);
	private final List<TwinChangeListener> listeners = new CopyOnWriteArrayList<>();

	public LiveTwins() {
		for (Machine machine : Machine.values()) {
			twins.set(machine.ordinal(), TwinSnapshot.initial(machine));
		}
	}

	public TwinSnapshot get(Machine machine) {
		return twins.get(machine.ordinal());
	}

	/** All six twins in process order. */
	public List<TwinSnapshot> all() {
		List<TwinSnapshot> result = new ArrayList<>(twins.length());
		for (Machine machine : Machine.values()) {
			result.add(get(machine));
		}
		return result;
	}

	public void addListener(TwinChangeListener listener) {
		listeners.add(listener);
	}

	/**
	 * Puts back a twin as it was stored earlier, without telling the listeners: it is not a change of
	 * the line. For use at startup, before messages arrive.
	 */
	public void restore(Machine machine, TwinSnapshot twin) {
		requireTwinOf(machine, twin);
		twins.set(machine.ordinal(), twin);
	}

	/**
	 * Replaces a machine's twin and tells the listeners if its state or an attribute value changed.
	 * Callers that need notifications in order must not call this concurrently; the message processor
	 * is the only writer.
	 */
	public void replace(Machine machine, TwinSnapshot twin) {
		requireTwinOf(machine, twin);
		TwinSnapshot previous = twins.getAndSet(machine.ordinal(), twin);
		if (!twin.hasSameValues(previous)) {
			notifyListeners(twin);
		}
	}

	private static void requireTwinOf(Machine machine, TwinSnapshot twin) {
		if (!machine.machineName().equals(twin.machineName())) {
			throw new IllegalArgumentException("Twin of " + twin.machineName() + " given for " + machine.machineName());
		}
	}

	private void notifyListeners(TwinSnapshot twin) {
		for (TwinChangeListener listener : listeners) {
			try {
				listener.onTwinChanged(twin);
			}
			catch (RuntimeException | StackOverflowError e) {
				log.error("A twin change listener failed for {}", twin.machineName(), e);
			}
		}
	}
}
