package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringConveyorBelt;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringHighBay;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMultiProcessing;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringSortingLine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringVacuumGripper;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.util.Collection;
import java.util.HashMap;
import java.util.IdentityHashMap;
import java.util.Map;
import java.util.function.BiConsumer;
import java.util.function.BiPredicate;
import java.util.function.Function;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Applies one MQTT message to the monitored machines (ING-4 to ING-6, Table 3.1). Pure: no I/O, no threads;
 * the caller serialises calls and persists changed machines.
 */
public class MessageProcessor {

	public static final int MAX_PAYLOAD_BYTES = 102_400;

	public enum Outcome {
		/** Not for a registered machine or not a machine topic (ING-4): nothing happens, not counted. */
		IGNORED,
		/** Invalid payload (I-2): logged, nothing changes, not counted. */
		INVALID,
		/** Accepted (I-2): counts for MON-5. */
		ACCEPTED
	}

	/** Result of one message; {@code changed} says whether the machine must be persisted. */
	public record ProcessResult(Outcome outcome, MonitoringMachine machine, String signal, boolean changed,
			boolean stateChanged) {
		public static ProcessResult invalid() {
			return of(Outcome.INVALID);
		}

		static ProcessResult of(Outcome outcome) {
			return new ProcessResult(outcome, null, null, false, false);
		}
	}

	private enum Kind { BOOLEAN, NUMBER }

	private record Rule(Kind kind, BiPredicate<MonitoringMachine, JsonNode> apply) {
	}

	private static final Logger log = LoggerFactory.getLogger(MessageProcessor.class);
	private static final ObjectMapper MAPPER = new ObjectMapper();

	private final Map<String, MonitoringMachine> byTopic = new HashMap<>();
	private final Map<String, Map<String, Rule>> rulesByType = new HashMap<>();
	/** Latest conveyorActForward / conveyorActBackward values per belt (I-5). */
	private final Map<MonitoringMachine, boolean[]> conveyorInputs = new IdentityHashMap<>();

	public MessageProcessor(Collection<? extends MonitoringMachine> machines) {
		for (MonitoringMachine m : machines) {
			byTopic.put(m.getMqttTopic(), m);
			if (m instanceof MonitoringConveyorBelt) {
				conveyorInputs.put(m, new boolean[2]);
			}
		}
		rulesByType.put("SortingLine", sortingLineRules());
		rulesByType.put("VacuumGripper", gripperRules());
		rulesByType.put("ConveyorBelt", conveyorRules());
		rulesByType.put("MultiProcessingwithOven", multiProcessingRules());
		rulesByType.put("HighBay", highBayRules());
	}

	public ProcessResult process(String topic, byte[] payload) {
		String[] seg = topic.split("/");
		if (seg.length < 5 || seg[2].equals("events") || !(seg[4].equals("events") || seg[4].equals("measurements"))) {
			log.debug("Ignored topic {}", topic);
			return ProcessResult.of(Outcome.IGNORED);
		}
		MonitoringMachine machine = byTopic.get(seg[0] + "/" + seg[1] + "/" + seg[2] + "/" + seg[3]);
		if (machine == null) {
			log.debug("Ignored message for unregistered machine: {}", topic);
			return ProcessResult.of(Outcome.IGNORED);
		}
		String signal = seg[seg.length - 1];
		if (payload.length > MAX_PAYLOAD_BYTES) {
			log.warn("Dropped payload of {} bytes on {} (limit {})", payload.length, topic, MAX_PAYLOAD_BYTES);
			return ProcessResult.of(Outcome.INVALID);
		}
		JsonNode value = readValue(payload);
		MachineState before = machine.getState();
		boolean changed;
		if (signal.equals("isExecuting")) {
			changed = applyExecuting(machine, value, topic);
		} else if (signal.equals("machine_feedback")) {
			Boolean feedback = applyFeedback(machine, value);
			if (feedback == null) {
				log.warn("Invalid machine_feedback on {}", topic);
				return ProcessResult.of(Outcome.INVALID);
			}
			changed = feedback;
		} else {
			Rule rule = rulesByType.get(machine.getName()).get(signal);
			if (value == null || value.isNull()) {
				log.warn("Message on {} has no usable value", topic);
				return ProcessResult.of(Outcome.INVALID);
			}
			if (rule == null) {
				changed = false; // signal not listed for this type: counts, changes nothing
			} else if (rule.kind() == Kind.BOOLEAN ? !value.isBoolean() : !value.isNumber()) {
				log.warn("Value of {} on {} has the wrong type: {}", signal, topic, value);
				return ProcessResult.of(Outcome.INVALID);
			} else {
				changed = rule.apply().test(machine, value);
			}
		}
		return new ProcessResult(Outcome.ACCEPTED, machine, signal, changed, machine.getState() != before);
	}

	/** The field {@code value} of a JSON object payload, or null if the payload is not such an object. */
	private static JsonNode readValue(byte[] payload) {
		try {
			JsonNode root = MAPPER.readTree(payload);
			if (root != null && root.isObject()) {
				return root.get("value");
			}
		} catch (IOException e) {
			// unreadable payload: treated like a missing value
		}
		return null;
	}

	// ---- state rules ----

	private boolean applyExecuting(MonitoringMachine m, JsonNode value, String topic) {
		if (value == null || !value.isBoolean()) {
			log.warn("Unreadable isExecuting payload on {}: machine {} set to ERROR", topic, m.getDisplayName());
			return setState(m, MachineState.ERROR);
		}
		boolean running = value.asBoolean();
		boolean changed = setState(m, running ? MachineState.RUNNING : MachineState.STOPPED);
		if (m instanceof MonitoringMultiProcessing p) {
			changed |= set(p.isConveyorRunning(), running, p::setConveyorRunning);
		} else if (m instanceof MonitoringSortingLine s && !running) {
			changed |= set(s.isConveyorRunning(), false, s::setConveyorRunning);
		} else if (m instanceof MonitoringConveyorBelt b && !running) {
			changed |= set(b.isConveyorRunning(), false, b::setConveyorRunning);
		}
		return changed;
	}

	/** Returns whether something changed, or null if the value is not a string holding a JSON object (I-4). */
	private static Boolean applyFeedback(MonitoringMachine m, JsonNode value) {
		if (value == null || !value.isTextual()) {
			return null;
		}
		JsonNode feedback;
		try {
			feedback = MAPPER.readTree(value.asText());
		} catch (IOException e) {
			return null;
		}
		if (feedback == null || !feedback.isObject()) {
			return null;
		}
		JsonNode status = feedback.get("status");
		if (status == null || !status.isTextual()) {
			return false;
		}
		for (MachineState s : MachineState.values()) {
			if (s.name().equals(status.asText())) {
				if (s == MachineState.UNINITIALIZED_ACTIVE || s == MachineState.INITIALIZED_ACTIVE) {
					return false;
				}
				return setState(m, s);
			}
		}
		return false;
	}

	private static boolean setState(MonitoringMachine m, MachineState state) {
		if (m.getState() == state) {
			return false;
		}
		m.setState(state);
		return true;
	}

	// ---- attribute rules per machine type (Table 3.1) ----

	private static boolean set(boolean current, boolean next, java.util.function.Consumer<Boolean> setter) {
		setter.accept(next);
		return current != next;
	}

	private static <M extends MonitoringMachine> Rule flag(Class<M> type, Function<M, Boolean> getter,
			BiConsumer<M, Boolean> setter) {
		return new Rule(Kind.BOOLEAN, (m, v) -> {
			M x = type.cast(m);
			boolean next = v.asBoolean();
			boolean changed = getter.apply(x) != next;
			setter.accept(x, next);
			return changed;
		});
	}

	private static Map<String, Rule> sortingLineRules() {
		Map<String, Rule> r = new HashMap<>();
		Class<MonitoringSortingLine> c = MonitoringSortingLine.class;
		r.put("sortingLineActMotorConveyor", flag(c, MonitoringSortingLine::isConveyorRunning, MonitoringSortingLine::setConveyorRunning));
		r.put("sortingLineActCompressorOn", flag(c, MonitoringSortingLine::isCompressorRunning, MonitoringSortingLine::setCompressorRunning));
		r.put("sortingLineActRedEjector", flag(c, MonitoringSortingLine::isActRedEjector, MonitoringSortingLine::setActRedEjector));
		return r;
	}

	private static Map<String, Rule> gripperRules() {
		Map<String, Rule> r = new HashMap<>();
		Class<MonitoringVacuumGripper> c = MonitoringVacuumGripper.class;
		r.put("vacuumActVerticalUp", flag(c, MonitoringVacuumGripper::isActVerticalUp, MonitoringVacuumGripper::setActVerticalUp));
		r.put("vacuumActVerticalDown", flag(c, MonitoringVacuumGripper::isActVerticalDown, MonitoringVacuumGripper::setActVerticalDown));
		r.put("vacuumActRotRight", flag(c, MonitoringVacuumGripper::isActRotRight, MonitoringVacuumGripper::setActRotRight));
		r.put("vacuumActRotLeft", flag(c, MonitoringVacuumGripper::isActRotLeft, MonitoringVacuumGripper::setActRotLeft));
		r.put("vacuumActArmOut", flag(c, MonitoringVacuumGripper::isActArmOut, MonitoringVacuumGripper::setActArmOut));
		r.put("vacuumActArmIn", flag(c, MonitoringVacuumGripper::isActArmIn, MonitoringVacuumGripper::setActArmIn));
		r.put("vacuumActCompressorOn", flag(c, MonitoringVacuumGripper::isCompressorOn, MonitoringVacuumGripper::setCompressorOn));
		r.put("vacuumActValve", flag(c, MonitoringVacuumGripper::isValve, MonitoringVacuumGripper::setValve));
		r.put("vacuumSensRotEncoderCounter", new Rule(Kind.NUMBER, (m, v) -> {
			MonitoringVacuumGripper g = (MonitoringVacuumGripper) m;
			double next = rotationDegrees(v.asDouble());
			boolean changed = Double.compare(g.getRotation(), next) != 0;
			g.setRotation(next);
			return changed;
		}));
		r.put("vacuumSensVerticalEncoderCounter", new Rule(Kind.NUMBER, (m, v) -> {
			MonitoringVacuumGripper g = (MonitoringVacuumGripper) m;
			int next = millimetres(v.asDouble());
			boolean changed = g.getHeight() != next;
			g.setHeight(next);
			return changed;
		}));
		r.put("vacuumSensArmEncoderCounter", new Rule(Kind.NUMBER, (m, v) -> {
			MonitoringVacuumGripper g = (MonitoringVacuumGripper) m;
			int next = millimetres(v.asDouble());
			boolean changed = g.getForward() != next;
			g.setForward(next);
			return changed;
		}));
		return r;
	}

	/** (c / 61.2 * 360) mod 360, kept in [0, 360) also for negative counts. */
	static double rotationDegrees(double count) {
		double degrees = (count / 61.2 * 360) % 360;
		if (degrees < 0) {
			degrees += 360;
		}
		return degrees >= 360 || degrees == 0 ? 0.0 : degrees; // also turns -0.0 into 0.0
	}

	/** round(c * 5 / 75) millimetres. */
	static int millimetres(double count) {
		return (int) Math.round(count * 5 / 75.0);
	}

	private Map<String, Rule> conveyorRules() {
		Map<String, Rule> r = new HashMap<>();
		r.put("conveyorActForward", new Rule(Kind.BOOLEAN, (m, v) -> {
			MonitoringConveyorBelt b = (MonitoringConveyorBelt) m;
			boolean[] in = conveyorInputs.get(m);
			in[0] = v.asBoolean();
			boolean changed = set(b.isForward(), in[0], b::setForward);
			return updateRunning(b, in) | changed;
		}));
		r.put("conveyorActBackward", new Rule(Kind.BOOLEAN, (m, v) -> {
			MonitoringConveyorBelt b = (MonitoringConveyorBelt) m;
			boolean[] in = conveyorInputs.get(m);
			in[1] = v.asBoolean();
			return updateRunning(b, in);
		}));
		return r;
	}

	private static boolean updateRunning(MonitoringConveyorBelt b, boolean[] in) {
		return set(b.isConveyorRunning(), in[0] || in[1], b::setConveyorRunning);
	}

	private static Map<String, Rule> multiProcessingRules() {
		Map<String, Rule> r = new HashMap<>();
		Class<MonitoringMultiProcessing> c = MonitoringMultiProcessing.class;
		r.put("multiProcessingActOvenInward", flag(c, MonitoringMultiProcessing::isActOvenInward, MonitoringMultiProcessing::setActOvenInward));
		r.put("multiProcessingSensOven", flag(c, MonitoringMultiProcessing::isSensOven, MonitoringMultiProcessing::setSensOven));
		r.put("multiProcessingOvenLight", flag(c, MonitoringMultiProcessing::isOvenLight, MonitoringMultiProcessing::setOvenLight));
		r.put("multiProcessingActGripperToOven", flag(c, MonitoringMultiProcessing::isActGripperToOven, MonitoringMultiProcessing::setActGripperToOven));
		r.put("multiProcessingSensTurntablePosVacuum", flag(c, MonitoringMultiProcessing::isSensTurntablePosVacuum, MonitoringMultiProcessing::setSensTurntablePosVacuum));
		r.put("multiProcessingActRotClockwise", flag(c, MonitoringMultiProcessing::isActRotClockwise, MonitoringMultiProcessing::setActRotClockwise));
		r.put("multiProcessingSensTurntablePosSaw", flag(c, MonitoringMultiProcessing::isSensTurntablePosSaw, MonitoringMultiProcessing::setSensTurntablePosSaw));
		r.put("multiProcessingActSaw", flag(c, MonitoringMultiProcessing::isActSaw, MonitoringMultiProcessing::setActSaw));
		r.put("multiProcessingActConveyorForward", flag(c, MonitoringMultiProcessing::isConveyorForward, MonitoringMultiProcessing::setConveyorForward));
		r.put("multiProcessingCompressor", flag(c, MonitoringMultiProcessing::isCompressor, MonitoringMultiProcessing::setCompressor));
		return r;
	}

	private static Map<String, Rule> highBayRules() {
		Map<String, Rule> r = new HashMap<>();
		Class<MonitoringHighBay> c = MonitoringHighBay.class;
		r.put("highbayActDown", flag(c, MonitoringHighBay::isActDown, MonitoringHighBay::setActDown));
		r.put("highbayActUp", flag(c, MonitoringHighBay::isActUp, MonitoringHighBay::setActUp));
		r.put("highbayActCantileverForward", flag(c, MonitoringHighBay::isActCantileverForward, MonitoringHighBay::setActCantileverForward));
		r.put("highbayActCantileverBackward", flag(c, MonitoringHighBay::isActCantileverBackward, MonitoringHighBay::setActCantileverBackward));
		return r;
	}
}
