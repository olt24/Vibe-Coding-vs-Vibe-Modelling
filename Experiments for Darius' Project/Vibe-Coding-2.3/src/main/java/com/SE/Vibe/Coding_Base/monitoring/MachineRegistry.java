package com.SE.Vibe.Coding_Base.monitoring;

import com.SE.Vibe.Coding_Base.config.MachineConfig;
import com.SE.Vibe.Coding_Base.config.MachineConfigException;
import com.SE.Vibe.Coding_Base.config.MachineConfigLoader;
import com.SE.Vibe.Coding_Base.config.MachineTypeConfig;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Random;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/** Registers the configured machines at start and holds them. */
@Service
public class MachineRegistry {

	private static final Pattern TRAILING_NUMBER = Pattern.compile("(\\d+)$");

	private final String file;
	private final MonitoringMachineRepository repository;
	private final Random random;
	private final List<MonitoringMachine> machines = new ArrayList<>();
	private volatile Map<String, MonitoringMachine> byTopic = Map.of();

	@Autowired
	public MachineRegistry(@Value("${dtps.machines-file:config/machines.json}") String file,
			MonitoringMachineRepository repository) {
		this(file, repository, new Random());
	}

	public MachineRegistry(String file, MonitoringMachineRepository repository, Random random) {
		this.file = file;
		this.repository = repository;
		this.random = random;
	}

	@PostConstruct
	public void register() {
		MachineConfig config = MachineConfigLoader.load(file);
		for (MachineTypeConfig t : config.types()) {
			if (!MachineTypes.isKnown(t.type())) {
				throw new MachineConfigException(file, "type " + t.type() + " is not a supported machine type");
			}
		}
		// the database is in memory and empty at start; clear leftovers of an earlier context in the same JVM
		repository.deleteAll();
		machines.clear();
		int registrationIndex = 0;
		int extra = LineOrder.MACHINE_IDS.size();
		for (MachineTypeConfig t : config.types()) {
			for (String suffix : t.instances()) {
				MonitoringMachine m = MachineTypes.create(t.type());
				String machineId = MachineConfigLoader.machineId(suffix);
				m.setMachineId(machineId);
				m.setName(t.type());
				m.setMqttTopic(config.baseTopic() + suffix);
				m.setDisplayName(t.type() + " #" + numberOf(machineId));
				m.setCo2PerEvent(t.co2PerEvent());
				m.setElectricityKwhPerEvent(t.electricityKwhPerEvent());
				m.setTemperature(Math.round((43 + random.nextDouble() * 22) * 100) / 100.0);
				m.setRpm(100 + random.nextInt(41));
				int line = LineOrder.indexOf(machineId);
				m.setLineIndex(line >= 0 ? line : extra++);
				m.setRegistrationIndex(registrationIndex++);
				repository.insert(m);
				machines.add(m);
			}
		}
		Map<String, MonitoringMachine> index = new HashMap<>();
		for (MonitoringMachine m : machines) {
			index.put(m.getMqttTopic(), m);
		}
		byTopic = Map.copyOf(index);
	}

	/** The machine whose MQTT topic equals segments 1 to 4 of a message topic. */
	public Optional<MonitoringMachine> findByMqttTopic(String topic) {
		return Optional.ofNullable(byTopic.get(topic));
	}

	private static int numberOf(String machineId) {
		Matcher m = TRAILING_NUMBER.matcher(machineId);
		m.find();
		return Integer.parseInt(m.group(1));
	}

	/** The machines in registration order (file order). */
	public List<MonitoringMachine> findAllInRegistrationOrder() {
		return List.copyOf(machines);
	}

	/** The machines in line order, further machines after the six in registration order. */
	public List<MonitoringMachine> findAllInLineOrder() {
		return machines.stream().sorted(Comparator.comparingInt(MonitoringMachine::getLineIndex)).toList();
	}
}
