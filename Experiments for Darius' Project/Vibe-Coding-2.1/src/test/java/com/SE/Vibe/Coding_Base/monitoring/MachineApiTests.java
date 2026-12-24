package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT)
class MachineApiTests {

	private static final Set<String> COMMON = Set.of("id", "machineId", "lineIndex", "registrationIndex", "name",
			"displayName", "mqttTopic", "state", "temperature", "rpm", "co2PerEvent", "electricityKwhPerEvent",
			"lastMaintenance", "maintenanceDue");

	@Autowired
	private TestRestTemplate rest;

	@Autowired
	private MachineRegistry registry;

	private List<Map<String, Object>> get() {
		ResponseEntity<List<Map<String, Object>>> response = rest.exchange("/api/machines", HttpMethod.GET, null,
				new ParameterizedTypeReference<>() { });
		assertEquals(HttpStatus.OK, response.getStatusCode());
		return response.getBody();
	}

	private static List<Object> column(List<Map<String, Object>> machines, String name) {
		return machines.stream().map(machine -> machine.get(name)).collect(Collectors.toList());
	}

	@Test
	void servesTheSixMachinesInLineOrder() {
		List<Map<String, Object>> machines = get();

		assertEquals(LineOrder.MACHINE_IDS, column(machines, "machineId"));
		assertEquals(List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2",
				"MultiProcessingwithOven #1", "HighBay #1"), column(machines, "displayName"));
		assertEquals(List.of(0, 1, 2, 3, 4, 5), column(machines, "lineIndex"));
		assertEquals(List.of(3, 4, 0, 5, 2, 1), column(machines, "registrationIndex"));
		assertEquals(6, new HashSet<>(column(machines, "id")).size());
		assertEquals("PLC/Island 1/SortingLine/SortingLine01", machines.get(0).get("mqttTopic"));
		assertEquals(List.of(1.0, 1.2, 0.8, 1.2, 2.2, 1.4), column(machines, "co2PerEvent"));
	}

	@Test
	void servesTheAttributesOfEachTypeWithTheirInitialValues() {
		List<Map<String, Object>> machines = get();

		assertAttributes(machines.get(0), "conveyorRunning", "compressorRunning", "actRedEjector");
		assertAttributes(machines.get(1), "actVerticalUp", "actVerticalDown", "actRotRight", "actRotLeft", "actArmOut",
				"actArmIn", "compressorOn", "valve", "rotation", "height", "forward");
		assertAttributes(machines.get(2), "forward", "conveyorRunning");
		assertAttributes(machines.get(4), "conveyorRunning", "actOvenInward", "sensOven", "ovenLight",
				"actGripperToOven", "sensTurntablePosVacuum", "actRotClockwise", "sensTurntablePosSaw", "actSaw",
				"conveyorForward", "compressor");
		assertAttributes(machines.get(5), "actDown", "actUp", "actCantileverForward", "actCantileverBackward");
		assertEquals(0, machines.get(1).get("forward"));
		assertEquals(false, machines.get(2).get("forward"));
		for (Map<String, Object> machine : machines) {
			assertEquals("STOPPED", machine.get("state"));
			assertEquals("Never", machine.get("lastMaintenance"));
			assertEquals("Unknown", machine.get("maintenanceDue"));
		}
	}

	private static void assertAttributes(Map<String, Object> machine, String... ofType) {
		Set<String> expected = new LinkedHashSet<>(COMMON);
		expected.addAll(List.of(ofType));
		assertEquals(expected, machine.keySet(), (String) machine.get("displayName"));
	}

	@Test
	void keepsTheInventedValuesFixed() {
		List<Map<String, Object>> first = get();

		assertEquals(column(first, "temperature"), column(get(), "temperature"));
		assertEquals(column(first, "rpm"), column(get(), "rpm"));
		for (Map<String, Object> machine : first) {
			double temperature = (Double) machine.get("temperature");
			int rpm = (Integer) machine.get("rpm");
			assertTrue(temperature >= 43 && temperature <= 65 && rpm >= 100 && rpm <= 140);
		}
	}

	@Test
	void findsALiveMachineByItsTopic() {
		assertEquals("HighBay #1",
				registry.findByTopic("PLC/Island 1/HighBay/HighBay01").orElseThrow().getDisplayName());
		assertTrue(registry.findByTopic("PLC/Island 1/PunchingMachine/PunchingMachine01").isEmpty());
	}
}
