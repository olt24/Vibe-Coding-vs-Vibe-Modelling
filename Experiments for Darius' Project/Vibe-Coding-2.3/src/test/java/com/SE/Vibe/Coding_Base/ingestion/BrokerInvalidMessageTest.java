package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import java.util.List;
import java.util.stream.Collectors;
import org.junit.jupiter.api.Test;

/** AC-3 through a real broker. */
class BrokerInvalidMessageTest extends BrokerTestBase {

	private static final String BELT = "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting";
	private static final String PUNCHING = "PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/internal/isExecuting";

	private List<String> others() {
		return registry.findAllInLineOrder().stream().filter(m -> !m.getMachineId().equals("ConveyorBelt01"))
				.map(m -> m.getMachineId() + "=" + m.getState()).collect(Collectors.toList());
	}

	@Test
	void anUnreadablePayloadSetsErrorAndAnUnknownMachineChangesNothing() throws Exception {
		MonitoringMachine belt = machine("ConveyorBelt01");
		List<String> before = others();

		publish(BELT, "not json");
		awaitProcessed();
		assertEquals(MachineState.ERROR, belt.getState());

		publish(BELT, "{\"value\": true}");
		awaitProcessed();
		assertEquals(MachineState.RUNNING, belt.getState());

		publish(PUNCHING, "{\"value\": true}");
		awaitProcessed();
		assertEquals(MachineState.RUNNING, belt.getState());
		assertEquals(before, others());
		assertEquals(6, registry.findAllInLineOrder().size());
		assertEquals(2, recording.changes.get("ConveyorBelt01"));
		assertEquals(1, recording.changes.size());
	}
}
