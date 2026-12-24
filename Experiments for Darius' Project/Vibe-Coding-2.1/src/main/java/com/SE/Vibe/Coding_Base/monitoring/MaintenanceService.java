package com.SE.Vibe.Coding_Base.monitoring;

import java.time.LocalDate;
import java.util.Map;
import java.util.Objects;

import org.springframework.stereotype.Component;

/** Sets the maintenance dates of monitored machines; the scheduling features use it. */
@Component
public class MaintenanceService {

	/** The maintenance dates of a machine; null stands for "Never" and "Unknown". */
	public record Dates(LocalDate lastMaintenance, LocalDate maintenanceDue) {

		private String last() {
			return lastMaintenance == null ? MonitoringMachine.NEVER : lastMaintenance.toString();
		}

		private String due() {
			return maintenanceDue == null ? MonitoringMachine.UNKNOWN : maintenanceDue.toString();
		}
	}

	private final MachineRegistry registry;
	private final HealthScoreService healthScore;

	public MaintenanceService(MachineRegistry registry, HealthScoreService healthScore) {
		this.registry = registry;
		this.healthScore = healthScore;
	}

	/**
	 * @param machineId       machine ID, such as {@code HighBay01}
	 * @param lastMaintenance date of the last maintenance, or null for "Never"
	 * @param maintenanceDue  date the next maintenance is due, or null for "Unknown"
	 * @throws IllegalArgumentException if no such machine is registered
	 */
	public void setMaintenanceDates(String machineId, LocalDate lastMaintenance, LocalDate maintenanceDue) {
		synchronized (registry.lock()) {
			MonitoringMachine machine = registry.machines().stream()
					.filter(candidate -> candidate.getMachineId().equals(machineId))
					.findFirst()
					.orElseThrow(() -> new IllegalArgumentException("No machine " + machineId + " is registered"));
			store(machine, new Dates(lastMaintenance, maintenanceDue));
			healthScore.recompute();
		}
	}

	/**
	 * Sets the dates of several machines and then recomputes the health score once, also if no date differs, as a
	 * day may have passed. Only machines whose dates differ are saved; IDs of unregistered machines are ignored.
	 *
	 * @param dates the dates by machine ID
	 */
	public void setMaintenanceDates(Map<String, Dates> dates) {
		synchronized (registry.lock()) {
			for (MonitoringMachine machine : registry.machines()) {
				Dates wanted = dates.get(machine.getMachineId());
				if (wanted != null && !(Objects.equals(wanted.last(), machine.getLastMaintenance())
						&& Objects.equals(wanted.due(), machine.getMaintenanceDue()))) {
					store(machine, wanted);
				}
			}
			healthScore.recompute();
		}
	}

	private void store(MonitoringMachine machine, Dates dates) {
		machine.setLastMaintenance(dates.last());
		machine.setMaintenanceDue(dates.due());
		registry.save(machine);
	}
}
