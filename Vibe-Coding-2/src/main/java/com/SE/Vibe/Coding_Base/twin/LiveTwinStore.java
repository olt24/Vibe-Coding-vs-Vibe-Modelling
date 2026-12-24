package com.SE.Vibe.Coding_Base.twin;

import java.time.Instant;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.function.Consumer;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/** Holds the six live twins. It is safe to use from several threads. */
@Component
public class LiveTwinStore {

	private static final Logger log = LoggerFactory.getLogger(LiveTwinStore.class);

	private final Map<Machine, LiveTwin> twins = new EnumMap<>(Machine.class);
	private final List<LiveTwinListener> listeners = new CopyOnWriteArrayList<>();

	public LiveTwinStore() {
		for (Machine machine : Machine.values()) {
			twins.put(machine, LiveTwin.initial(machine));
		}
	}

	public synchronized LiveTwin get(Machine machine) {
		return twins.get(machine);
	}

	/**
	 * Reads a twin and runs a task at the same moment: no change can come between
	 * the two. The task must return quickly and must not update the store.
	 */
	public synchronized LiveTwin read(Machine machine, Runnable atTheSameMoment) {
		atTheSameMoment.run();
		return twins.get(machine);
	}

	/** @return the six twins in process order */
	public synchronized List<LiveTwin> all() {
		return new ArrayList<>(twins.values());
	}

	/**
	 * Replaces a twin with one stored earlier, as at start. This is no change of
	 * the line, so listeners are not told.
	 *
	 * @throws IllegalArgumentException if the twin names no machine or does not
	 *                                  have exactly that machine's attributes
	 */
	public synchronized void restore(LiveTwin twin) {
		Machine machine = Machine.byName(twin.machineName())
				.orElseThrow(() -> new IllegalArgumentException("No machine " + twin.machineName()));
		if (!twin.attributes().keySet().equals(twins.get(machine).attributes().keySet())) {
			throw new IllegalArgumentException("Not the attributes of " + twin.machineName());
		}
		twins.put(machine, twin);
	}

	public void addListener(LiveTwinListener listener) {
		listeners.add(Objects.requireNonNull(listener));
	}

	/**
	 * Applies one change to a twin as a whole and sets its timestamp. If the change
	 * fails, the twin stays as it was. Listeners are told only if the state or an
	 * attribute differs afterwards.
	 */
	public synchronized void update(Machine machine, Instant timestamp, Consumer<TwinDraft> change) {
		LiveTwin before = twins.get(machine);
		TwinDraft draft = new TwinDraft(before);
		change.accept(draft);
		LiveTwin after = new LiveTwin(before.machineName(), draft.state(), timestamp, draft.attributes());
		twins.put(machine, after);
		if (after.state() != before.state() || !after.attributes().equals(before.attributes())) {
			notifyListeners(after);
		}
	}

	private void notifyListeners(LiveTwin twin) {
		for (LiveTwinListener listener : listeners) {
			try {
				listener.twinChanged(twin);
			} catch (Exception | StackOverflowError | AssertionError failure) {
				log.error("A listener failed on a change of {}", twin.machineName(), failure);
			}
		}
	}
}
