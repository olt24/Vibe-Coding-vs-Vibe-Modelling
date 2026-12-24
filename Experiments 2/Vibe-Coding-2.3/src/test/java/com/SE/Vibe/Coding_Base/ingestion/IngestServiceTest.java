package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.monitoring.*;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import org.junit.jupiter.api.Test;

class IngestServiceTest {

	private static final String VALVE = "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumActValve";
	private static final String BELT = "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting";

	private static byte[] b(String s) {
		return s.getBytes(StandardCharsets.UTF_8);
	}

	private static void awaitEmpty(IngestService s, List<?> seen, int expected) throws Exception {
		for (int i = 0; i < 400 && seen.size() < expected; i++) {
			Thread.sleep(10);
		}
		assertEquals(expected, seen.size());
	}

	@Test
	void processesInArrivalOrder() throws Exception {
		var repo = RegistryTestSupport.repository();
		var registry = new MachineRegistry("config/machines.json", repo, new java.util.Random(1));
		registry.register();
		List<String> seen = new CopyOnWriteArrayList<>();
		var processor = new MessageProcessor(registry, repo, List.<AcceptedMessageListener>of((m, s) -> seen.add(s + ":" + m.getState())));
		IngestService service = new IngestService(processor);
		service.start();
		try {
			service.submit(BELT, b("{\"value\": true}"));
			service.submit(BELT, b("{\"value\": false}"));
			service.submit(BELT, b("{\"value\": true}"));
			awaitEmpty(service, seen, 3);
			assertEquals(List.of("isExecuting:RUNNING", "isExecuting:STOPPED", "isExecuting:RUNNING"), seen);
		} finally {
			service.stop();
		}
	}

	@Test
	void survivesFailuresAndKeepsGoing() throws Exception {
		var repo = RegistryTestSupport.repository();
		var registry = new MachineRegistry("config/machines.json", repo, new java.util.Random(1));
		registry.register();
		List<String> seen = new CopyOnWriteArrayList<>();
		// a listener that throws, and a processor that throws once for a poisoned topic
		MessageProcessor processor = new MessageProcessor(registry, repo, List.<AcceptedMessageListener>of((m, s) -> seen.add(s))) {
			@Override
			public Outcome process(String topic, byte[] payload) {
				if (topic.equals("poison")) {
					throw new IllegalStateException("boom");
				}
				return super.process(topic, payload);
			}
		};
		IngestService service = new IngestService(processor);
		service.start();
		try {
			service.submit("poison", b("x"));
			service.submit(VALVE, b("garbage"));
			service.submit(VALVE, b("{\"value\": true}"));
			awaitEmpty(service, seen, 1);
			assertEquals(List.of("vacuumActValve"), seen);
		} finally {
			service.stop();
		}
	}
}
