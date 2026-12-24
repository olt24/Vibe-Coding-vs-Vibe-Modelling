package com.SE.Vibe.Coding_Base.monitoring;

import java.time.Clock;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.OptionalInt;
import org.springframework.stereotype.Service;

/**
 * Keeps the health score (MON-6). It is recomputed on every state change of a machine and
 * whenever maintenance dates are applied, and at no other time (I-21).
 */
@Service
public class HealthScoreService implements StateChangeListener {

	private final MachineRegistry registry;
	private final MonitoringMachineRepository repository;
	private final StatsService stats;
	private final Clock clock;

	public HealthScoreService(MachineRegistry registry, MonitoringMachineRepository repository, StatsService stats,
			Clock clock) {
		this.registry = registry;
		this.repository = repository;
		this.stats = stats;
		this.clock = clock;
	}

	@Override
	public synchronized void onStateChanged(MonitoringMachine machine) {
		recompute();
	}

	/**
	 * Sets a machine's maintenance dates (a missing date means "Never" or "Unknown"), stores
	 * the machine and recomputes the health score.
	 *
	 * @return the machine if its dates changed, so that it can be pushed
	 * @throws IllegalArgumentException if no machine has this ID
	 */
	public synchronized Optional<MonitoringMachine> applyMaintenanceDates(String machineId, LocalDate last, LocalDate due) {
		MonitoringMachine machine = registry.findAllInRegistrationOrder().stream()
				.filter(m -> m.getMachineId().equals(machineId)).findFirst()
				.orElseThrow(() -> new IllegalArgumentException("Unknown machine " + machineId));
		String lastText = last == null ? "Never" : last.toString();
		String dueText = due == null ? "Unknown" : due.toString();
		boolean changed = !lastText.equals(machine.getLastMaintenance()) || !dueText.equals(machine.getMaintenanceDue());
		machine.setLastMaintenance(lastText);
		machine.setMaintenanceDue(dueText);
		repository.update(machine);
		recompute();
		return changed ? Optional.of(machine) : Optional.empty();
	}

	public synchronized void recompute() {
		LocalDate today = LocalDate.now(clock);
		List<Integer> scores = new ArrayList<>();
		for (MonitoringMachine m : registry.findAllInRegistrationOrder()) {
			OptionalInt score = HealthScoreCalculator.machineScore(
					HealthScoreCalculator.parseDate(m.getLastMaintenance()),
					HealthScoreCalculator.parseDate(m.getMaintenanceDue()), today, m.getState());
			score.ifPresent(scores::add);
		}
		stats.setHealthScore(HealthScoreCalculator.healthScore(scores));
	}
}
