package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.monitoring.*;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;

class SignalRulesTest {

	private static final ObjectMapper M = new ObjectMapper();

	private static JsonNode json(String s) {
		try {
			return M.readTree(s);
		} catch (Exception e) {
			throw new RuntimeException(e);
		}
	}

	private static String feedback(String status) {
		return "\"{\\\"jsonType\\\": \\\"MACHINE_FEEDBACK\\\", \\\"status\\\": \\\"" + status + "\\\", \\\"info\\\": \\\"\\\"}\"";
	}

	// ---- state ----

	@Test
	void isExecutingSetsRunningAndStopped() {
		MonitoringHighBay m = new MonitoringHighBay();
		SignalRules.apply(m, "isExecuting", json("true"));
		assertEquals(MachineState.RUNNING, m.getState());
		SignalRules.apply(m, "isExecuting", json("false"));
		assertEquals(MachineState.STOPPED, m.getState());
	}

	@Test
	void isExecutingNeedsABoolean() {
		assertThrows(InvalidValueException.class, () -> SignalRules.apply(new MonitoringHighBay(), "isExecuting", json("1")));
		assertThrows(InvalidValueException.class, () -> SignalRules.apply(new MonitoringHighBay(), "isExecuting", json("\"true\"")));
	}

	@Test
	void invalidIsExecutingGivesErrorAndNothingElse() {
		MonitoringSortingLine s = new MonitoringSortingLine();
		s.setConveyorRunning(true);
		SignalRules.applyInvalidIsExecuting(s);
		assertEquals(MachineState.ERROR, s.getState());
		assertTrue(s.isConveyorRunning());
	}

	@Test
	void machineFeedbackSetsTheNamedState() {
		for (MachineState st : new MachineState[] { MachineState.STOPPED, MachineState.RUNNING,
				MachineState.UNINITIALIZED_IDLE, MachineState.INITIALIZED_IDLE, MachineState.ERROR }) {
			MonitoringHighBay m = new MonitoringHighBay();
			SignalRules.apply(m, "machine_feedback", json(feedback(st.name())));
			assertEquals(st, m.getState());
		}
	}

	@Test
	void activeStatesAreIgnored() {
		MonitoringHighBay m = new MonitoringHighBay();
		m.setState(MachineState.RUNNING);
		SignalRules.apply(m, "machine_feedback", json(feedback("INITIALIZED_ACTIVE")));
		SignalRules.apply(m, "machine_feedback", json(feedback("UNINITIALIZED_ACTIVE")));
		assertEquals(MachineState.RUNNING, m.getState());
	}

	@Test
	void statusMustNameAStateExactly() {
		MonitoringHighBay m = new MonitoringHighBay();
		m.setState(MachineState.RUNNING);
		SignalRules.apply(m, "machine_feedback", json(feedback("initialized_idle")));
		SignalRules.apply(m, "machine_feedback", json(feedback("FOO")));
		SignalRules.apply(m, "machine_feedback", json("\"{\\\"jsonType\\\": \\\"X\\\"}\""));
		assertEquals(MachineState.RUNNING, m.getState());
	}

	@Test
	void machineFeedbackValueMustBeAStringHoldingAnObject() {
		MonitoringHighBay m = new MonitoringHighBay();
		assertThrows(InvalidValueException.class, () -> SignalRules.apply(m, "machine_feedback", json("true")));
		assertThrows(InvalidValueException.class, () -> SignalRules.apply(m, "machine_feedback", json("\"not json\"")));
		assertThrows(InvalidValueException.class, () -> SignalRules.apply(m, "machine_feedback", json("\"[1]\"")));
	}

	// ---- sorting line, multi processing, high bay ----

	@Test
	void sortingLineSignals() {
		MonitoringSortingLine s = new MonitoringSortingLine();
		SignalRules.apply(s, "sortingLineActMotorConveyor", json("true"));
		SignalRules.apply(s, "sortingLineActCompressorOn", json("true"));
		SignalRules.apply(s, "sortingLineActRedEjector", json("true"));
		assertTrue(s.isConveyorRunning() && s.isCompressorRunning() && s.isActRedEjector());
		SignalRules.apply(s, "isExecuting", json("false"));
		assertFalse(s.isConveyorRunning());
		assertTrue(s.isCompressorRunning());
	}

	@Test
	void multiProcessingSignals() {
		MonitoringMultiProcessing m = new MonitoringMultiProcessing();
		SignalRules.apply(m, "isExecuting", json("true"));
		assertTrue(m.isConveyorRunning());
		SignalRules.apply(m, "isExecuting", json("false"));
		assertFalse(m.isConveyorRunning());
		String[] signals = { "multiProcessingActOvenInward", "multiProcessingSensOven", "multiProcessingOvenLight",
				"multiProcessingActGripperToOven", "multiProcessingSensTurntablePosVacuum",
				"multiProcessingActRotClockwise", "multiProcessingSensTurntablePosSaw", "multiProcessingActSaw",
				"multiProcessingActConveyorForward", "multiProcessingCompressor" };
		for (String sig : signals) {
			SignalRules.apply(m, sig, json("true"));
		}
		assertTrue(m.isActOvenInward() && m.isSensOven() && m.isOvenLight() && m.isActGripperToOven()
				&& m.isSensTurntablePosVacuum() && m.isActRotClockwise() && m.isSensTurntablePosSaw() && m.isActSaw()
				&& m.isConveyorForward() && m.isCompressor());
	}

	@Test
	void highBaySignals() {
		MonitoringHighBay h = new MonitoringHighBay();
		SignalRules.apply(h, "highbayActDown", json("true"));
		SignalRules.apply(h, "highbayActUp", json("true"));
		SignalRules.apply(h, "highbayActCantileverForward", json("true"));
		SignalRules.apply(h, "highbayActCantileverBackward", json("true"));
		assertTrue(h.isActDown() && h.isActUp() && h.isActCantileverForward() && h.isActCantileverBackward());
	}

	@Test
	void booleanSignalsRejectOtherTypes() {
		assertThrows(InvalidValueException.class, () -> SignalRules.apply(new MonitoringHighBay(), "highbayActDown", json("1")));
		assertThrows(InvalidValueException.class, () -> SignalRules.apply(new MonitoringHighBay(), "highbayActDown", json("\"true\"")));
	}

	// ---- conveyor belt ----

	@Test
	void conveyorRunsWhenForwardOrBackward() {
		MonitoringConveyorBelt c = new MonitoringConveyorBelt();
		SignalRules.apply(c, "conveyorActBackward", json("true"));
		assertTrue(c.isConveyorRunning());
		assertFalse(c.isForward());
		SignalRules.apply(c, "conveyorActForward", json("true"));
		assertTrue(c.isForward() && c.isConveyorRunning());
		SignalRules.apply(c, "conveyorActBackward", json("false"));
		assertTrue(c.isConveyorRunning(), "forward still true");
		SignalRules.apply(c, "conveyorActForward", json("false"));
		assertFalse(c.isConveyorRunning());
		assertFalse(c.isForward());
	}

	@Test
	void isExecutingFalseStopsTheBeltUntilTheNextDirectionSignal() {
		MonitoringConveyorBelt c = new MonitoringConveyorBelt();
		SignalRules.apply(c, "conveyorActForward", json("true"));
		SignalRules.apply(c, "isExecuting", json("false"));
		assertFalse(c.isConveyorRunning());
		SignalRules.apply(c, "conveyorActBackward", json("false"));
		assertTrue(c.isConveyorRunning(), "latest forward value is still true");
	}

	// ---- vacuum gripper ----

	@Test
	void gripperActuators() {
		MonitoringVacuumGripper g = new MonitoringVacuumGripper();
		String[] signals = { "vacuumActVerticalUp", "vacuumActVerticalDown", "vacuumActRotRight", "vacuumActRotLeft",
				"vacuumActArmOut", "vacuumActArmIn", "vacuumActCompressorOn", "vacuumActValve" };
		for (String s : signals) {
			SignalRules.apply(g, s, json("true"));
		}
		assertTrue(g.isActVerticalUp() && g.isActVerticalDown() && g.isActRotRight() && g.isActRotLeft()
				&& g.isActArmOut() && g.isActArmIn() && g.isCompressorOn() && g.isValve());
	}

	@Test
	void gripperHeightAndForwardUseTheSrsExample() {
		MonitoringVacuumGripper g = new MonitoringVacuumGripper();
		SignalRules.apply(g, "vacuumSensVerticalEncoderCounter", json("1770"));
		SignalRules.apply(g, "vacuumSensArmEncoderCounter", json("909"));
		assertEquals(118, g.getHeight());
		assertEquals(61, g.getForward());
	}

	@Test
	void rotationWrapsAndStaysInRange() {
		MonitoringVacuumGripper g = new MonitoringVacuumGripper();
		SignalRules.apply(g, "vacuumSensRotEncoderCounter", json("2690"));
		assertEquals(2690 / 61.2 * 360 % 360, g.getRotation(), 1e-9);
		SignalRules.apply(g, "vacuumSensRotEncoderCounter", json("0"));
		assertEquals(0.0, g.getRotation());
		SignalRules.apply(g, "vacuumSensRotEncoderCounter", json("-1"));
		assertTrue(g.getRotation() >= 0 && g.getRotation() < 360);
		assertEquals(360 - 360 / 61.2, g.getRotation(), 1e-9);
		for (long c = -100000; c < 100000; c += 37) {
			double r = SignalRules.rotation(c);
			assertTrue(r >= 0 && r < 360, c + " -> " + r);
		}
	}

	@Test
	void rotationExamplesFromTheSpecification() {
		// 306 counts are exactly five turns, -153 counts are minus two and a half turns
		assertEquals(0.0, SignalRules.rotation(306), 1e-6);
		assertEquals(180.0, SignalRules.rotation(-153), 1e-6);
	}

	@Test
	void countersNeedIntegers() {
		MonitoringVacuumGripper g = new MonitoringVacuumGripper();
		assertThrows(InvalidValueException.class, () -> SignalRules.apply(g, "vacuumSensRotEncoderCounter", json("\"12\"")));
		assertThrows(InvalidValueException.class, () -> SignalRules.apply(g, "vacuumSensVerticalEncoderCounter", json("1.5")));
		assertThrows(InvalidValueException.class, () -> SignalRules.apply(g, "vacuumSensArmEncoderCounter", json("true")));
	}

	// ---- unlisted signals and wrong machine type ----

	@Test
	void unlistedSignalsChangeNothing() {
		MonitoringVacuumGripper g = new MonitoringVacuumGripper();
		SignalRules.apply(g, "vacuumSensVerticalEndUp", json("true"));
		SignalRules.apply(g, "command", json("\"x\""));
		SignalRules.apply(g, "command_feedback", json("{\"a\":1}"));
		assertEquals(new MonitoringVacuumGripper().typeColumns(), g.typeColumns());
		assertEquals(MachineState.STOPPED, g.getState());
	}

	@Test
	void signalOfAnotherMachineTypeChangesNothing() {
		MonitoringHighBay h = new MonitoringHighBay();
		SignalRules.apply(h, "vacuumActValve", json("true"));
		assertEquals(new MonitoringHighBay().typeColumns(), h.typeColumns());
	}
}
