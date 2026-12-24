package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;

/** SRS AC-3 through a real broker: the backend subscribes, a test publisher sends the messages. */
@Tag("broker")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_CLASS)
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:brokerac3;DB_CLOSE_DELAY=-1")
@Import(BrokerSupport.Observation.class)
class BrokerAc3Tests {

	private static final String ISLAND = "PLC/Island 1/";
	private static final String EXECUTING = ISLAND + "ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting";
	private static final String PUNCHING = ISLAND + "PunchingMachine/PunchingMachine01/measurements/internal/isExecuting";

	@DynamicPropertySource
	static void broker(DynamicPropertyRegistry registry) {
		BrokerSupport.useBroker(registry);
	}

	@Autowired
	private MachineRegistry registry;

	@Test
	void entersErrorAndRecoversAndIgnoresAnUnregisteredMachine() throws Exception {
		MonitoringMachine belt = registry.findByTopic(ISLAND + "ConveyorBelt/ConveyorBelt01").orElseThrow();
		List<MachineState> beltStates = new CopyOnWriteArrayList<>();
		registry.addChangeListener(machine -> {
			if (machine == belt && (beltStates.isEmpty() || beltStates.get(beltStates.size() - 1) != belt.getState())) {
				beltStates.add(belt.getState());
			}
		});
		List<MachineState> before = states();

		try (BrokerSupport.Publisher publisher = new BrokerSupport.Publisher()) {
			publisher.untilSubscribed(BrokerSupport.Observation.HANDLED);
			publisher.publish(EXECUTING, "not json");
			publisher.publish(EXECUTING, "{\"value\": true}");
			publisher.publish(PUNCHING, "{\"value\": true}");

			assertTrue(BrokerSupport.await(10_000, () -> BrokerSupport.Observation.HANDLED.handled(PUNCHING)),
					"the backend handled all three messages");
		}

		assertEquals(List.of(MachineState.ERROR, MachineState.RUNNING), beltStates);
		assertEquals(3, BrokerSupport.Observation.HANDLED.messages());
		List<MachineState> after = states();
		for (int i = 0; i < before.size(); i++) {
			if (registry.machines().get(i) != belt) {
				assertEquals(before.get(i), after.get(i), registry.machines().get(i).getDisplayName());
			}
		}
	}

	private List<MachineState> states() {
		return registry.machines().stream().map(MonitoringMachine::getState).collect(Collectors.toList());
	}
}
