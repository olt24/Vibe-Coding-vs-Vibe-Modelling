package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Arrays;
import java.util.List;
import java.util.concurrent.atomic.AtomicIntegerArray;

import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

import com.SE.Vibe.Coding_Base.monitoring.GlobalStats;
import com.SE.Vibe.Coding_Base.monitoring.GlobalStatsRepository;
import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MachineRepository;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MessageMetrics;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * SRS AC-1 and AC-2 through a real broker: a fresh backend is subscribed and a test publisher sends all of M-1
 * in recorded order, without its delays and at no more than 2,000 messages a second.
 */
@Tag("broker")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_CLASS)
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:brokerrecording;DB_CLOSE_DELAY=-1")
@Import(BrokerSupport.Observation.class)
class BrokerRecordingTests {

	@DynamicPropertySource
	static void broker(DynamicPropertyRegistry registry) {
		BrokerSupport.useBroker(registry);
	}

	@Autowired
	private MachineRegistry registry;

	@Autowired
	private MachineRepository repository;

	@Autowired
	private MessageMetrics metrics;

	@Autowired
	private GlobalStatsRepository statsRepository;

	@Autowired
	private ObjectMapper mapper;

	@Test
	void mirrorsOnePassOfTheRecording() throws Exception {
		AtomicIntegerArray stateChanges = new AtomicIntegerArray(6);
		AtomicIntegerArray runningPhases = new AtomicIntegerArray(6);
		MachineState[] states = registry.machines().stream().map(MonitoringMachine::getState)
				.toArray(MachineState[]::new);
		registry.addChangeListener(machine -> {
			int index = registry.machines().indexOf(machine);
			if (machine.getState() != states[index]) {
				stateChanges.incrementAndGet(index);
				if (machine.getState() == MachineState.RUNNING) {
					runningPhases.incrementAndGet(index);
				}
				states[index] = machine.getState();
			}
		});
		List<String[]> records = BrokerSupport.recording();
		assertEquals(31_911, records.size());

		try (BrokerSupport.Publisher publisher = new BrokerSupport.Publisher()) {
			publisher.untilSubscribed(BrokerSupport.Observation.HANDLED);
			for (String[] record : records) {
				publisher.publish(record[0], record[1].getBytes(java.nio.charset.StandardCharsets.UTF_8));
			}
			assertTrue(BrokerSupport.await(120_000, () -> BrokerSupport.Observation.HANDLED.messages() >= records.size()),
					() -> "handled " + BrokerSupport.Observation.HANDLED.messages() + " of " + records.size());
		}

		assertEquals(records.size(), BrokerSupport.Observation.HANDLED.messages(), "no message twice or from elsewhere");
		assertEquals(List.of(374L, 11368L, 117L, 6080L, 538L, 13407L), List.copyOf(metrics.counts().values()));
		assertEquals(new GlobalStats(-1, 41_000.00, 109.21), statsRepository.get());
		assertEquals("[4, 22, 4, 7, 4, 8]", stateChanges.toString());
		assertEquals("[1, 7, 1, 2, 1, 2]", runningPhases.toString());
		Table71.assertMachines(repository.findAllInLineOrder(), mapper);
		assertTrue(Arrays.stream(states).allMatch(state -> state == MachineState.INITIALIZED_IDLE));
	}
}
