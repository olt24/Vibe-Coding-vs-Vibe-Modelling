package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.mockingDetails;
import static org.mockito.Mockito.verifyNoInteractions;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

import com.SE.Vibe.Coding_Base.twin.Branch;
import com.SE.Vibe.Coding_Base.twin.ColorPresent;
import com.SE.Vibe.Coding_Base.twin.GripperPosition;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.Twin;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.EnumSource;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.slf4j.Logger;

class MessageProcessorTest {

	private final TwinRegistry registry = new TwinRegistry();
	private final Logger log = mock(Logger.class);
	private final MessageProcessor processor = new MessageProcessor(registry, log);

	private Instant clock = Instant.parse("2026-01-01T00:00:00Z");

	// ---- Topic, payload and filtering (ING-2 to ING-4, REL-1) ----

	@Test
	void takesMachineAndSignalFromSegmentsFourAndSeven() {
		send("PLC/Island 1/SortingLine/SortingLine01/measurements/output/sortingLineActMotorConveyor",
				"{\"value\": true, \"timestamp\": \"ignored\"}");

		assertEquals(true, value(Machine.SORTING_LINE_01, "conveyorRunning"));
	}

	@Test
	void acceptsMoreThanSevenSegmentsAndUsesTheSeventh() {
		send("a/b/c/HighBay01/e/f/isExecuting/extra", json("true"));

		assertEquals(MachineState.RUNNING, twin(Machine.HIGH_BAY_01).state());
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"", "isExecuting", "PLC/Island 1/x/HighBay01/isExecuting",
			// six segments
			"PLC/Island 1/HighBay/HighBay01/measurements/isExecuting",
			// the seventh segment is empty
			"PLC/Island 1/HighBay/HighBay01/measurements/internal/",
			"PLC/Island 1/HighBay/PunchingMachine01/measurements/internal/isExecuting",
			"PLC/Island 1/HighBay/Island 1 HighBay01/measurements/internal/isExecuting",
			"PLC/Island 1/HighBay/highbay01/measurements/internal/isExecuting",
			"PLC/Island 1/HighBay/HighBay01/measurements/internal/isexecuting",
			"PLC/Island 1/HighBay/HighBay01/measurements/internal/command" })
	void ignoresUnusableTopicsSilentlyAndGoesOn(String topic) {
		assertIgnored(() -> send(topic, json("true")));

		verifyNoInteractions(log);
		assertNextMessageApplies();
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"", "   ", "not json", "{\"value\": true", "{\"value\": true} junk", "{\"value\": true}{}",
			"[true]", "[{\"value\": true}]", "true", "\"value\"", "null", "{}", "{\"Value\": true}",
			"{\"value\": null}", "{\"value\": {\"value\": true}}", "{\"value\": [true]}", "{\"value\": NaN}" })
	void ignoresUnusablePayloadsSilentlyAndGoesOn(String payload) {
		assertIgnored(() -> send(topic(Machine.HIGH_BAY_01, "isExecuting"), payload));

		verifyNoInteractions(log);
		assertNextMessageApplies();
	}

	static Stream<byte[]> hostilePayloads() {
		return Stream.of(
				new byte[] { (byte) 0xff, (byte) 0xfe, 0, 1, 2 },
				new byte[] { '{', '"', 'v', 'a', 'l', 'u', 'e', '"', ':', '"', (byte) 0xc3 },
				("{\"value\":" + "[".repeat(100_000)).getBytes(StandardCharsets.UTF_8),
				("{\"value\":" + "[".repeat(100_000) + "]".repeat(100_000) + "}").getBytes(StandardCharsets.UTF_8),
				("{\"a\":".repeat(100_000) + "1" + "}".repeat(100_000)).getBytes(StandardCharsets.UTF_8));
	}

	@ParameterizedTest
	@MethodSource("hostilePayloads")
	void survivesHostilePayloads(byte[] payload) {
		assertIgnored(() -> assertDoesNotThrow(
				() -> processor.process(topic(Machine.HIGH_BAY_01, "isExecuting"), payload, tick())));

		assertNextMessageApplies();
	}

	static Stream<Arguments> missingArguments() {
		String topic = topic(Machine.HIGH_BAY_01, "isExecuting");
		byte[] payload = "{\"value\":true}".getBytes(StandardCharsets.UTF_8);
		Instant now = Instant.EPOCH;
		return Stream.of(Arguments.of(null, payload, now), Arguments.of(topic, null, now),
				Arguments.of(topic, payload, null));
	}

	@ParameterizedTest
	@MethodSource("missingArguments")
	void survivesMissingArguments(String topic, byte[] payload, Instant arrivalTime) {
		assertIgnored(() -> assertDoesNotThrow(() -> processor.process(topic, payload, arrivalTime)));

		assertNextMessageApplies();
	}

	@ParameterizedTest
	@CsvSource(delimiter = '|', value = {
			"HIGH_BAY_01 | isExecuting | \"true\"",
			"HIGH_BAY_01 | isExecuting | 1",
			"HIGH_BAY_01 | highbaySensHorizontalEncoderCounter | true",
			"HIGH_BAY_01 | highbaySensHorizontalEncoderCounter | \"780\"",
			"HIGH_BAY_01 | highbaySensHorizontalEncoderCounter | 1e400",
			"VACUUM_GRIPPER_01 | vacuumSensRotEncoderCounter | -1e400",
			"SORTING_LINE_01 | command | true",
			"SORTING_LINE_01 | sortingLineActRedEjector | 0" })
	void logsAndIgnoresWrongTypes(Machine machine, String signal, String rawValue) {
		assertIgnored(() -> send(topic(machine, signal), json(rawValue)));

		assertEquals(1, mockingDetails(log).getInvocations().size());
		assertEquals("warn", mockingDetails(log).getInvocations().iterator().next().getMethod().getName());
		assertNextMessageApplies();
	}

	@Test
	void countsEveryMessageAsAppliedOrIgnored() {
		send(topic(Machine.HIGH_BAY_01, "isExecuting"), json("true"));
		send("too/short", json("true"));
		send(topic(Machine.HIGH_BAY_01, "isExecuting"), "garbage");

		assertEquals(new MessageCounts(3, 1, 2), processor.counts());
	}

	// ---- Timestamp and listeners (ING-5, I-3) ----

	@Test
	void setsTheArrivalTimeEvenWhenNoValueChanges() {
		send(topic(Machine.MULTI_PROCESSING_01, "multiProcessingActGripperToOven"), json("false"));

		assertEquals(clock, twin(Machine.MULTI_PROCESSING_01).timestamp());
		assertTrue(twin(Machine.MULTI_PROCESSING_01).hasSameValues(Twin.initial(Machine.MULTI_PROCESSING_01)));
		assertNull(twin(Machine.HIGH_BAY_01).timestamp());
		assertEquals(new MessageCounts(1, 1, 0), processor.counts());
	}

	@Test
	void notifiesOnlyWhenAValueChanges() {
		List<String> changes = new ArrayList<>();
		processor.addListener((previous, current) -> changes.add(previous.state() + ">" + current.state()));

		send(Machine.HIGH_BAY_01, "isExecuting", "false");
		send(Machine.HIGH_BAY_01, "isExecuting", "true");
		send(Machine.HIGH_BAY_01, "isExecuting", "true");
		send(Machine.HIGH_BAY_01, "highbayActUp", "true");
		send(Machine.HIGH_BAY_01, "isExecuting", "false");

		assertEquals(List.of("IDLE>RUNNING", "RUNNING>RUNNING", "RUNNING>IDLE"), changes);
	}

	@Test
	void aFailingListenerStopsNeitherOtherListenersNorLaterMessages() {
		List<Twin> seen = new ArrayList<>();
		processor.addListener((previous, current) -> {
			throw new AssertionError("broken listener");
		});
		processor.addListener((previous, current) -> seen.add(current));

		send(Machine.HIGH_BAY_01, "isExecuting", "true");
		send(Machine.HIGH_BAY_01, "isExecuting", "false");

		assertEquals(2, seen.size());
		assertEquals(MachineState.IDLE, twin(Machine.HIGH_BAY_01).state());
		assertEquals(new MessageCounts(2, 2, 0), processor.counts());
		assertTrue(mockingDetails(log).getInvocations().stream()
				.allMatch(call -> call.getMethod().getName().equals("error")));
	}

	// ---- SRS Table 3.1 ----

	@ParameterizedTest
	@EnumSource(Machine.class)
	void isExecutingSetsTheStateOfEveryMachine(Machine machine) {
		send(machine, "isExecuting", "true");
		assertEquals(MachineState.RUNNING, twin(machine).state());

		send(machine, "isExecuting", "false");
		assertEquals(MachineState.IDLE, twin(machine).state());
	}

	@Test
	void conveyorBeltExecutingAlsoRunsItsConveyor() {
		send(Machine.CONVEYOR_BELT_01, "isExecuting", "true");
		assertEquals(true, value(Machine.CONVEYOR_BELT_01, "conveyorRunning"));

		send(Machine.CONVEYOR_BELT_01, "isExecuting", "false");
		assertEquals(false, value(Machine.CONVEYOR_BELT_01, "conveyorRunning"));

		send(Machine.SORTING_LINE_01, "isExecuting", "true");
		assertEquals(false, value(Machine.SORTING_LINE_01, "conveyorRunning"));
	}

	@ParameterizedTest
	@CsvSource({
			"SORTING_LINE_01, sortingLineActMotorConveyor, conveyorRunning",
			"CONVEYOR_BELT_01, conveyorActForward, forward",
			"MULTI_PROCESSING_01, multiProcessingSensTurntablePosVacuum, turntablePosVacuum",
			"MULTI_PROCESSING_01, multiProcessingSensTurntablePosBelt, turntablePosBelt",
			"MULTI_PROCESSING_01, multiProcessingSensTurntablePosSaw, turntablePosSaw",
			"MULTI_PROCESSING_01, multiProcessingSensOven, sensOven",
			"MULTI_PROCESSING_01, multiProcessingOvenLight, ovenLight",
			"MULTI_PROCESSING_01, multiProcessingCompressor, compressorOn",
			"HIGH_BAY_01, highbayActCantileverForward, cantileverForward",
			"HIGH_BAY_01, highbayActCantileverBackward, cantileverBackward",
			"HIGH_BAY_01, highbayActUp, cantileverUp",
			"HIGH_BAY_01, highbayActDown, cantileverDown",
			"HIGH_BAY_01, highbayActConveyorForward, conveyorForward",
			"HIGH_BAY_01, highbayActConveyorBackward, conveyorBackward" })
	void aBooleanSignalSetsExactlyItsAttribute(Machine machine, String signal, String attribute) {
		send(machine, signal, "true");
		assertTrue(twin(machine).hasSameValues(Twin.initial(machine).withAttribute(attribute, true)));

		send(machine, signal, "false");
		assertTrue(twin(machine).hasSameValues(Twin.initial(machine)));
	}

	@ParameterizedTest
	@CsvSource(delimiter = '|', value = {
			"COMMAND SORTING 4 EJECT [<Color.RED: 1>] | RED",
			"COMMAND SORTING 4 EJECT [<Color.BLUE: 2>] | BLUE",
			"<Color.WHITE: 3> | WHITE" })
	void commandSetsTheColour(String command, ColorPresent expected) {
		// As recorded in M-1, the value itself contains quote characters.
		send(Machine.SORTING_LINE_01, "command", "\"\\\"" + command + "\\\"\"");

		assertEquals(expected, value(Machine.SORTING_LINE_01, "colorPresent"));
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "COMMAND SORTING 0 SETUP []", "Color.RED", "<Color.GREEN: 4>", "<Color.red: 1>" })
	void commandWithoutAColourIsAppliedButChangesNothingAndLogsNothing(String command) {
		send(Machine.SORTING_LINE_01, "command", "\"<Color.BLUE: 2>\"");
		send(topic(Machine.SORTING_LINE_01, "command"), json("\"" + command + "\""));

		assertEquals(ColorPresent.BLUE, value(Machine.SORTING_LINE_01, "colorPresent"));
		assertEquals(new MessageCounts(2, 2, 0), processor.counts());
		verifyNoInteractions(log);
	}

	@ParameterizedTest
	@CsvSource({
			"BLUE, sortingLineActRedEjector, LEFT", "BLUE, sortingLineActBlueEjector, LEFT",
			"BLUE, sortingLineActWhiteEjector, LEFT", "RED, sortingLineActRedEjector, MIDDLE",
			"RED, sortingLineActBlueEjector, MIDDLE", "RED, sortingLineActWhiteEjector, MIDDLE",
			"WHITE, sortingLineActRedEjector, RIGHT", "WHITE, sortingLineActBlueEjector, RIGHT",
			"WHITE, sortingLineActWhiteEjector, RIGHT" })
	void theColourDecidesTheBranchWhicheverEjectorFires(ColorPresent color, String ejector, Branch branch) {
		send(Machine.SORTING_LINE_01, "command", "\"<Color." + color + ": 1>\"");
		send(Machine.SORTING_LINE_01, ejector, "false");
		assertNull(value(Machine.SORTING_LINE_01, "ejectedToBranch"));

		send(Machine.SORTING_LINE_01, ejector, "true");
		assertEquals(branch, value(Machine.SORTING_LINE_01, "ejectedToBranch"));

		send(Machine.SORTING_LINE_01, ejector, "false");
		assertEquals(branch, value(Machine.SORTING_LINE_01, "ejectedToBranch"));
	}

	@Test
	void anEjectorWithoutAColourOnlySetsTheTimestamp() {
		send(Machine.SORTING_LINE_01, "sortingLineActRedEjector", "true");

		assertNull(value(Machine.SORTING_LINE_01, "ejectedToBranch"));
		assertEquals(clock, twin(Machine.SORTING_LINE_01).timestamp());
		assertEquals(new MessageCounts(1, 1, 0), processor.counts());
	}

	@ParameterizedTest
	@EnumSource(value = Machine.class, names = { "VACUUM_GRIPPER_01", "VACUUM_GRIPPER_02" })
	void gripperCountsAreConverted(Machine gripper) {
		send(gripper, "vacuumSensRotEncoderCounter", "2690");
		send(gripper, "vacuumSensVerticalEncoderCounter", "1770");
		send(gripper, "vacuumSensArmEncoderCounter", "909");

		assertEquals((2690 / 61.2 * 360) % 360, (double) value(gripper, "rotation"), 1e-9);
		assertEquals(118L, value(gripper, "height"));
		assertEquals(61L, value(gripper, "forward"));
	}

	@ParameterizedTest
	@CsvSource({ "0, 0", "7, 0", "8, 1", "1770, 118", "22.5, 2", "-8, -1", "-7, 0" })
	void gripperMillimetresAreRounded(String count, long millimetres) {
		send(Machine.VACUUM_GRIPPER_01, "vacuumSensVerticalEncoderCounter", count);
		send(Machine.VACUUM_GRIPPER_01, "vacuumSensArmEncoderCounter", count);

		assertEquals(millimetres, value(Machine.VACUUM_GRIPPER_01, "height"));
		assertEquals(millimetres, value(Machine.VACUUM_GRIPPER_01, "forward"));
	}

	@ParameterizedTest
	@ValueSource(strings = { "0", "-0.0", "61.2", "-61.2", "122.4", "1", "-1", "2690", "-2690", "12.5",
			"-1e-18", "1e15", "-1e15", "1e308", "-1e308", "1.7976931348623157e308" })
	void rotationStaysInRange(String count) {
		send(Machine.VACUUM_GRIPPER_02, "vacuumSensRotEncoderCounter", count);

		double rotation = (double) value(Machine.VACUUM_GRIPPER_02, "rotation");
		assertTrue(rotation >= 0 && rotation < 360, count + " gave " + rotation);
		assertTrue(Double.compare(rotation, -0.0) != 0, "negative zero");
	}

	@Test
	void negativeRotationWrapsAndIsNotRounded() {
		send(Machine.VACUUM_GRIPPER_01, "vacuumSensRotEncoderCounter", "-1");

		assertEquals(360 - 360 / 61.2, (double) value(Machine.VACUUM_GRIPPER_01, "rotation"), 1e-9);
	}

	@ParameterizedTest
	@CsvSource({ "multiProcessingSensVacuumGripperAtOven, OVEN",
			"multiProcessingSensVacuumGripperAtTurntable, TURNTABLE", "multiProcessingActGripperToOven, MOVING",
			"multiProcessingActGripperToTurntable, MOVING" })
	void gripperPositionChangesOnlyOnTrue(String signal, GripperPosition position) {
		send(Machine.MULTI_PROCESSING_01, signal, "false");
		assertNull(value(Machine.MULTI_PROCESSING_01, "gripperPosition"));

		send(Machine.MULTI_PROCESSING_01, signal, "true");
		send(Machine.MULTI_PROCESSING_01, signal, "false");
		assertEquals(position, value(Machine.MULTI_PROCESSING_01, "gripperPosition"));
	}

	@Test
	void gripperMovesAndArrives() {
		send(Machine.MULTI_PROCESSING_01, "multiProcessingActGripperToOven", "true");
		assertEquals(GripperPosition.MOVING, value(Machine.MULTI_PROCESSING_01, "gripperPosition"));

		send(Machine.MULTI_PROCESSING_01, "multiProcessingActGripperToOven", "false");
		assertEquals(GripperPosition.MOVING, value(Machine.MULTI_PROCESSING_01, "gripperPosition"));

		send(Machine.MULTI_PROCESSING_01, "multiProcessingSensVacuumGripperAtOven", "true");
		assertEquals(GripperPosition.OVEN, value(Machine.MULTI_PROCESSING_01, "gripperPosition"));
	}

	@Test
	void highBayCountsAreKeptRaw() {
		send(Machine.HIGH_BAY_01, "highbaySensHorizontalEncoderCounter", "780");
		send(Machine.HIGH_BAY_01, "highbaySensVerticalEncoderCounter", "-3.5");
		assertEquals(780L, value(Machine.HIGH_BAY_01, "horizontal"));
		assertEquals(-3.5, value(Machine.HIGH_BAY_01, "height"));

		send(Machine.HIGH_BAY_01, "highbaySensHorizontalEncoderCounter", "12.0");
		send(Machine.HIGH_BAY_01, "highbaySensVerticalEncoderCounter", "1e30");
		assertEquals(12L, value(Machine.HIGH_BAY_01, "horizontal"));
		assertEquals(1e30, value(Machine.HIGH_BAY_01, "height"));
	}

	@ParameterizedTest
	@CsvSource({ "CONVEYOR_BELT_01, sortingLineActMotorConveyor", "VACUUM_GRIPPER_01, conveyorActForward",
			"HIGH_BAY_01, multiProcessingSensOven", "MULTI_PROCESSING_01, highbayActUp",
			"SORTING_LINE_01, vacuumSensRotEncoderCounter" })
	void aSignalOfAnotherMachineTypeIsIgnored(Machine machine, String signal) {
		assertIgnored(() -> send(machine, signal, "true"));

		verifyNoInteractions(log);
	}

	// ---- helpers ----

	private static String topic(Machine machine, String signal) {
		return "PLC/Island 1/Station/" + machine.machineName() + "/measurements/internal/" + signal;
	}

	private static String json(String rawValue) {
		return "{\"value\": " + rawValue + "}";
	}

	private void send(Machine machine, String signal, String rawValue) {
		send(topic(machine, signal), json(rawValue));
	}

	private void send(String topic, String payload) {
		processor.process(topic, payload.getBytes(StandardCharsets.UTF_8), tick());
	}

	private Instant tick() {
		clock = clock.plusMillis(1);
		return clock;
	}

	private Twin twin(Machine machine) {
		return registry.get(machine);
	}

	private Object value(Machine machine, String attribute) {
		return twin(machine).attribute(attribute);
	}

	/** The action must count one ignored message and leave every twin, timestamps included, untouched. */
	private void assertIgnored(Runnable action) {
		List<Twin> before = registry.all();
		MessageCounts counts = processor.counts();

		action.run();

		assertEquals(before, registry.all());
		assertEquals(new MessageCounts(counts.received() + 1, counts.applied(), counts.ignored() + 1),
				processor.counts());
	}

	private void assertNextMessageApplies() {
		long applied = processor.counts().applied();

		send(Machine.HIGH_BAY_01, "isExecuting", "true");

		assertEquals(MachineState.RUNNING, twin(Machine.HIGH_BAY_01).state());
		assertEquals(applied + 1, processor.counts().applied());
	}
}
