package com.SE.Vibe.Coding_Base.config;

import java.util.List;

import com.SE.Vibe.Coding_Base.monitoring.MachineType;

/**
 * The machines of the line as the machine configuration file describes them.
 *
 * @param machines the configured machines in file order, which is also the registration order
 */
public record MachineConfiguration(List<ConfiguredMachine> machines) {

	/**
	 * @param type                   machine type
	 * @param machineId              last segment of the topic
	 * @param displayName            type, {@code #} and the number that ends the machine ID
	 * @param mqttTopic              base topic followed by the instance suffix
	 * @param co2PerEvent            invented CO2 factor in g
	 * @param electricityKwhPerEvent invented energy factor in kWh
	 */
	public record ConfiguredMachine(MachineType type, String machineId, String displayName, String mqttTopic,
			double co2PerEvent, double electricityKwhPerEvent) {
	}
}
