package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

import com.SE.Vibe.Coding_Base.config.MachineConfigurationLoader;
import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MachineRepository;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringConveyorBelt;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;

class MessageProcessorTests {

	private static final String ISLAND = "PLC/Island 1/";
	private static final String BELT = ISLAND + "ConveyorBelt/ConveyorBelt01";
	private static final String EXECUTING = BELT + "/measurements/internal/isExecuting";
	private static final String FEEDBACK = BELT + "/events/emitted/machine_feedback";
	private static final String PUNCHING = ISLAND + "PunchingMachine/PunchingMachine01/measurements/internal/isExecuting";

	private final List<String> stored = new ArrayList<>();
	private final List<String> accepted = new ArrayList<>();

	/** Records what would be written instead of using a database. */
	private final MachineRepository repository = new MachineRepository(null) {

		@Override
		public void insert(MonitoringMachine machine) {
		}

		@Override
		public void update(MonitoringMachine machine) {
			stored.add(machine.getDisplayName() + " " + machine.getState());
		}
	};

	private final MachineRegistry registry = new MachineRegistry(
			new MachineConfigurationLoader().load(Path.of("config/machines.json")), repository);

	private final MessageProcessor processor = new MessageProcessor(registry,
			List.of(machine -> accepted.add(machine.getDisplayName())));

	private void send(String topic, String payload) {
		processor.handle(topic, payload.getBytes(StandardCharsets.UTF_8));
	}

	private MonitoringConveyorBelt belt() {
		return (MonitoringConveyorBelt) registry.findByTopic(BELT).orElseThrow();
	}

	private List<MachineState> states() {
		return registry.machines().stream().map(MonitoringMachine::getState).collect(Collectors.toList());
	}

	/** SRS AC-3. */
	@Test
	void entersErrorAndRecovers() {
		send(EXECUTING, "not json");
		assertEquals(MachineState.ERROR, belt().getState());
		send(EXECUTING, "{\"value\": true}");
		assertEquals(MachineState.RUNNING, belt().getState());
		List<MachineState> before = states();
		send(PUNCHING, "{\"value\": true}");

		assertEquals(before, states());
		assertEquals(List.of("ConveyorBelt #1 ERROR", "ConveyorBelt #1 RUNNING"), stored);
		assertEquals(List.of("ConveyorBelt #1", "ConveyorBelt #1"), accepted);
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "not json", "[true]", "{}", "{\"value\": null}", "{\"value\": \"true\"}",
			"{\"value\": 1}" })
	void setsErrorForAnUnreadableExecutionSignalAndCountsIt(String payload) {
		belt().setConveyorRunning(true);

		send(EXECUTING, payload);

		assertEquals(MachineState.ERROR, belt().getState());
		assertTrue(belt().isConveyorRunning(), "no other attribute changes");
		assertEquals(1, accepted.size());
	}

	@Test
	void stopsOnAFalseExecutionSignalWithoutATimestamp() {
		send(EXECUTING, "{\"value\": true}");
		send(EXECUTING, "{\"value\": false}");

		assertEquals(MachineState.STOPPED, belt().getState());
	}

	private static String feedback(String status) {
		return "{\"value\": \"{\\\"jsonType\\\": \\\"MACHINE_FEEDBACK\\\", \\\"status\\\": \\\"" + status
				+ "\\\", \\\"info\\\": \\\"\\\"}\"}";
	}

	@ParameterizedTest
	@CsvSource({ "STOPPED, STOPPED", "RUNNING, RUNNING", "UNINITIALIZED_IDLE, UNINITIALIZED_IDLE",
			"INITIALIZED_IDLE, INITIALIZED_IDLE", "ERROR, ERROR", "UNINITIALIZED_ACTIVE, STOPPED",
			"INITIALIZED_ACTIVE, STOPPED", "initialized_idle, STOPPED", "BUSY, STOPPED" })
	void takesTheStateThatTheFeedbackStatusNames(String status, MachineState expected) {
		send(FEEDBACK, feedback(status));

		assertEquals(expected, belt().getState());
		assertEquals(1, accepted.size(), "the message counts either way");
	}

	@Test
	void countsFeedbackWithoutAStatus() {
		send(FEEDBACK, "{\"value\": \"{}\"}");

		assertEquals(1, accepted.size());
		assertEquals(List.of(), stored);
	}

	@ParameterizedTest
	@ValueSource(strings = { "not json", "{}", "{\"value\": null}", "{\"value\": 3}",
			"{\"value\": {\"status\": \"ERROR\"}}", "{\"value\": \"ERROR\"}", "{\"value\": \"[1]\"}" })
	void rejectsInvalidFeedback(String payload) {
		send(FEEDBACK, payload);

		assertEquals(MachineState.STOPPED, belt().getState());
		assertEquals(List.of(), accepted);
	}

	@ParameterizedTest
	@ValueSource(strings = { "not json", "{}", "{\"value\": null}", "{\"value\": \"true\"}", "{\"value\": 1}" })
	void rejectsAnInvalidValueOfAListedSignal(String payload) {
		send(BELT + "/measurements/input/conveyorActForward", payload);

		assertFalse(belt().isForward());
		assertEquals(List.of(), accepted);
		assertEquals(List.of(), stored);
	}

	@ParameterizedTest
	@ValueSource(strings = { "{\"value\": \"text\"}", "{\"value\": 1.5}", "{\"value\": {\"a\": 1}}",
			"{\"value\": false}" })
	void countsAnyValueOfAnUnlistedSignalWithoutStoring(String payload) {
		send(BELT + "/events/emitted/command", payload);

		assertEquals(1, accepted.size());
		assertEquals(List.of(), stored);
	}

	@ParameterizedTest
	@ValueSource(strings = { PUNCHING, ISLAND + "events/emitted/command", BELT, BELT + "/other/internal/isExecuting",
			"PLC/Island 2/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting" })
	void ignoresOtherTopicsAndUnregisteredMachines(String topic) {
		send(topic, "{\"value\": true}");

		assertEquals(List.of(), accepted);
		assertEquals(List.of(), stored);
	}

	@Test
	void dropsOversizedPayloadsEvenOnTheExecutionSignal() {
		String start = "{\"value\": true, \"x\": \"";
		String longest = start + "a".repeat(102_400 - start.length() - 2) + "\"}";

		send(EXECUTING, longest.replace("aa\"}", "aaa\"}"));
		assertEquals(MachineState.STOPPED, belt().getState());
		assertEquals(List.of(), accepted);

		send(EXECUTING, longest);
		assertEquals(MachineState.RUNNING, belt().getState());
	}

	@Test
	void storesOnlyChanges() {
		send(EXECUTING, "{\"value\": true}");
		send(EXECUTING, "{\"value\": true}");

		assertEquals(1, stored.size());
		assertEquals(2, accepted.size());
	}
}
