package com.SE.Vibe.Coding_Base.push;

import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

import javax.annotation.PreDestroy;

import org.springframework.stereotype.Component;

import com.SE.Vibe.Coding_Base.monitoring.GlobalStatsService;
import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;

/**
 * Pushes changes of machines and statistics (SRS GEN-2, PER-2). A change of a machine's state is sent at
 * once, so no state value is lost; other changes are collected and sent together shortly after.
 */
@Component
public class MachinePush {

	/** Delay of collected changes; below the 250 ms they may take at most. */
	static final long COLLECT_MILLIS = 200;

	private final MachineRegistry registry;
	private final PushHandler handler;
	private final Map<String, MachineState> sentStates = new HashMap<>();
	private final Set<String> pending = new HashSet<>();
	private final ScheduledExecutorService scheduler = Executors.newSingleThreadScheduledExecutor(
			Thread.ofPlatform().name("push-collect").daemon().factory());

	public MachinePush(MachineRegistry registry, GlobalStatsService stats, PushHandler handler) {
		this.registry = registry;
		this.handler = handler;
		registry.machines().forEach(machine -> sentStates.put(machine.getMachineId(), machine.getState()));
		registry.addChangeListener(this::changed);
		stats.addChangeListener(current -> handler.broadcast("stats", current));
	}

	private void changed(MonitoringMachine machine) {
		synchronized (registry.lock()) {
			if (sentStates.get(machine.getMachineId()) != machine.getState()) {
				pending.remove(machine.getMachineId());
				send(machine);
			} else {
				if (pending.isEmpty()) {
					scheduler.schedule(this::sendPending, COLLECT_MILLIS, TimeUnit.MILLISECONDS);
				}
				pending.add(machine.getMachineId());
			}
		}
	}

	private void sendPending() {
		synchronized (registry.lock()) {
			registry.machines().stream().filter(machine -> pending.contains(machine.getMachineId()))
					.forEach(this::send);
			pending.clear();
		}
	}

	private void send(MonitoringMachine machine) {
		sentStates.put(machine.getMachineId(), machine.getState());
		handler.broadcast("machine", machine);
	}

	@PreDestroy
	void stop() {
		scheduler.shutdownNow();
	}
}
