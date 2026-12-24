package com.SE.Vibe.Coding_Base.ingestion;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatCode;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.stream.Stream;

import com.SE.Vibe.Coding_Base.twin.GripperPosition;
import com.SE.Vibe.Coding_Base.twin.LiveTwin;
import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.SortingBranch;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.EnumSource;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;

class MessageProcessorTest {

	private static final Instant START = Instant.parse("2025-05-12T12:00:00Z");

	private final LiveTwinStore twins = new LiveTwinStore();
	private final RecordingLogger log = new RecordingLogger();
	private final MessageProcessor processor = new MessageProcessor(twins, log.logger);

	private Instant now = START;

	// ---- Topic (ING-2, AS-1) ----

	@Test
	void takesMachineFromSegment4AndSignalFromSegment7() {
		send("PLC/Island 1/SortingLine/SortingLine01/measurements/output/sortingLineActMotorConveyor",
				"{\"value\": true}");

		assertAttribute(Machine.SORTING_LINE_01, "conveyorRunning", true);
	}

	@Test
	void ignoresFurtherSegments() {
		send(topic("ConveyorBelt01", "conveyorActForward") + "/more", "{\"value\": true}");

		assertAttribute(Machine.CONVEYOR_BELT_01, "forward", true);
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "isExecuting", "PLC/Island 1/ConveyorBelt/ConveyorBelt01/isExecuting",
			"PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/isExecuting" })
	void ignoresAShortTopic(String topic) {
		send(topic, "{\"value\": true}");

		assertIgnoredAndStillWorking();
		assertThat(log.warnings).isEmpty();
	}

	@Test
	void countsEmptySegmentsIncludingTrailingOnes() {
		// Seven segments, the last of them empty: not short, but no such signal.
		send("PLC/Island 1/ConveyorBelt/ConveyorBelt01/a/b/", "{\"value\": true}");
		// Empty segments before the signal keep their places.
		send("///ConveyorBelt01///conveyorActForward", "{\"value\": true}");

		assertAttribute(Machine.CONVEYOR_BELT_01, "forward", true);
		assertThat(processor.counts()).isEqualTo(new MessageCounts(2, 1, 1));
	}

	@Test
	void ignoresAMachineNameWithAnIslandPrefix() {
		send(topic("Island1_ConveyorBelt01", "isExecuting"), "{\"value\": true}");

		assertIgnoredAndStillWorking();
	}

	// ---- Payload (ING-3) ----

	@ParameterizedTest
	@ValueSource(strings = { "", " ", "true", "not json", "{", "{\"value\": }", "{\"value\": true} junk",
			"{\"value\": true}{\"value\": true}", "{\"value\": true}]", "[{\"value\": true}]", "\"value\"", "5",
			"null", "{}", "{\"Value\": true}", "{\"value\": null}", "{\"value\": {\"value\": true}}",
			"{\"value\": [true]}", "{\"value\": NaN}" })
	void ignoresAnUnusablePayload(String payload) {
		send(topic("ConveyorBelt01", "isExecuting"), payload);

		assertIgnoredAndStillWorking();
		assertThat(log.warnings).isEmpty();
	}

	@Test
	void usesOnlyTheValueField() {
		send(topic("ConveyorBelt01", "conveyorActForward"),
				"{\"timestamp\": \"2025-05-12T11:59:13.99+00:00Z\", \"value\": true, \"other\": {\"value\": 1}}");

		assertAttribute(Machine.CONVEYOR_BELT_01, "forward", true);
	}

	// ---- Unknown machines, unknown signals, types (ING-4) ----

	@ParameterizedTest
	@CsvSource({ "PunchingMachine01, isExecuting", "conveyorbelt01, isExecuting", "ConveyorBelt01, conveyorSensFeed",
			"ConveyorBelt01, isexecuting", "VacuumGripper01, command", "HighBay01, sortingLineActMotorConveyor",
			"SortingLine01, vacuumSensRotEncoderCounter", "VacuumGripper01, highbaySensVerticalEncoderCounter" })
	void ignoresUnknownMachinesAndSignalsSilently(String machine, String signal) {
		send(topic(machine, signal), "{\"value\": \"<Color.RED: 1>\"}");
		send(topic(machine, signal), "{\"value\": true}");

		assertThat(log.warnings).isEmpty();
		assertThat(processor.counts()).isEqualTo(new MessageCounts(2, 0, 2));
		assertThat(twins.all()).allSatisfy(twin -> assertThat(twin.timestamp()).isNull());
		assertValidMessageIsApplied();
	}

	static Stream<Arguments> wrongTypes() {
		return Stream.of(
				Arguments.of("ConveyorBelt01", "isExecuting", "\"true\"", "boolean"),
				Arguments.of("ConveyorBelt01", "conveyorActForward", "1", "boolean"),
				Arguments.of("SortingLine01", "command", "true", "string"),
				Arguments.of("SortingLine01", "sortingLineActRedEjector", "\"true\"", "boolean"),
				Arguments.of("VacuumGripper01", "vacuumSensRotEncoderCounter", "\"12\"", "number"),
				Arguments.of("VacuumGripper02", "vacuumSensArmEncoderCounter", "false", "number"),
				Arguments.of("MultiProcessing01", "multiProcessingSensOven", "0", "boolean"),
				Arguments.of("HighBay01", "highbaySensVerticalEncoderCounter", "true", "number"));
	}

	@ParameterizedTest
	@MethodSource("wrongTypes")
	void ignoresAndLogsAWrongType(String machine, String signal, String value, String expected) {
		send(topic(machine, signal), "{\"value\": " + value + "}");

		assertThat(log.warnings).containsExactly(
				"Ignored " + signal + " for " + machine + ": its value must be a " + expected);
		assertIgnoredAndStillWorking();
	}

	@Test
	void doesNotRepeatThePayloadInTheLog() {
		send(topic("ConveyorBelt01", "isExecuting"), "{\"value\": \"secret-content\"}");

		assertThat(log.warnings).hasSize(1).noneMatch(line -> line.contains("secret-content"));
	}

	@ParameterizedTest
	@CsvSource({ "VacuumGripper01, vacuumSensRotEncoderCounter, 1e400",
			"VacuumGripper01, vacuumSensRotEncoderCounter, 1e308",
			"VacuumGripper01, vacuumSensVerticalEncoderCounter, -1e400",
			"VacuumGripper02, vacuumSensArmEncoderCounter, 1e300",
			"HighBay01, highbaySensHorizontalEncoderCounter, 1e400" })
	void ignoresAndLogsANumberOutOfRange(String machine, String signal, String value) {
		send(topic(machine, signal), "{\"value\": " + value + "}");

		assertThat(log.warnings).containsExactly(
				"Ignored " + signal + " for " + machine + ": its number is out of range");
		assertThat(twin(Machine.byName(machine).orElseThrow()).timestamp()).isNull();
		assertIgnoredAndStillWorking();
	}

	// ---- Arrival order and timestamps (ING-5, I-3) ----

	@Test
	void laterMessagesWinAndSetTheTimestampToTheirArrival() {
		send("ConveyorBelt01", "conveyorActForward", "true");
		Instant secondArrival = now;
		send("ConveyorBelt01", "conveyorActForward", "false");

		assertAttribute(Machine.CONVEYOR_BELT_01, "forward", false);
		assertThat(twin(Machine.CONVEYOR_BELT_01).timestamp()).isEqualTo(secondArrival);
	}

	@ParameterizedTest
	@CsvSource({ "SortingLine01, sortingLineActRedEjector, false",
			"SortingLine01, sortingLineActRedEjector, true",
			"SortingLine01, command, \"COMMAND SORTING 3 SETUP []\"",
			"SortingLine01, command, \"<Color.GREEN: 4>\"",
			"MultiProcessing01, multiProcessingSensVacuumGripperAtOven, false",
			"ConveyorBelt01, isExecuting, false" })
	void setsTheTimestampAlsoWhenNothingChanges(String machine, String signal, String value) {
		List<LiveTwin> changes = new ArrayList<>();
		twins.addListener(changes::add);
		Machine target = Machine.byName(machine).orElseThrow();
		LiveTwin before = twin(target);

		send(machine, signal, value);

		assertThat(twin(target).timestamp()).isEqualTo(START);
		assertThat(twin(target).attributes()).isEqualTo(before.attributes());
		assertThat(twin(target).state()).isEqualTo(before.state());
		assertThat(changes).isEmpty();
		assertThat(log.warnings).isEmpty();
		assertThat(processor.counts()).isEqualTo(new MessageCounts(1, 1, 0));
	}

	// ---- State (Table 3.1, all six) ----

	@ParameterizedTest
	@EnumSource(Machine.class)
	void isExecutingSetsRunningAndIdleOnEveryMachine(Machine machine) {
		send(machine.machineName(), "isExecuting", "true");
		assertThat(twin(machine).state()).isEqualTo(TwinState.RUNNING);

		send(machine.machineName(), "isExecuting", "false");
		assertThat(twin(machine).state()).isEqualTo(TwinState.IDLE);
	}

	@Test
	void isExecutingAlsoSetsConveyorRunningOfTheBeltOnly() {
		send("ConveyorBelt01", "isExecuting", "true");
		send("SortingLine01", "isExecuting", "true");

		assertAttribute(Machine.CONVEYOR_BELT_01, "conveyorRunning", true);
		assertAttribute(Machine.SORTING_LINE_01, "conveyorRunning", false);

		send("ConveyorBelt01", "isExecuting", "false");
		assertAttribute(Machine.CONVEYOR_BELT_01, "conveyorRunning", false);
	}

	// ---- SortingLine01 ----

	@Test
	void motorConveyorSetsConveyorRunning() {
		send("SortingLine01", "sortingLineActMotorConveyor", "true");

		assertAttribute(Machine.SORTING_LINE_01, "conveyorRunning", true);
		assertThat(twin(Machine.SORTING_LINE_01).state()).isEqualTo(TwinState.IDLE);
	}

	@ParameterizedTest
	@EnumSource(PackageColor.class)
	void commandNamingAColourSetsColorPresent(PackageColor color) {
		// As recorded in M-1: the value itself contains quote characters.
		send(topic("SortingLine01", "command"),
				"{\"value\": \"\\\"COMMAND SORTING 4 EJECT [<Color." + color + ": 1>]\\\"\"}");

		assertAttribute(Machine.SORTING_LINE_01, "colorPresent", color);
	}

	@Test
	void commandWithoutAColourKeepsTheColour() {
		send("SortingLine01", "command", "\"<Color.BLUE: 2>\"");
		send("SortingLine01", "command", "\"COMMAND SORTING 5 SETUP [] Color.RED <Color.RED>\"");

		assertAttribute(Machine.SORTING_LINE_01, "colorPresent", PackageColor.BLUE);
		assertThat(log.warnings).isEmpty();
	}

	@ParameterizedTest
	@CsvSource({ "BLUE, LEFT", "RED, MIDDLE", "WHITE, RIGHT" })
	void everyEjectorSetsTheBranchOfTheColourPresent(PackageColor color, SortingBranch branch) {
		for (String ejector : List.of("sortingLineActRedEjector", "sortingLineActBlueEjector",
				"sortingLineActWhiteEjector")) {
			LiveTwinStore store = new LiveTwinStore();
			MessageProcessor fresh = new MessageProcessor(store, log.logger);
			fresh.process(topic("SortingLine01", "command"), bytes("{\"value\": \"<Color." + color + ": 1>\"}"), now);

			fresh.process(topic("SortingLine01", ejector), bytes("{\"value\": true}"), now);

			assertThat(store.get(Machine.SORTING_LINE_01).attributes()).containsEntry("ejectedToBranch", branch);
		}
	}

	@Test
	void ejectorIsIgnoredWithoutAColourAndOnFalse() {
		send("SortingLine01", "sortingLineActBlueEjector", "true");
		assertAttribute(Machine.SORTING_LINE_01, "ejectedToBranch", null);

		send("SortingLine01", "command", "\"<Color.RED: 1>\"");
		send("SortingLine01", "sortingLineActRedEjector", "false");
		assertAttribute(Machine.SORTING_LINE_01, "ejectedToBranch", null);

		send("SortingLine01", "sortingLineActRedEjector", "true");
		send("SortingLine01", "command", "\"<Color.WHITE: 3>\"");
		send("SortingLine01", "sortingLineActWhiteEjector", "false");
		assertAttribute(Machine.SORTING_LINE_01, "ejectedToBranch", SortingBranch.MIDDLE);
	}

	// ---- ConveyorBelt01 ----

	@Test
	void conveyorActForwardSetsForward() {
		send("ConveyorBelt01", "conveyorActForward", "true");

		assertAttribute(Machine.CONVEYOR_BELT_01, "forward", true);
		assertAttribute(Machine.CONVEYOR_BELT_01, "conveyorRunning", false);
	}

	// ---- Vacuum grippers ----

	@ParameterizedTest
	@ValueSource(strings = { "VacuumGripper01", "VacuumGripper02" })
	void convertsTheEncoderCountsOfAGripper(String name) {
		Machine gripper = Machine.byName(name).orElseThrow();

		send(name, "vacuumSensRotEncoderCounter", "2690");
		send(name, "vacuumSensVerticalEncoderCounter", "1400");
		send(name, "vacuumSensArmEncoderCounter", "1865");

		// Not rounded: the stored value is the formula's result.
		assertAttribute(gripper, "rotation", (2690 / 61.2 * 360) % 360);
		assertAttribute(gripper, "height", 93L);
		assertAttribute(gripper, "forward", 124L);
	}

	@ParameterizedTest
	@ValueSource(strings = { "-1", "-61.2", "-1000", "-1e-20", "0", "-0.0", "61.2", "12.5", "1e15" })
	void keepsRotationFromZeroUpToBelow360(String count) {
		send("VacuumGripper01", "vacuumSensRotEncoderCounter", count);

		double rotation = (double) twin(Machine.VACUUM_GRIPPER_01).attributes().get("rotation");
		assertThat(rotation).isGreaterThanOrEqualTo(0.0).isLessThan(360.0);
		assertThat(Double.toString(rotation)).doesNotStartWith("-");
	}

	@Test
	void turnsANegativeRotationIntoItsPositiveEquivalent() {
		send("VacuumGripper01", "vacuumSensRotEncoderCounter", "-15.3");

		assertThat((double) twin(Machine.VACUUM_GRIPPER_01).attributes().get("rotation"))
				.isCloseTo(270.0, org.assertj.core.data.Offset.offset(1e-9));
	}

	@ParameterizedTest
	@CsvSource({ "0, 0", "7, 0", "8, 1", "15, 1", "22.5, 2", "-8, -1", "807, 54" })
	void roundsMillimetres(String count, long millimetres) {
		send("VacuumGripper02", "vacuumSensVerticalEncoderCounter", count);

		assertAttribute(Machine.VACUUM_GRIPPER_02, "height", millimetres);
	}

	// ---- MultiProcessing01 ----

	@ParameterizedTest
	@CsvSource({ "multiProcessingSensVacuumGripperAtOven, OVEN",
			"multiProcessingSensVacuumGripperAtTurntable, TURNTABLE",
			"multiProcessingActGripperToOven, MOVING", "multiProcessingActGripperToTurntable, MOVING" })
	void gripperPositionChangesOnlyOnTrue(String signal, GripperPosition position) {
		send("MultiProcessing01", signal, "true");
		send("MultiProcessing01", signal, "false");

		assertAttribute(Machine.MULTI_PROCESSING_01, "gripperPosition", position);
	}

	@ParameterizedTest
	@CsvSource({ "MultiProcessing01, multiProcessingSensTurntablePosVacuum, turntablePosVacuum",
			"MultiProcessing01, multiProcessingSensTurntablePosBelt, turntablePosBelt",
			"MultiProcessing01, multiProcessingSensTurntablePosSaw, turntablePosSaw",
			"MultiProcessing01, multiProcessingSensOven, sensOven",
			"MultiProcessing01, multiProcessingOvenLight, ovenLight",
			"MultiProcessing01, multiProcessingCompressor, compressorOn",
			"HighBay01, highbayActCantileverForward, cantileverForward",
			"HighBay01, highbayActCantileverBackward, cantileverBackward",
			"HighBay01, highbayActUp, cantileverUp",
			"HighBay01, highbayActDown, cantileverDown",
			"HighBay01, highbayActConveyorForward, conveyorForward",
			"HighBay01, highbayActConveyorBackward, conveyorBackward" })
	void booleanSignalsSetTheirOwnAttribute(String name, String signal, String attribute) {
		Machine machine = Machine.byName(name).orElseThrow();

		send(name, signal, "true");
		assertThat(twin(machine).attributes()).containsEntry(attribute, true);
		assertThat(twin(machine).attributes().values().stream().filter(Boolean.TRUE::equals)).hasSize(1);

		send(name, signal, "false");
		assertThat(twin(machine).attributes()).containsEntry(attribute, false);
	}

	// ---- HighBay01 ----

	@Test
	void highBayCountsAreStoredUnconverted() {
		send("HighBay01", "highbaySensHorizontalEncoderCounter", "1500");
		send("HighBay01", "highbaySensVerticalEncoderCounter", "-12.5");

		assertAttribute(Machine.HIGH_BAY_01, "horizontal", 1500L);
		assertAttribute(Machine.HIGH_BAY_01, "height", -12.5);
	}

	@Test
	void theSameCountWrittenDifferentlyIsNoChange() {
		send("HighBay01", "highbaySensHorizontalEncoderCounter", "5");
		List<LiveTwin> changes = new ArrayList<>();
		twins.addListener(changes::add);

		send("HighBay01", "highbaySensHorizontalEncoderCounter", "5.0");
		send("HighBay01", "highbaySensHorizontalEncoderCounter", "0.5e1");
		send("HighBay01", "highbaySensVerticalEncoderCounter", "0.0");

		assertThat(changes).isEmpty();
		assertAttribute(Machine.HIGH_BAY_01, "horizontal", 5L);
	}

	// ---- Invalid input is harmless (REL-1) ----

	@Test
	void survivesDeeplyNestedJson() {
		String nested = "[".repeat(200_000) + "]".repeat(200_000);

		assertThatCode(() -> {
			send(topic("ConveyorBelt01", "isExecuting"), "{\"value\": " + nested + "}");
			send(topic("ConveyorBelt01", "isExecuting"), "{\"a\": ".repeat(200_000));
		}).doesNotThrowAnyException();

		assertThat(processor.counts()).isEqualTo(new MessageCounts(2, 0, 2));
		assertValidMessageIsApplied();
	}

	@Test
	void survivesArbitraryBytesAndTopics() {
		Random random = new Random(1);

		assertThatCode(() -> {
			for (int i = 0; i < 5_000; i++) {
				byte[] payload = new byte[random.nextInt(64)];
				random.nextBytes(payload);
				processor.process(topic("VacuumGripper01", "vacuumSensRotEncoderCounter"), payload, now);
				processor.process(new String(payload, StandardCharsets.ISO_8859_1), payload, now);
			}
		}).doesNotThrowAnyException();

		assertThat(processor.counts()).isEqualTo(new MessageCounts(10_000, 0, 10_000));
		assertValidMessageIsApplied();
	}

	@Test
	void survivesMissingArguments() {
		assertThatCode(() -> {
			processor.process(null, bytes("{\"value\": true}"), now);
			processor.process(topic("ConveyorBelt01", "isExecuting"), null, now);
		}).doesNotThrowAnyException();

		assertThat(processor.counts()).isEqualTo(new MessageCounts(2, 0, 2));
		assertValidMessageIsApplied();
	}

	// ---- Counts ----

	@Test
	void countsEachMessageAsAppliedOrIgnored() {
		send("ConveyorBelt01", "isExecuting", "true");
		send("PunchingMachine01", "isExecuting", "true");
		send(topic("ConveyorBelt01", "isExecuting"), "not json");

		assertThat(processor.counts()).isEqualTo(new MessageCounts(3, 1, 2));
	}

	// ---- Helpers ----

	private static String topic(String machine, String signal) {
		return "PLC/Island 1/Type/" + machine + "/measurements/internal/" + signal;
	}

	private static byte[] bytes(String text) {
		return text.getBytes(StandardCharsets.UTF_8);
	}

	/** Sends {@code {"value": <json>}} for a machine's signal; each message arrives one second later. */
	private void send(String machine, String signal, String json) {
		send(topic(machine, signal), "{\"value\": " + json + "}");
	}

	private void send(String topic, String payload) {
		processor.process(topic, bytes(payload), now);
		now = now.plusSeconds(1);
	}

	private LiveTwin twin(Machine machine) {
		return twins.get(machine);
	}

	private void assertAttribute(Machine machine, String attribute, Object value) {
		assertThat(twin(machine).attributes()).containsEntry(attribute, value);
	}

	/** The one message sent so far changed nothing, and the next valid one works. */
	private void assertIgnoredAndStillWorking() {
		assertThat(processor.counts()).isEqualTo(new MessageCounts(1, 0, 1));
		assertThat(twins.all()).allSatisfy(twin -> assertThat(twin.timestamp()).isNull());
		assertValidMessageIsApplied();
	}

	private void assertValidMessageIsApplied() {
		long appliedBefore = processor.counts().applied();

		send("ConveyorBelt01", "isExecuting", "true");

		assertThat(twin(Machine.CONVEYOR_BELT_01).state()).isEqualTo(TwinState.RUNNING);
		assertThat(processor.counts().applied()).isEqualTo(appliedBefore + 1);
	}
}
