package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

import com.SE.Vibe.Coding_Base.twin.EjectBranch;
import com.SE.Vibe.Coding_Base.twin.GripperPosition;
import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;
import com.SE.Vibe.Coding_Base.twin.TwinState;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.EnumSource;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;

class MessageProcessorTest {

	private static final Instant ARRIVAL = Instant.parse("2025-05-12T11:59:14.042698Z");

	private final LiveTwins twins = new LiveTwins();
	private final RecordingLog log = new RecordingLog();
	private final MessageProcessor processor = new MessageProcessor(twins, log.logger);

	// ---- invalid input (ING-2 to ING-4, REL-1) -------------------------------

	static Stream<Arguments> silentlyIgnored() {
		String valid = topic(Machine.SORTING_LINE_01, "isExecuting");
		String on = "{\"value\": true}";
		return Stream.of(
				Arguments.of("short topic", "PLC/Island 1/SortingLine/SortingLine01/measurements/isExecuting", on),
				Arguments.of("empty topic", "", on),
				Arguments.of("empty last segment", "PLC/Island 1/SortingLine/SortingLine01/measurements/internal/", on),
				Arguments.of("empty payload", valid, ""),
				Arguments.of("not JSON", valid, "true story"),
				Arguments.of("truncated JSON", valid, "{\"value\": true"),
				Arguments.of("JSON array", valid, "[{\"value\": true}]"),
				Arguments.of("JSON scalar", valid, "true"),
				Arguments.of("trailing text", valid, "{\"value\": true} x"),
				Arguments.of("second object", valid, "{\"value\": true}{\"value\": true}"),
				Arguments.of("NaN literal", valid, "{\"value\": NaN}"),
				Arguments.of("no value", valid, "{\"other\": true}"),
				Arguments.of("null value", valid, "{\"value\": null}"),
				Arguments.of("object value", valid, "{\"value\": {\"value\": true}}"),
				Arguments.of("array value", valid, "{\"value\": [true]}"),
				Arguments.of("unknown machine",
						"PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/internal/isExecuting", on),
				Arguments.of("island prefix on the machine name",
						"PLC/Island 1/SortingLine/Island1SortingLine01/measurements/internal/isExecuting", on),
				Arguments.of("unknown signal", topic(Machine.SORTING_LINE_01, "sortingLineSensInputLightBarrier"), on),
				Arguments.of("signal of another machine", topic(Machine.VACUUM_GRIPPER_01, "command"),
						"{\"value\": \"<Color.RED: 1>\"}"),
				Arguments.of("signal name in the wrong case", topic(Machine.SORTING_LINE_01, "isexecuting"), on));
	}

	@ParameterizedTest(name = "{0}")
	@MethodSource("silentlyIgnored")
	void ignoresWithoutLoggingAndStillAppliesTheNextMessage(String name, String topic, String payload) {
		send(topic, payload);

		assertAllInitial();
		assertEquals(List.of(), log.warnings);
		assertEquals(new IngestionCounts(1, 0, 1), processor.counts());
		assertNextValidMessageIsApplied();
	}

	@ParameterizedTest
	@CsvSource(delimiter = ';', value = {
			"SORTING_LINE_01;isExecuting;\"true\"",
			"SORTING_LINE_01;isExecuting;1",
			"SORTING_LINE_01;sortingLineActMotorConveyor;\"on\"",
			"SORTING_LINE_01;sortingLineActRedEjector;0",
			"SORTING_LINE_01;command;true",
			"VACUUM_GRIPPER_01;vacuumSensRotEncoderCounter;\"2690\"",
			"VACUUM_GRIPPER_01;vacuumSensRotEncoderCounter;1e400",
			"VACUUM_GRIPPER_02;vacuumSensVerticalEncoderCounter;true",
			"CONVEYOR_BELT_01;conveyorActForward;5",
			"MULTI_PROCESSING_01;multiProcessingActGripperToOven;\"true\"",
			"HIGH_BAY_01;highbaySensHorizontalEncoderCounter;-1e999",
			"HIGH_BAY_01;highbayActUp;12.5"
	})
	void ignoresAndLogsAWrongValueType(Machine machine, String signal, String value) {
		sendValue(machine, signal, value);

		assertAllInitial();
		assertEquals(1, log.warnings.size(), log.warnings.toString());
		assertTrue(log.warnings.get(0).contains(machine.machineName()), log.warnings.get(0));
		assertTrue(log.warnings.get(0).contains(signal), log.warnings.get(0));
		assertEquals(new IngestionCounts(1, 0, 1), processor.counts());
		assertNextValidMessageIsApplied();
	}

	@Test
	void theTypeErrorLogDoesNotRepeatThePayload() {
		sendValue(Machine.SORTING_LINE_01, "isExecuting", "\"secret-payload-text\"");

		assertTrue(!log.warnings.get(0).contains("secret-payload-text"), log.warnings.get(0));
	}

	@Test
	void survivesDeeplyNestedAndBinaryPayloadsAndNullArguments() {
		String valid = topic(Machine.SORTING_LINE_01, "isExecuting");
		byte[] deep = ("{\"value\":" + "[".repeat(200_000) + "]".repeat(200_000) + "}")
				.getBytes(StandardCharsets.UTF_8);

		assertDoesNotThrow(() -> {
			processor.process(valid, deep, ARRIVAL);
			processor.process(valid, new byte[] { (byte) 0xff, (byte) 0xfe, (byte) 0x00, (byte) 0xc3 }, ARRIVAL);
			processor.process(valid, null, ARRIVAL);
			processor.process(null, bytes("{\"value\": true}"), ARRIVAL);
			processor.process(valid, bytes("{\"value\": true}"), null);
		});

		assertAllInitial();
		assertEquals(new IngestionCounts(5, 0, 5), processor.counts());
		assertNextValidMessageIsApplied();
	}

	// ---- rules of Table 3.1 --------------------------------------------------

	@ParameterizedTest
	@EnumSource(Machine.class)
	void isExecutingSetsTheStateOfEveryMachine(Machine machine) {
		sendValue(machine, "isExecuting", "true");
		assertEquals(TwinState.RUNNING, twins.get(machine).state());

		sendValue(machine, "isExecuting", "false");
		assertEquals(TwinState.IDLE, twins.get(machine).state());
	}

	@Test
	void isExecutingAlsoDrivesTheConveyorBelt() {
		sendValue(Machine.CONVEYOR_BELT_01, "isExecuting", "true");
		assertEquals(true, attribute(Machine.CONVEYOR_BELT_01, "conveyorRunning"));

		sendValue(Machine.CONVEYOR_BELT_01, "isExecuting", "false");
		assertEquals(false, attribute(Machine.CONVEYOR_BELT_01, "conveyorRunning"));
	}

	@Test
	void isExecutingDoesNotDriveTheSortingLineConveyor() {
		sendValue(Machine.SORTING_LINE_01, "isExecuting", "true");

		assertEquals(false, attribute(Machine.SORTING_LINE_01, "conveyorRunning"));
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
			"HIGH_BAY_01, highbayActConveyorBackward, conveyorBackward"
	})
	void aBooleanAttributeFollowsExactlyItsSignal(Machine machine, String signal, String name) {
		sendValue(machine, signal, "true");

		var expected = new java.util.LinkedHashMap<>(machine.type().initialAttributes());
		expected.put(name, true);
		assertEquals(expected, twins.get(machine).attributes());
		assertEquals(TwinState.IDLE, twins.get(machine).state());

		sendValue(machine, signal, "false");
		assertEquals(machine.type().initialAttributes(), twins.get(machine).attributes());
	}

	@ParameterizedTest
	@EnumSource(PackageColor.class)
	void aCommandSetsTheDetectedColour(PackageColor color) {
		// As in the recording, the string value itself contains quote characters.
		sendValue(Machine.SORTING_LINE_01, "command",
				"\"\\\"COMMAND SORTING 4 EJECT [<Color." + color + ": 1>]\\\"\"");

		assertEquals(color, attribute(Machine.SORTING_LINE_01, "colorPresent"));
	}

	@ParameterizedTest
	@ValueSource(strings = { "\"COMMAND SORTING 0 SETUP []\"", "\"RED\"", "\"<Color.GREEN: 4>\"", "\"\"" })
	void aCommandWithoutAColourIsAppliedButChangesNothingAndIsNotLogged(String value) {
		sendValue(Machine.SORTING_LINE_01, "command", "\"<Color.BLUE: 2>\"");

		sendValue(Machine.SORTING_LINE_01, "command", value);

		assertEquals(PackageColor.BLUE, attribute(Machine.SORTING_LINE_01, "colorPresent"));
		assertEquals(new IngestionCounts(2, 2, 0), processor.counts());
		assertEquals(List.of(), log.warnings);
	}

	@ParameterizedTest
	@CsvSource({
			"BLUE, sortingLineActRedEjector, LEFT",
			"BLUE, sortingLineActBlueEjector, LEFT",
			"BLUE, sortingLineActWhiteEjector, LEFT",
			"RED, sortingLineActRedEjector, MIDDLE",
			"RED, sortingLineActBlueEjector, MIDDLE",
			"RED, sortingLineActWhiteEjector, MIDDLE",
			"WHITE, sortingLineActRedEjector, RIGHT",
			"WHITE, sortingLineActBlueEjector, RIGHT",
			"WHITE, sortingLineActWhiteEjector, RIGHT"
	})
	void theEjectionBranchFollowsTheColourNotTheEjector(PackageColor color, String ejector, EjectBranch branch) {
		sendValue(Machine.SORTING_LINE_01, "command", "\"<Color." + color + ": 1>\"");

		sendValue(Machine.SORTING_LINE_01, ejector, "true");

		assertEquals(branch, attribute(Machine.SORTING_LINE_01, "ejectedToBranch"));
	}

	@ParameterizedTest
	@ValueSource(strings = { "sortingLineActRedEjector", "sortingLineActBlueEjector", "sortingLineActWhiteEjector" })
	void anEjectorDoesNothingWithoutAColourOrWhenFalse(String ejector) {
		sendValue(Machine.SORTING_LINE_01, ejector, "true");
		assertNull(attribute(Machine.SORTING_LINE_01, "ejectedToBranch"));

		sendValue(Machine.SORTING_LINE_01, "command", "\"<Color.RED: 1>\"");
		sendValue(Machine.SORTING_LINE_01, ejector, "false");
		assertNull(attribute(Machine.SORTING_LINE_01, "ejectedToBranch"));

		// A false value also keeps an earlier branch.
		sendValue(Machine.SORTING_LINE_01, ejector, "true");
		sendValue(Machine.SORTING_LINE_01, "command", "\"<Color.WHITE: 3>\"");
		sendValue(Machine.SORTING_LINE_01, ejector, "false");
		assertEquals(EjectBranch.MIDDLE, attribute(Machine.SORTING_LINE_01, "ejectedToBranch"));
	}

	@ParameterizedTest
	@CsvSource({
			"0, 0.0",
			"2690, 343.5294117647059",
			"15.3, 90.0",
			"61.2, 0.0",
			"612, 0.0",
			"-612, 0.0",
			"61200, 0.0",
			"-15.3, 270.0",
			"-1, 354.11764705882354",
			"673.2, 0.0"
	})
	void rotationIsInDegreesFromZeroToBelow360(String count, double degrees) {
		for (Machine gripper : List.of(Machine.VACUUM_GRIPPER_01, Machine.VACUUM_GRIPPER_02)) {
			sendValue(gripper, "vacuumSensRotEncoderCounter", count);

			double rotation = (Double) attribute(gripper, "rotation");
			// 673.2 is eleven turns but not exact in binary, so allow a rounding error around 0 and 360.
			double difference = Math.abs(rotation - degrees);
			assertTrue(Math.min(difference, 360 - difference) < 1e-9, count + " gave " + rotation);
			assertTrue(rotation >= 0 && rotation < 360, count + " gave " + rotation);
		}
	}

	@ParameterizedTest
	@ValueSource(strings = { "612", "-612", "-0.0", "0", "-1224" })
	void wholeTurnsOfTenAreExactlyPositiveZero(String count) {
		sendValue(Machine.VACUUM_GRIPPER_01, "vacuumSensRotEncoderCounter", "1");
		sendValue(Machine.VACUUM_GRIPPER_01, "vacuumSensRotEncoderCounter", count);

		// equals on Double tells -0.0 from 0.0.
		assertEquals(Double.valueOf(0.0), attribute(Machine.VACUUM_GRIPPER_01, "rotation"));
	}

	@ParameterizedTest
	@ValueSource(strings = { "1e308", "-1e308", "-1e-320", "99999999999999999999999999" })
	void extremeCountsStayFinite(String count) {
		sendValue(Machine.VACUUM_GRIPPER_01, "vacuumSensRotEncoderCounter", count);
		sendValue(Machine.VACUUM_GRIPPER_01, "vacuumSensVerticalEncoderCounter", count);
		sendValue(Machine.HIGH_BAY_01, "highbaySensVerticalEncoderCounter", count);

		double rotation = (Double) attribute(Machine.VACUUM_GRIPPER_01, "rotation");
		assertTrue(rotation >= 0 && rotation < 360, count + " gave " + rotation);
		assertTrue(Double.isFinite(((Number) attribute(Machine.HIGH_BAY_01, "height")).doubleValue()));
		assertEquals(new IngestionCounts(3, 3, 0), processor.counts());
	}

	@ParameterizedTest
	@CsvSource({ "0, 0", "807, 54", "1865, 124", "909, 61", "1770, 118", "7, 0", "8, 1", "-807, -54", "37.5, 3" })
	void heightAndForwardAreRoundedMillimetres(String count, long millimetres) {
		sendValue(Machine.VACUUM_GRIPPER_02, "vacuumSensVerticalEncoderCounter", count);
		sendValue(Machine.VACUUM_GRIPPER_02, "vacuumSensArmEncoderCounter", count);

		assertEquals(millimetres, attribute(Machine.VACUUM_GRIPPER_02, "height"));
		assertEquals(millimetres, attribute(Machine.VACUUM_GRIPPER_02, "forward"));
		assertEquals(Machine.VACUUM_GRIPPER_01.type().initialAttributes(),
				twins.get(Machine.VACUUM_GRIPPER_01).attributes());
	}

	@Test
	void theMultiProcessingGripperPositionChangesOnlyOnTrue() {
		Object[][] steps = {
				{ "multiProcessingActGripperToOven", true, GripperPosition.MOVING },
				{ "multiProcessingActGripperToOven", false, GripperPosition.MOVING },
				{ "multiProcessingSensVacuumGripperAtOven", true, GripperPosition.OVEN },
				{ "multiProcessingSensVacuumGripperAtOven", false, GripperPosition.OVEN },
				{ "multiProcessingActGripperToTurntable", false, GripperPosition.OVEN },
				{ "multiProcessingActGripperToTurntable", true, GripperPosition.MOVING },
				{ "multiProcessingSensVacuumGripperAtTurntable", true, GripperPosition.TURNTABLE },
				{ "multiProcessingSensVacuumGripperAtTurntable", false, GripperPosition.TURNTABLE }
		};

		sendValue(Machine.MULTI_PROCESSING_01, "multiProcessingSensVacuumGripperAtOven", "false");
		assertNull(attribute(Machine.MULTI_PROCESSING_01, "gripperPosition"));

		for (Object[] step : steps) {
			sendValue(Machine.MULTI_PROCESSING_01, (String) step[0], String.valueOf(step[1]));

			assertEquals(step[2], attribute(Machine.MULTI_PROCESSING_01, "gripperPosition"),
					step[0] + " " + step[1]);
		}
	}

	@Test
	void theHighBayKeepsRawEncoderCounts() {
		sendValue(Machine.HIGH_BAY_01, "highbaySensHorizontalEncoderCounter", "1234");
		sendValue(Machine.HIGH_BAY_01, "highbaySensVerticalEncoderCounter", "-56");

		assertEquals(1234L, attribute(Machine.HIGH_BAY_01, "horizontal"));
		assertEquals(-56L, attribute(Machine.HIGH_BAY_01, "height"));

		sendValue(Machine.HIGH_BAY_01, "highbaySensVerticalEncoderCounter", "2.5");
		assertEquals(2.5, attribute(Machine.HIGH_BAY_01, "height"));
	}

	@Test
	void topicsMayHaveMoreThanSevenSegmentsAndAnyIslandName() {
		send("PLC/Another Island/x/HighBay01/y/z/isExecuting/extra", "{\"value\": true, \"timestamp\": \"t\"}");

		assertEquals(TwinState.RUNNING, twins.get(Machine.HIGH_BAY_01).state());
	}

	// ---- timestamps, notification and counting (ING-5, I-3) ------------------

	@Test
	void everyAppliedMessageSetsTheTimestampEvenWithoutAChange() {
		sendValue(Machine.SORTING_LINE_01, "sortingLineActRedEjector", "false");
		assertEquals(ARRIVAL, twins.get(Machine.SORTING_LINE_01).timestamp());

		processor.process(topic(Machine.SORTING_LINE_01, "command"), bytes("{\"value\": \"no colour\"}"),
				ARRIVAL.plusSeconds(1));
		assertEquals(ARRIVAL.plusSeconds(1), twins.get(Machine.SORTING_LINE_01).timestamp());

		processor.process(topic(Machine.MULTI_PROCESSING_01, "multiProcessingActGripperToOven"),
				bytes("{\"value\": false}"), ARRIVAL.plusSeconds(2));
		assertEquals(ARRIVAL.plusSeconds(2), twins.get(Machine.MULTI_PROCESSING_01).timestamp());
	}

	@Test
	void listenersHearOfChangesOnlyAndInArrivalOrder() {
		List<TwinSnapshot> heard = new ArrayList<>();
		twins.addListener(heard::add);

		sendValue(Machine.HIGH_BAY_01, "highbayActUp", "false"); // no change
		sendValue(Machine.HIGH_BAY_01, "isExecuting", "true");
		sendValue(Machine.HIGH_BAY_01, "isExecuting", "true"); // repeated
		sendValue(Machine.HIGH_BAY_01, "highbaySensVerticalEncoderCounter", "5");
		sendValue(Machine.HIGH_BAY_01, "highbaySensVerticalEncoderCounter", "5.0"); // same count
		sendValue(Machine.HIGH_BAY_01, "isExecuting", "\"false\""); // ignored
		sendValue(Machine.HIGH_BAY_01, "isExecuting", "false");

		assertEquals(List.of("RUNNING 0", "RUNNING 5", "IDLE 5"),
				heard.stream().map(twin -> twin.state() + " " + twin.attributes().get("height")).toList());
		assertEquals(new IngestionCounts(7, 6, 1), processor.counts());
	}

	@Test
	void aFailingListenerDoesNotAffectProcessing() {
		twins.addListener(twin -> {
			throw new IllegalStateException("listener failure");
		});

		sendValue(Machine.HIGH_BAY_01, "isExecuting", "true");
		sendValue(Machine.SORTING_LINE_01, "isExecuting", "true");

		assertEquals(TwinState.RUNNING, twins.get(Machine.SORTING_LINE_01).state());
		assertEquals(new IngestionCounts(2, 2, 0), processor.counts());
	}

	// ---- helpers -------------------------------------------------------------

	private static String topic(Machine machine, String signal) {
		return "PLC/Island 1/Station/" + machine.machineName() + "/measurements/internal/" + signal;
	}

	private static byte[] bytes(String text) {
		return text.getBytes(StandardCharsets.UTF_8);
	}

	private void send(String topic, String payload) {
		processor.process(topic, bytes(payload), ARRIVAL);
	}

	/** Sends {@code {"value": <json>}}. */
	private void sendValue(Machine machine, String signal, String json) {
		send(topic(machine, signal), "{\"value\": " + json + "}");
	}

	private Object attribute(Machine machine, String name) {
		return twins.get(machine).attributes().get(name);
	}

	private void assertAllInitial() {
		assertEquals(new LiveTwins().all(), twins.all());
	}

	private void assertNextValidMessageIsApplied() {
		IngestionCounts before = processor.counts();

		sendValue(Machine.CONVEYOR_BELT_01, "isExecuting", "true");

		assertEquals(TwinState.RUNNING, twins.get(Machine.CONVEYOR_BELT_01).state());
		assertEquals(ARRIVAL, twins.get(Machine.CONVEYOR_BELT_01).timestamp());
		assertEquals(before.applied() + 1, processor.counts().applied());
	}
}
