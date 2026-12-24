package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.LinkedHashMap;
import java.util.Map;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MachineType;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringConveyorBelt;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMultiProcessing;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringSortingLine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringVacuumGripper;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.BooleanNode;
import com.fasterxml.jackson.databind.node.IntNode;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;

class SignalRulesTests {

	private final ObjectMapper mapper = new ObjectMapper();

	private Map<String, Object> attributes(MonitoringMachine machine) {
		Map<String, Object> attributes = new LinkedHashMap<>();
		((JsonNode) mapper.valueToTree(machine)).fields()
				.forEachRemaining(field -> attributes.put(field.getKey(), field.getValue()));
		return attributes;
	}

	private static boolean apply(MonitoringMachine machine, String signal, JsonNode value) {
		SignalRules.Rule rule = SignalRules.find(machine, signal).orElseThrow();
		assertTrue(rule.valueType().accepts(value), signal);
		return rule.apply(machine, value);
	}

	/** Every boolean row of SRS Table 3.1 that sets exactly one attribute. */
	@ParameterizedTest
	@CsvSource({
			"SORTING_LINE, sortingLineActMotorConveyor, conveyorRunning",
			"SORTING_LINE, sortingLineActCompressorOn, compressorRunning",
			"SORTING_LINE, sortingLineActRedEjector, actRedEjector",
			"VACUUM_GRIPPER, vacuumActVerticalUp, actVerticalUp",
			"VACUUM_GRIPPER, vacuumActVerticalDown, actVerticalDown",
			"VACUUM_GRIPPER, vacuumActRotRight, actRotRight",
			"VACUUM_GRIPPER, vacuumActRotLeft, actRotLeft",
			"VACUUM_GRIPPER, vacuumActArmOut, actArmOut",
			"VACUUM_GRIPPER, vacuumActArmIn, actArmIn",
			"VACUUM_GRIPPER, vacuumActCompressorOn, compressorOn",
			"VACUUM_GRIPPER, vacuumActValve, valve",
			"MULTI_PROCESSING, multiProcessingActOvenInward, actOvenInward",
			"MULTI_PROCESSING, multiProcessingSensOven, sensOven",
			"MULTI_PROCESSING, multiProcessingOvenLight, ovenLight",
			"MULTI_PROCESSING, multiProcessingActGripperToOven, actGripperToOven",
			"MULTI_PROCESSING, multiProcessingSensTurntablePosVacuum, sensTurntablePosVacuum",
			"MULTI_PROCESSING, multiProcessingActRotClockwise, actRotClockwise",
			"MULTI_PROCESSING, multiProcessingSensTurntablePosSaw, sensTurntablePosSaw",
			"MULTI_PROCESSING, multiProcessingActSaw, actSaw",
			"MULTI_PROCESSING, multiProcessingActConveyorForward, conveyorForward",
			"MULTI_PROCESSING, multiProcessingCompressor, compressor",
			"HIGH_BAY, highbayActDown, actDown",
			"HIGH_BAY, highbayActUp, actUp",
			"HIGH_BAY, highbayActCantileverForward, actCantileverForward",
			"HIGH_BAY, highbayActCantileverBackward, actCantileverBackward"
	})
	void setsExactlyTheNamedAttribute(MachineType type, String signal, String attribute) {
		MonitoringMachine machine = type.newMachine();
		Map<String, Object> before = attributes(machine);

		assertTrue(apply(machine, signal, BooleanNode.TRUE));

		Map<String, Object> expected = new LinkedHashMap<>(before);
		expected.put(attribute, BooleanNode.TRUE);
		assertEquals(expected, attributes(machine));
		assertFalse(apply(machine, signal, BooleanNode.TRUE), "an unchanged value is no change");
		assertTrue(apply(machine, signal, BooleanNode.FALSE));
		assertEquals(before, attributes(machine));
	}

	@ParameterizedTest
	@CsvSource({ "0, 0", "2690, 343.529412", "-17, 260", "17, 100", "612, 0", "-612, 0", "-1, 354.117647" })
	void turnsRotationCountsIntoDegrees(int counts, double degrees) {
		MonitoringVacuumGripper gripper = (MonitoringVacuumGripper) MachineType.VACUUM_GRIPPER.newMachine();

		SignalRules.find(gripper, "vacuumSensRotEncoderCounter").orElseThrow().apply(gripper, IntNode.valueOf(counts));

		assertEquals(degrees, gripper.getRotation(), 1e-6);
		assertTrue(gripper.getRotation() >= 0 && gripper.getRotation() < 360);
	}

	@Test
	void neverReportsANegativeZeroRotation() {
		assertEquals("0.0", Double.toString(SignalRules.rotation(-612)));
	}

	@ParameterizedTest
	@CsvSource({ "0, 0", "1770, 118", "909, 61", "7, 0", "8, 1", "-8, -1", "-1770, -118" })
	void turnsHeightAndArmCountsIntoMillimetres(int counts, int millimetres) {
		MonitoringVacuumGripper gripper = (MonitoringVacuumGripper) MachineType.VACUUM_GRIPPER.newMachine();

		SignalRules.find(gripper, "vacuumSensVerticalEncoderCounter").orElseThrow()
				.apply(gripper, IntNode.valueOf(counts));
		SignalRules.find(gripper, "vacuumSensArmEncoderCounter").orElseThrow().apply(gripper, IntNode.valueOf(counts));

		assertEquals(millimetres, gripper.getHeight());
		assertEquals(millimetres, gripper.getForward());
	}

	@Test
	void acceptsOnlyTheNeededValueTypes() {
		JsonNodeFactory json = JsonNodeFactory.instance;

		assertTrue(SignalRules.ValueType.BOOLEAN.accepts(json.booleanNode(false)));
		assertFalse(SignalRules.ValueType.BOOLEAN.accepts(json.textNode("true")));
		assertFalse(SignalRules.ValueType.BOOLEAN.accepts(json.numberNode(1)));
		assertTrue(SignalRules.ValueType.COUNT.accepts(json.numberNode(-3)));
		assertFalse(SignalRules.ValueType.COUNT.accepts(json.numberNode(1.5)));
		assertFalse(SignalRules.ValueType.COUNT.accepts(json.numberNode(1L << 40)));
		assertFalse(SignalRules.ValueType.COUNT.accepts(json.textNode("5")));
	}

	@Test
	void runsTheBeltWhileEitherDirectionIsActive() {
		MonitoringConveyorBelt belt = (MonitoringConveyorBelt) MachineType.CONVEYOR_BELT.newMachine();

		apply(belt, "conveyorActForward", BooleanNode.FALSE);
		apply(belt, "conveyorActBackward", BooleanNode.TRUE);
		assertFalse(belt.isForward());
		assertTrue(belt.isConveyorRunning());

		apply(belt, "conveyorActForward", BooleanNode.TRUE);
		apply(belt, "conveyorActBackward", BooleanNode.FALSE);
		assertTrue(belt.isForward());
		assertTrue(belt.isConveyorRunning());

		apply(belt, "conveyorActForward", BooleanNode.FALSE);
		assertFalse(belt.isConveyorRunning());
	}

	@Test
	void stopsTheBeltOnExecutionEndOnlyUntilTheNextDirectionSignal() {
		MonitoringConveyorBelt belt = (MonitoringConveyorBelt) MachineType.CONVEYOR_BELT.newMachine();
		apply(belt, "conveyorActBackward", BooleanNode.TRUE);

		SignalRules.executing(belt, false);
		assertFalse(belt.isConveyorRunning());

		apply(belt, "conveyorActForward", BooleanNode.FALSE);
		assertTrue(belt.isConveyorRunning(), "the latest backward value is still true");
	}

	@Test
	void appliesExecutionToTheConveyorsOfTheOtherTypes() {
		MonitoringSortingLine line = (MonitoringSortingLine) MachineType.SORTING_LINE.newMachine();
		line.setConveyorRunning(true);
		SignalRules.executing(line, true);
		assertTrue(line.isConveyorRunning());
		SignalRules.executing(line, false);
		assertFalse(line.isConveyorRunning());
		assertEquals(MachineState.STOPPED, line.getState());

		MonitoringMultiProcessing station = (MonitoringMultiProcessing) MachineType.MULTI_PROCESSING.newMachine();
		SignalRules.executing(station, true);
		assertTrue(station.isConveyorRunning());
		assertEquals(MachineState.RUNNING, station.getState());
		SignalRules.executing(station, false);
		assertFalse(station.isConveyorRunning());
	}

	@Test
	void listsNoRuleForSignalsOfOtherTypes() {
		assertTrue(SignalRules.find(MachineType.HIGH_BAY.newMachine(), "vacuumActValve").isEmpty());
		assertTrue(SignalRules.find(MachineType.CONVEYOR_BELT.newMachine(), "command").isEmpty());
	}
}
