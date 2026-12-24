package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.monitoring.MonitoringConveyorBelt;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringHighBay;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMultiProcessing;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringSortingLine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringVacuumGripper;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;

/** Fresh machines of the delivered configuration, in line order, without Spring or a database. */
final class TestMachines {

	static final String BASE = "PLC/Island 1/";

	final MonitoringSortingLine sortingLine = make(new MonitoringSortingLine(), "SortingLine", "SortingLine01", 0);
	final MonitoringVacuumGripper gripper1 = make(new MonitoringVacuumGripper(), "VacuumGripper", "VacuumGripper01", 1);
	final MonitoringConveyorBelt conveyor = make(new MonitoringConveyorBelt(), "ConveyorBelt", "ConveyorBelt01", 2);
	final MonitoringVacuumGripper gripper2 = make(new MonitoringVacuumGripper(), "VacuumGripper", "VacuumGripper02", 3);
	final MonitoringMultiProcessing multi = make(new MonitoringMultiProcessing(), "MultiProcessingwithOven", "MultiProcessing01", 4);
	final MonitoringHighBay highBay = make(new MonitoringHighBay(), "HighBay", "HighBay01", 5);

	List<MonitoringMachine> inLineOrder() {
		return List.of(sortingLine, gripper1, conveyor, gripper2, multi, highBay);
	}

	MessageProcessor processor() {
		return new MessageProcessor(inLineOrder());
	}

	static <M extends MonitoringMachine> M make(M m, String type, String id, int line) {
		String folder = type.equals("MultiProcessingwithOven") ? "MultiProcessing" : type;
		m.setName(type);
		m.setMachineId(id);
		m.setLineIndex(line);
		m.setRegistrationIndex(line);
		m.setDisplayName(type + " #" + Integer.parseInt(id.substring(id.length() - 2)));
		m.setMqttTopic(BASE + folder + "/" + id);
		return m;
	}

	/** Topic of a measurement signal, shaped like the topics of M-1. */
	static String measurement(MonitoringMachine m, String signal) {
		return m.getMqttTopic() + "/measurements/internal/" + signal;
	}

	static String event(MonitoringMachine m) {
		return m.getMqttTopic() + "/events/emitted/machine_feedback";
	}

	static byte[] json(Object value) {
		try {
			return new ObjectMapper().writeValueAsString(Map.of("value", value)).getBytes(StandardCharsets.UTF_8);
		} catch (Exception e) {
			throw new IllegalStateException(e);
		}
	}

	/** machine_feedback payload: the value is a JSON string with jsonType, status and info. */
	static byte[] feedback(String status) {
		try {
			ObjectMapper mapper = new ObjectMapper();
			String inner = mapper.writeValueAsString(Map.of("jsonType", "MACHINE_FEEDBACK", "status", status, "info", ""));
			return json(inner);
		} catch (Exception e) {
			throw new IllegalStateException(e);
		}
	}

	static byte[] text(String s) {
		return s.getBytes(StandardCharsets.UTF_8);
	}
}
