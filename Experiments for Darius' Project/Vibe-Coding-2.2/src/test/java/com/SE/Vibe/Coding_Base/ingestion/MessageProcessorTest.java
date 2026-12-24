package com.SE.Vibe.Coding_Base.ingestion;

import static com.SE.Vibe.Coding_Base.ingestion.TestMachines.event;
import static com.SE.Vibe.Coding_Base.ingestion.TestMachines.feedback;
import static com.SE.Vibe.Coding_Base.ingestion.TestMachines.json;
import static com.SE.Vibe.Coding_Base.ingestion.TestMachines.measurement;
import static com.SE.Vibe.Coding_Base.ingestion.TestMachines.text;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor.Outcome;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor.ProcessResult;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import java.util.List;
import java.util.function.Predicate;
import org.junit.jupiter.api.Test;

class MessageProcessorTest {

	final TestMachines t = new TestMachines();
	final MessageProcessor p = t.processor();

	private ProcessResult send(MonitoringMachine m, String signal, Object value) {
		return p.process(measurement(m, signal), json(value));
	}

	// ---- ING-4: topics ----

	@Test
	void islandLevelEventsAreIgnored() {
		assertEquals(Outcome.IGNORED, p.process("PLC/Island 1/events/received/message", json("x")).outcome());
	}

	@Test
	void shortTopicsAndWrongSegmentFiveAreIgnored() {
		assertEquals(Outcome.IGNORED, p.process("PLC/Island 1/HighBay/HighBay01", json(true)).outcome());
		assertEquals(Outcome.IGNORED, p.process("PLC/Island 1/HighBay/HighBay01/status/highbayActUp", json(true)).outcome());
		assertFalse(t.highBay.isActUp());
	}

	@Test
	void unregisteredMachinesAreIgnored() {
		ProcessResult r = p.process("PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/internal/isExecuting",
				json(true));
		assertEquals(Outcome.IGNORED, r.outcome());
		t.inLineOrder().forEach(m -> assertEquals(MachineState.STOPPED, m.getState()));
	}

	@Test
	void machineIsIdentifiedByTheFirstFourSegmentsAndSignalIsTheLast() {
		ProcessResult r = p.process("PLC/Island 1/HighBay/HighBay01/measurements/deep/er/highbayActUp", json(true));
		assertEquals(Outcome.ACCEPTED, r.outcome());
		assertEquals("highbayActUp", r.signal());
		assertTrue(t.highBay.isActUp());
	}

	// ---- ING-5: payloads ----

	@Test
	void payloadWithoutTimestampIsValid() {
		assertEquals(Outcome.ACCEPTED, p.process(measurement(t.highBay, "highbayActUp"), text("{\"value\": true}")).outcome());
	}

	@Test
	void payloadOverLimitIsDropped() {
		byte[] big = new byte[MessageProcessor.MAX_PAYLOAD_BYTES + 1];
		ProcessResult r = p.process(measurement(t.highBay, "isExecuting"), big);
		assertEquals(Outcome.INVALID, r.outcome());
		assertEquals(MachineState.STOPPED, t.highBay.getState()); // not even ERROR: dropped first
	}

	@Test
	void payloadAtTheLimitIsRead() {
		String head = "{\"value\": true, \"pad\": \"";
		String tail = "\"}";
		int pad = MessageProcessor.MAX_PAYLOAD_BYTES - head.length() - tail.length();
		byte[] payload = text(head + "x".repeat(pad) + tail);
		assertEquals(MessageProcessor.MAX_PAYLOAD_BYTES, payload.length);
		assertEquals(Outcome.ACCEPTED, p.process(measurement(t.highBay, "highbayActUp"), payload).outcome());
	}

	@Test
	void nonObjectOrValuelessPayloadsAreInvalidForOrdinarySignals() {
		for (String bad : List.of("not json", "[1,2]", "true", "{}", "{\"value\": null}", "")) {
			ProcessResult r = p.process(measurement(t.highBay, "highbayActUp"), text(bad));
			assertEquals(Outcome.INVALID, r.outcome(), bad);
		}
		assertFalse(t.highBay.isActUp());
	}

	@Test
	void wrongValueTypeIsInvalidAndChangesNothing() {
		assertEquals(Outcome.INVALID, send(t.highBay, "highbayActUp", "yes").outcome());
		assertEquals(Outcome.INVALID, send(t.gripper1, "vacuumSensRotEncoderCounter", true).outcome());
		assertFalse(t.highBay.isActUp());
		assertEquals(0.0, t.gripper1.getRotation());
	}

	@Test
	void unlistedSignalsCountButChangeNothing() {
		for (String signal : List.of("command", "command_feedback", "somethingNew")) {
			ProcessResult r = send(t.highBay, signal, "any");
			assertEquals(Outcome.ACCEPTED, r.outcome(), signal);
			assertFalse(r.changed());
		}
		// a signal of another type is unlisted for this machine
		ProcessResult other = send(t.highBay, "vacuumActValve", true);
		assertEquals(Outcome.ACCEPTED, other.outcome());
		assertFalse(other.changed());
		assertEquals(Outcome.INVALID, p.process(measurement(t.highBay, "command"), text("{}")).outcome());
	}

	// ---- state rules ----

	@Test
	void isExecutingSetsRunningAndStopped() {
		for (MonitoringMachine m : t.inLineOrder()) {
			ProcessResult up = send(m, "isExecuting", true);
			assertEquals(MachineState.RUNNING, m.getState());
			assertTrue(up.stateChanged() && up.changed());
			assertEquals(Outcome.ACCEPTED, up.outcome());
			ProcessResult down = send(m, "isExecuting", false);
			assertEquals(MachineState.STOPPED, m.getState());
			assertTrue(down.stateChanged());
		}
	}

	@Test
	void repeatedValueIsNotAStateChange() {
		send(t.highBay, "isExecuting", true);
		ProcessResult again = send(t.highBay, "isExecuting", true);
		assertEquals(Outcome.ACCEPTED, again.outcome());
		assertFalse(again.stateChanged());
		assertFalse(again.changed());
	}

	@Test
	void unreadableIsExecutingSetsErrorButStillCountsAndChangesNothingElse() {
		send(t.multi, "multiProcessingActSaw", true);
		for (byte[] bad : List.of(text("not json"), text(""), text("[true]"), text("{}"), json("true"), json(1))) {
			t.multi.setState(MachineState.RUNNING);
			ProcessResult r = p.process(measurement(t.multi, "isExecuting"), bad);
			assertEquals(Outcome.ACCEPTED, r.outcome());
			assertEquals(MachineState.ERROR, t.multi.getState());
			assertTrue(t.multi.isActSaw());
			assertFalse(t.multi.isConveyorRunning());
		}
	}

	@Test
	void machineFeedbackSetsNamedStates() {
		for (MachineState s : List.of(MachineState.UNINITIALIZED_IDLE, MachineState.INITIALIZED_IDLE,
				MachineState.RUNNING, MachineState.STOPPED, MachineState.ERROR)) {
			ProcessResult r = p.process(event(t.gripper1), feedback(s.name()));
			assertEquals(Outcome.ACCEPTED, r.outcome());
			assertEquals(s, t.gripper1.getState());
		}
	}

	@Test
	void machineFeedbackIgnoresActiveStatesAndUnknownNamesButCounts() {
		p.process(event(t.gripper1), feedback("INITIALIZED_IDLE"));
		for (String status : List.of("INITIALIZED_ACTIVE", "UNINITIALIZED_ACTIVE", "initialized_idle", "BUSY", "")) {
			ProcessResult r = p.process(event(t.gripper1), feedback(status));
			assertEquals(Outcome.ACCEPTED, r.outcome(), status);
			assertFalse(r.stateChanged(), status);
			assertEquals(MachineState.INITIALIZED_IDLE, t.gripper1.getState());
		}
	}

	@Test
	void machineFeedbackValueMustBeAStringHoldingAnObject() {
		assertEquals(Outcome.INVALID, p.process(event(t.gripper1), json(true)).outcome());
		assertEquals(Outcome.INVALID, p.process(event(t.gripper1), json("not json")).outcome());
		assertEquals(Outcome.INVALID, p.process(event(t.gripper1), json("[1]")).outcome());
		assertEquals(Outcome.INVALID, p.process(event(t.gripper1), text("{}")).outcome());
		assertEquals(MachineState.STOPPED, t.gripper1.getState());
		// an object without a status names no state, but is valid and counts
		assertEquals(Outcome.ACCEPTED, p.process(event(t.gripper1), json("{\"jsonType\": \"X\"}")).outcome());
	}

	// ---- boolean attribute rules (Table 3.1), each on its own ----

	record Flag(MonitoringMachine machine, String signal, Predicate<MonitoringMachine> value) {
	}

	@Test
	void everyBooleanSignalSetsItsAttributeAndNothingElse() {
		List<Flag> flags = List.of(
				new Flag(t.sortingLine, "sortingLineActMotorConveyor", m -> t.sortingLine.isConveyorRunning()),
				new Flag(t.sortingLine, "sortingLineActCompressorOn", m -> t.sortingLine.isCompressorRunning()),
				new Flag(t.sortingLine, "sortingLineActRedEjector", m -> t.sortingLine.isActRedEjector()),
				new Flag(t.gripper1, "vacuumActVerticalUp", m -> t.gripper1.isActVerticalUp()),
				new Flag(t.gripper1, "vacuumActVerticalDown", m -> t.gripper1.isActVerticalDown()),
				new Flag(t.gripper1, "vacuumActRotRight", m -> t.gripper1.isActRotRight()),
				new Flag(t.gripper1, "vacuumActRotLeft", m -> t.gripper1.isActRotLeft()),
				new Flag(t.gripper1, "vacuumActArmOut", m -> t.gripper1.isActArmOut()),
				new Flag(t.gripper1, "vacuumActArmIn", m -> t.gripper1.isActArmIn()),
				new Flag(t.gripper1, "vacuumActCompressorOn", m -> t.gripper1.isCompressorOn()),
				new Flag(t.gripper1, "vacuumActValve", m -> t.gripper1.isValve()),
				new Flag(t.multi, "multiProcessingActOvenInward", m -> t.multi.isActOvenInward()),
				new Flag(t.multi, "multiProcessingSensOven", m -> t.multi.isSensOven()),
				new Flag(t.multi, "multiProcessingOvenLight", m -> t.multi.isOvenLight()),
				new Flag(t.multi, "multiProcessingActGripperToOven", m -> t.multi.isActGripperToOven()),
				new Flag(t.multi, "multiProcessingSensTurntablePosVacuum", m -> t.multi.isSensTurntablePosVacuum()),
				new Flag(t.multi, "multiProcessingActRotClockwise", m -> t.multi.isActRotClockwise()),
				new Flag(t.multi, "multiProcessingSensTurntablePosSaw", m -> t.multi.isSensTurntablePosSaw()),
				new Flag(t.multi, "multiProcessingActSaw", m -> t.multi.isActSaw()),
				new Flag(t.multi, "multiProcessingActConveyorForward", m -> t.multi.isConveyorForward()),
				new Flag(t.multi, "multiProcessingCompressor", m -> t.multi.isCompressor()),
				new Flag(t.highBay, "highbayActDown", m -> t.highBay.isActDown()),
				new Flag(t.highBay, "highbayActUp", m -> t.highBay.isActUp()),
				new Flag(t.highBay, "highbayActCantileverForward", m -> t.highBay.isActCantileverForward()),
				new Flag(t.highBay, "highbayActCantileverBackward", m -> t.highBay.isActCantileverBackward()));
		for (Flag f : flags) {
			ProcessResult on = send(f.machine(), f.signal(), true);
			assertEquals(Outcome.ACCEPTED, on.outcome(), f.signal());
			assertTrue(on.changed() && !on.stateChanged(), f.signal());
			assertTrue(f.value().test(f.machine()), f.signal());
			// every other flag of the same machine is untouched
			for (Flag other : flags) {
				if (other != f && other.machine() == f.machine() && !other.signal().equals(f.signal())) {
					assertFalse(other.value().test(other.machine()), f.signal() + " changed " + other.signal());
				}
			}
			send(f.machine(), f.signal(), false);
			assertFalse(f.value().test(f.machine()), f.signal());
		}
	}

	// ---- gripper encoders ----

	@Test
	void rotationIsCountTimes360Over61Point2ModuloAndNeverNegative() {
		send(t.gripper2, "vacuumSensRotEncoderCounter", 2690);
		assertEquals(2690 / 61.2 * 360 % 360, t.gripper2.getRotation(), 1e-9);
		send(t.gripper2, "vacuumSensRotEncoderCounter", -61.2);
		assertEquals(0.0, t.gripper2.getRotation());
		send(t.gripper2, "vacuumSensRotEncoderCounter", -30.6);
		assertEquals(180.0, t.gripper2.getRotation(), 1e-9);
		send(t.gripper2, "vacuumSensRotEncoderCounter", -1);
		assertTrue(t.gripper2.getRotation() >= 0 && t.gripper2.getRotation() < 360);
		assertEquals(360 - 1 / 61.2 * 360, t.gripper2.getRotation(), 1e-9);
		send(t.gripper2, "vacuumSensRotEncoderCounter", 61.2 * 3);
		assertEquals(0.0, t.gripper2.getRotation(), 1e-9);
	}

	@Test
	void heightAndForwardAreRoundedMillimetres() {
		send(t.gripper2, "vacuumSensVerticalEncoderCounter", 75);
		assertEquals(5, t.gripper2.getHeight());
		send(t.gripper2, "vacuumSensVerticalEncoderCounter", 810);
		assertEquals(54, t.gripper2.getHeight());
		send(t.gripper2, "vacuumSensArmEncoderCounter", 1860);
		assertEquals(124, t.gripper2.getForward());
		send(t.gripper2, "vacuumSensArmEncoderCounter", 14);
		assertEquals(1, t.gripper2.getForward()); // 0.93 rounds to 1
		send(t.gripper2, "vacuumSensArmEncoderCounter", 0);
		assertEquals(0, t.gripper2.getForward());
		assertEquals(0, t.gripper1.getForward()); // another gripper is untouched
	}

	// ---- conveyor belt ----

	@Test
	void conveyorForwardIsTheReceivedValue() {
		send(t.conveyor, "conveyorActForward", true);
		assertTrue(t.conveyor.isForward());
		send(t.conveyor, "conveyorActForward", false);
		assertFalse(t.conveyor.isForward());
	}

	@Test
	void conveyorRunningIsForwardOrBackwardRecomputedOnEachOfThem() {
		assertFalse(t.conveyor.isConveyorRunning());
		send(t.conveyor, "conveyorActForward", true);
		assertTrue(t.conveyor.isConveyorRunning());
		send(t.conveyor, "conveyorActBackward", false);
		assertTrue(t.conveyor.isConveyorRunning());
		send(t.conveyor, "conveyorActForward", false);
		assertFalse(t.conveyor.isConveyorRunning());
		send(t.conveyor, "conveyorActBackward", true);
		assertTrue(t.conveyor.isConveyorRunning());
		assertFalse(t.conveyor.isForward());
	}

	@Test
	void isExecutingFalseClearsConveyorRunningUntilTheNextDirectionSignal() {
		send(t.conveyor, "conveyorActBackward", true);
		assertTrue(t.conveyor.isConveyorRunning());
		send(t.conveyor, "isExecuting", false);
		assertFalse(t.conveyor.isConveyorRunning());
		send(t.conveyor, "isExecuting", true);
		assertFalse(t.conveyor.isConveyorRunning()); // true does not set it
		send(t.conveyor, "conveyorActForward", false); // latest backward is still true
		assertTrue(t.conveyor.isConveyorRunning());
	}

	// ---- conveyorRunning of the other machines ----

	@Test
	void multiProcessingConveyorRunningFollowsIsExecuting() {
		send(t.multi, "isExecuting", true);
		assertTrue(t.multi.isConveyorRunning());
		send(t.multi, "isExecuting", false);
		assertFalse(t.multi.isConveyorRunning());
	}

	@Test
	void sortingLineConveyorRunningAlsoBecomesFalseOnIsExecutingFalse() {
		send(t.sortingLine, "sortingLineActMotorConveyor", true);
		send(t.sortingLine, "isExecuting", true);
		assertTrue(t.sortingLine.isConveyorRunning());
		send(t.sortingLine, "isExecuting", false);
		assertFalse(t.sortingLine.isConveyorRunning());
	}
}
