package com.SE.Vibe.Coding_Base.push;

import com.SE.Vibe.Coding_Base.simulation.run.SimulationEvents;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationRepository;
import java.util.List;
import java.util.function.Supplier;
import org.springframework.stereotype.Service;

/**
 * Pushes simulation runs ("simulation", without their logs) and log windows ("simulationLog") to the
 * connected UIs. A run is always read from the database at push time inside one lock, so a late tick can
 * never overwrite a newer state (for example the end of the run) on the client.
 */
@Service
public class SimulationPushService implements SimulationEvents {

	/** Data of a simulationLog message: the whole current window of one slot. */
	public record LogMessage(long simulationId, long simMachineId, String slotKey, List<String> lines) {
	}

	private final SimulationRepository repository;
	private final PushHandler handler;
	private final Object lock = new Object();

	public SimulationPushService(SimulationRepository repository, PushHandler handler) {
		this.repository = repository;
		this.handler = handler;
	}

	@Override
	public void runChanged(long simulationId) {
		if (handler.clientCount() == 0) {
			return;
		}
		synchronized (lock) {
			repository.find(simulationId).ifPresent(view -> handler.broadcast("simulation", view.withoutLogs()));
		}
	}

	@Override
	public void logChanged(long simulationId, long simMachineId, String slotKey, Supplier<List<String>> window) {
		if (handler.clientCount() == 0) {
			return;
		}
		synchronized (lock) {
			// the window is read here, inside the lock, so a late sender cannot overwrite a newer window
			handler.broadcast("simulationLog", new LogMessage(simulationId, simMachineId, slotKey, window.get()));
		}
	}
}
