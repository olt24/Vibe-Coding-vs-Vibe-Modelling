package com.SE.Vibe.Coding_Base.monitoring;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Random;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.random.RandomGenerator;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.SE.Vibe.Coding_Base.config.MachineConfiguration;
import com.SE.Vibe.Coding_Base.config.MachineConfiguration.ConfiguredMachine;

/**
 * Registers the configured machines when the backend starts, in the order of the configuration, and
 * holds their live objects.
 */
@Component
public class MachineRegistry {

	private static final Logger LOG = LoggerFactory.getLogger(MachineRegistry.class);

	private final List<MonitoringMachine> machines;
	private final Map<String, MonitoringMachine> byTopic;
	private final Object lock = new Object();
	private final MachineRepository repository;
	private final List<Consumer<MonitoringMachine>> changeListeners = new CopyOnWriteArrayList<>();

	@Autowired
	public MachineRegistry(MachineConfiguration configuration, MachineRepository repository) {
		this(configuration, repository, new Random());
	}

	MachineRegistry(MachineConfiguration configuration, MachineRepository repository, RandomGenerator random) {
		this.repository = repository;
		List<MonitoringMachine> registered = new ArrayList<>();
		int additionalLineIndex = LineOrder.MACHINE_IDS.size();
		for (ConfiguredMachine configured : configuration.machines()) {
			MonitoringMachine machine = configured.type().newMachine();
			machine.setMachineId(configured.machineId());
			machine.setDisplayName(configured.displayName());
			machine.setMqttTopic(configured.mqttTopic());
			machine.setCo2PerEvent(configured.co2PerEvent());
			machine.setElectricityKwhPerEvent(configured.electricityKwhPerEvent());
			machine.setTemperature(InventedValues.temperature(random));
			machine.setRpm(InventedValues.rpm(random));
			machine.setRegistrationIndex(registered.size());
			int lineIndex = LineOrder.MACHINE_IDS.indexOf(configured.machineId());
			machine.setLineIndex(lineIndex >= 0 ? lineIndex : additionalLineIndex++);
			repository.insert(machine);
			registered.add(machine);
			LOG.info("Registered {} for topic {}", machine.getDisplayName(), machine.getMqttTopic());
		}
		registered.sort(Comparator.comparingInt(MonitoringMachine::getLineIndex));
		machines = List.copyOf(registered);
		byTopic = machines.stream().collect(Collectors.toMap(MonitoringMachine::getMqttTopic, Function.identity()));
	}

	/**
	 * The monitor to hold while changing live machines, or while reading several of them together with the
	 * statistics derived from them. One monitor serves all, as the health score reads every machine.
	 */
	public Object lock() {
		return lock;
	}

	/**
	 * Stores a changed live machine and tells the listeners. Every change after registration goes through
	 * here, with {@link #lock()} held.
	 */
	public void save(MonitoringMachine machine) {
		repository.update(machine);
		changeListeners.forEach(listener -> listener.accept(machine));
	}

	/** Adds a listener that is called, with the lock held, after a machine was saved. */
	public void addChangeListener(Consumer<MonitoringMachine> listener) {
		changeListeners.add(listener);
	}

	/** The live machines in line order. */
	public List<MonitoringMachine> machines() {
		return machines;
	}

	/** The machine whose topic, segments 1 to 4 of a message topic, is the given one. */
	public Optional<MonitoringMachine> findByTopic(String mqttTopic) {
		return Optional.ofNullable(byTopic.get(mqttTopic));
	}
}
