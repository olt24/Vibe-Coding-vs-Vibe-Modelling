package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor.Outcome;
import com.SE.Vibe.Coding_Base.monitoring.*;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class MessageProcessorTest {

	static final String BASE = "PLC/Island 1/";
	static final String BELT = BASE + "ConveyorBelt/ConveyorBelt01/measurements/internal/";
	static final String GRIPPER = BASE + "VacuumGripper/VacuumGripper01/measurements/input/";

	MonitoringMachineRepository repo;
	MachineRegistry registry;
	MessageProcessor processor;
	List<String> accepted = new ArrayList<>();

	@BeforeEach
	void setUp() {
		repo = RegistryTestSupport.repository();
		registry = new MachineRegistry("config/machines.json", repo, new java.util.Random(1));
		registry.register();
		processor = new MessageProcessor(registry, repo,
				List.<AcceptedMessageListener>of((m, s) -> accepted.add(m.getMachineId() + ":" + s)));
	}

	private Outcome send(String topic, String payload) {
		return processor.process(topic, payload.getBytes(StandardCharsets.UTF_8));
	}

	private MonitoringMachine machine(String id) {
		return registry.findAllInLineOrder().stream().filter(m -> m.getMachineId().equals(id)).findFirst().orElseThrow();
	}

	private List<Object> snapshotOthers(String exceptId) {
		return registry.findAllInLineOrder().stream().filter(m -> !m.getMachineId().equals(exceptId))
				.map(m -> List.of(m.getState(), m.typeColumns())).collect(java.util.stream.Collectors.toList());
	}

	@Test
	void ac3Sequence() {
		List<Object> othersBefore = snapshotOthers("ConveyorBelt01");
		MonitoringMachine belt = machine("ConveyorBelt01");

		assertEquals(Outcome.ACCEPTED, send(BELT + "isExecuting", "not json"));
		assertEquals(MachineState.ERROR, belt.getState());

		assertEquals(Outcome.ACCEPTED, send(BELT + "isExecuting", "{\"value\": true}"));
		assertEquals(MachineState.RUNNING, belt.getState());

		assertEquals(Outcome.IGNORED, send(BASE + "PunchingMachine/PunchingMachine01/measurements/internal/isExecuting", "{\"value\": true}"));
		assertEquals(MachineState.RUNNING, belt.getState());
		assertEquals(othersBefore, snapshotOthers("ConveyorBelt01"));
	}

	@Test
	void changesArePersisted() {
		send(GRIPPER + "vacuumActValve", "{\"value\": true}");
		MonitoringVacuumGripper stored = (MonitoringVacuumGripper) repo.findAll().stream()
				.filter(m -> m.getMachineId().equals("VacuumGripper01")).findFirst().orElseThrow();
		assertTrue(stored.isValve());
	}

	@Test
	void listenersSeeAcceptedMessagesOnly() {
		send(GRIPPER + "vacuumActValve", "{\"value\": true}");
		send(GRIPPER + "vacuumActValve", "{\"value\": \"yes\"}");
		send(GRIPPER + "vacuumActValve", "garbage");
		send(BASE + "events/received/message", "{\"value\": 1}");
		send(BASE + "PunchingMachine/PunchingMachine01/measurements/internal/isExecuting", "{\"value\": true}");
		assertEquals(List.of("VacuumGripper01:vacuumActValve"), accepted);
	}

	@Test
	void unlistedSignalsCountButChangeNothing() {
		MonitoringMachine g = machine("VacuumGripper01");
		var before = g.typeColumns();
		assertEquals(Outcome.ACCEPTED, send(GRIPPER + "command", "{\"value\": \"anything\"}"));
		assertEquals(Outcome.ACCEPTED, send(GRIPPER + "command_feedback", "{\"value\": {\"a\": 1}}"));
		assertEquals(Outcome.ACCEPTED, send(GRIPPER + "vacuumSensVerticalEndUp", "{\"value\": false}"));
		assertEquals(before, g.typeColumns());
		assertEquals(3, accepted.size());
	}

	@Test
	void unlistedSignalNeedsANonNullValue() {
		assertEquals(Outcome.INVALID, send(GRIPPER + "command", "{\"value\": null}"));
		assertEquals(Outcome.INVALID, send(GRIPPER + "command", "{\"other\": 1}"));
		assertEquals(Outcome.INVALID, send(GRIPPER + "command", "not json"));
	}

	@Test
	void invalidMessagesDoNotAffectLaterOnes() {
		assertEquals(Outcome.INVALID, send(GRIPPER + "vacuumSensRotEncoderCounter", "{\"value\": \"x\"}"));
		assertEquals(Outcome.INVALID, send(GRIPPER + "vacuumActValve", ""));
		assertEquals(Outcome.ACCEPTED, send(GRIPPER + "vacuumActValve", "{\"value\": true}"));
		assertTrue(((MonitoringVacuumGripper) machine("VacuumGripper01")).isValve());
	}

	@Test
	void oversizedPayloadIsDroppedEvenForIsExecuting() {
		String big = "{\"value\": \"" + "x".repeat(PayloadParser.MAX_BYTES) + "\"}";
		assertEquals(Outcome.INVALID, send(BELT + "isExecuting", big));
		assertEquals(MachineState.STOPPED, machine("ConveyorBelt01").getState());
	}

	@Test
	void isExecutingWithBadValueGivesError() {
		send(BELT + "isExecuting", "{\"value\": \"true\"}");
		assertEquals(MachineState.ERROR, machine("ConveyorBelt01").getState());
		send(BELT + "isExecuting", "{\"timestamp\": 5}");
		assertEquals(MachineState.ERROR, machine("ConveyorBelt01").getState());
		send(BELT + "isExecuting", "");
		assertEquals(MachineState.ERROR, machine("ConveyorBelt01").getState());
		assertEquals(3, accepted.size());
	}

	@Test
	void arrivalOrderDecidesTheResult() {
		send(BELT + "isExecuting", "{\"value\": true}");
		send(BELT + "isExecuting", "{\"value\": false}");
		assertEquals(MachineState.STOPPED, machine("ConveyorBelt01").getState());
	}

	@Test
	void aFailingListenerDoesNotStopProcessing() {
		MessageProcessor p = new MessageProcessor(registry, repo, List.<AcceptedMessageListener>of((m, s) -> {
			throw new IllegalStateException("boom");
		}));
		assertEquals(Outcome.ACCEPTED, p.process(GRIPPER + "vacuumActValve", "{\"value\": true}".getBytes(StandardCharsets.UTF_8)));
		assertTrue(((MonitoringVacuumGripper) machine("VacuumGripper01")).isValve());
	}

	@Test
	void payloadWithoutTimestampIsFine() {
		assertEquals(Outcome.ACCEPTED, send(BELT + "isExecuting", "{\"value\": true}"));
	}
}
