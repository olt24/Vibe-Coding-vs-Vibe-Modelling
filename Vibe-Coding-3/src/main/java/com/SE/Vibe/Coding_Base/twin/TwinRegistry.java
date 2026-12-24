package com.SE.Vibe.Coding_Base.twin;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Component;

/**
 * The current live twin of each machine. A twin is replaced as a whole, so readers need no lock.
 * Writers that read before they write must serialise themselves.
 */
@Component
public class TwinRegistry {

	private final Map<Machine, Twin> twins = new ConcurrentHashMap<>();

	public TwinRegistry() {
		for (Machine machine : Machine.values()) {
			twins.put(machine, Twin.initial(machine));
		}
	}

	public Twin get(Machine machine) {
		return twins.get(machine);
	}

	public void put(Twin twin) {
		twins.put(twin.machine(), twin);
	}

	/** All six twins in process order. */
	public List<Twin> all() {
		return Arrays.stream(Machine.values()).map(twins::get).toList();
	}
}
