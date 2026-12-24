package com.SE.Vibe.Coding_Base.monitoring;

import com.SE.Vibe.Coding_Base.config.MachineConfig;
import com.SE.Vibe.Coding_Base.config.MachineConfig.TypeConfig;
import com.SE.Vibe.Coding_Base.config.MachineConfigLoader;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Registers the configured machines at start (ING-2) and holds their live objects in registration order.
 * Every machine is written through to the database.
 */
@Service
public class MachineRegistry {

	/** The fixed line order of Table 1.2; other machine IDs follow in registration order. */
	public static final List<String> LINE_ORDER = List.of("SortingLine01", "VacuumGripper01", "ConveyorBelt01",
			"VacuumGripper02", "MultiProcessing01", "HighBay01");

	private static final Pattern TRAILING_NUMBER = Pattern.compile("(\\d+)$");
	private static final Logger log = LoggerFactory.getLogger(MachineRegistry.class);

	private final MonitoringMachineRepository repository;
	private final String configFile;
	private final Random random;
	private final List<MonitoringMachine> machines = new ArrayList<>();

	@Autowired
	public MachineRegistry(MonitoringMachineRepository repository,
			@Value("${dtps.machines-file:config/machines.json}") String configFile) {
		this(repository, configFile, new Random());
	}

	MachineRegistry(MonitoringMachineRepository repository, String configFile, Random random) {
		this.repository = repository;
		this.configFile = configFile;
		this.random = random;
	}

	@PostConstruct
	void register() {
		MachineConfig config = MachineConfigLoader.load(Path.of(configFile));
		// The in-memory database is shared by all contexts of one JVM; start from an empty table.
		repository.deleteAll();
		machines.clear();
		int registrationIndex = 0;
		int extra = 0;
		for (TypeConfig type : config.types()) {
			for (String suffix : type.instances()) {
				String machineId = MachineConfigLoader.machineId(suffix);
				MonitoringMachine m = create(type.type());
				m.setMachineId(machineId);
				m.setName(type.type());
				m.setDisplayName(type.type() + " #" + numberEnding(machineId));
				m.setMqttTopic(config.baseTopic() + suffix);
				m.setCo2PerEvent(type.co2PerEvent());
				m.setElectricityKwhPerEvent(type.electricityKwhPerEvent());
				m.setTemperature(drawTemperature(random));
				m.setRpm(drawRpm(random));
				int line = LINE_ORDER.indexOf(machineId);
				m.setLineIndex(line >= 0 ? line : LINE_ORDER.size() + extra++);
				m.setRegistrationIndex(registrationIndex++);
				repository.insert(m);
				machines.add(m);
			}
		}
		log.info("Registered {} machines from {}", machines.size(), configFile);
	}

	/** The live machines in registration order. */
	public List<MonitoringMachine> machines() {
		return Collections.unmodifiableList(machines);
	}

	/** Uniform 43 to 65 degrees C, rounded to two decimals (MON-7). */
	static double drawTemperature(Random random) {
		return Math.round((43 + random.nextDouble() * 22) * 100) / 100.0;
	}

	/** Uniform integer 100 to 140 inclusive (MON-7). */
	static int drawRpm(Random random) {
		return 100 + random.nextInt(41);
	}

	private static MonitoringMachine create(String type) {
		return switch (type) {
			case "SortingLine" -> new MonitoringSortingLine();
			case "VacuumGripper" -> new MonitoringVacuumGripper();
			case "ConveyorBelt" -> new MonitoringConveyorBelt();
			case "MultiProcessingwithOven" -> new MonitoringMultiProcessing();
			case "HighBay" -> new MonitoringHighBay();
			default -> throw new IllegalStateException("Unsupported machine type " + type);
		};
	}

	private static String numberEnding(String machineId) {
		Matcher m = TRAILING_NUMBER.matcher(machineId);
		m.find(); // guaranteed by the configuration check
		return String.valueOf(Integer.parseInt(m.group(1)));
	}
}
