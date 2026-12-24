package com.SE.Vibe.Coding_Base.ingestion;

import static com.SE.Vibe.Coding_Base.ingestion.TestMachines.json;
import static com.SE.Vibe.Coding_Base.ingestion.TestMachines.text;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor.Outcome;
import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringConveyorBelt;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringHighBay;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachineRepository;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringVacuumGripper;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicInteger;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.test.annotation.DirtiesContext;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:ingesttest;DB_CLOSE_DELAY=-1")
@Import(IngestServiceTest.Hooks.class)
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class IngestServiceTest {

	static final String CONVEYOR = "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting";
	static final String PUNCHING = "PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/internal/isExecuting";
	static final String HIGHBAY_UP = "PLC/Island 1/HighBay/HighBay01/measurements/internal/highbayActUp";

	/** Records accepted messages; fails on a marked signal to prove a listener cannot hurt ingestion. */
	static class Recorder implements AcceptedMessageListener {
		final List<String> signals = new CopyOnWriteArrayList<>();
		final AtomicInteger failures = new AtomicInteger();

		@Override
		public void onAccepted(MonitoringMachine machine, String signal) {
			signals.add(machine.getMachineId() + ":" + signal);
			if (signal.equals("failingSignal")) {
				failures.incrementAndGet();
				throw new IllegalStateException("listener failure");
			}
		}
	}

	@TestConfiguration
	static class Hooks {
		@Bean
		Recorder recorder() {
			return new Recorder();
		}
	}

	@Autowired
	IngestService ingest;
	@Autowired
	MachineRegistry registry;
	@Autowired
	MonitoringMachineRepository repository;
	@Autowired
	Recorder recorder;

	private MonitoringMachine live(String id) {
		return registry.machines().stream().filter(m -> m.getMachineId().equals(id)).findFirst().orElseThrow();
	}

	private MonitoringMachine stored(String id) {
		return repository.findAllInLineOrder().stream().filter(m -> m.getMachineId().equals(id)).findFirst().orElseThrow();
	}

	@Test
	void ac3SequenceNotJsonThenTrueThenUnregisteredMachine() {
		ingest.handle(CONVEYOR, text("not json"));
		assertEquals(MachineState.ERROR, live("ConveyorBelt01").getState());
		assertEquals(MachineState.ERROR, stored("ConveyorBelt01").getState());

		ingest.handle(CONVEYOR, json(true));
		assertEquals(MachineState.RUNNING, live("ConveyorBelt01").getState());
		assertEquals(MachineState.RUNNING, stored("ConveyorBelt01").getState());

		assertEquals(Outcome.IGNORED, ingest.handle(PUNCHING, json(true)).outcome());
		for (MonitoringMachine m : repository.findAllInLineOrder()) {
			if (!m.getMachineId().equals("ConveyorBelt01")) {
				assertEquals(MachineState.STOPPED, m.getState(), m.getDisplayName());
			}
		}
		assertEquals(MachineState.RUNNING, stored("ConveyorBelt01").getState());
	}

	@Test
	void changedMachinesArePersistedWithAllSubtypeAttributes() {
		ingest.handle("PLC/Island 1/VacuumGripper/VacuumGripper02/measurements/internal/vacuumSensVerticalEncoderCounter", json(810));
		ingest.handle("PLC/Island 1/VacuumGripper/VacuumGripper02/measurements/internal/vacuumActValve", json(true));
		ingest.handle("PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/conveyorActForward", json(true));
		ingest.handle("PLC/Island 1/MultiProcessing/MultiProcessing01/measurements/internal/multiProcessingSensOven", json(true));
		MonitoringVacuumGripper g = (MonitoringVacuumGripper) stored("VacuumGripper02");
		assertEquals(54, g.getHeight());
		assertTrue(g.isValve());
		assertTrue(((MonitoringConveyorBelt) stored("ConveyorBelt01")).isForward());
		assertTrue(((com.SE.Vibe.Coding_Base.monitoring.MonitoringMultiProcessing) stored("MultiProcessing01")).isSensOven());
		assertFalse(((MonitoringHighBay) stored("HighBay01")).isActUp());
	}

	@Test
	void listenerIsCalledOncePerAcceptedMessageOnly() {
		ingest.handle(HIGHBAY_UP, json(true));
		ingest.handle(HIGHBAY_UP, json(true)); // accepted although nothing changes
		ingest.handle(HIGHBAY_UP, json("yes")); // invalid
		ingest.handle("PLC/Island 1/events/received/message", json("x")); // ignored
		ingest.handle(PUNCHING, json(true)); // ignored
		ingest.handle("PLC/Island 1/HighBay/HighBay01/measurements/internal/command", json("any")); // unlisted: counts
		assertEquals(List.of("HighBay01:highbayActUp", "HighBay01:highbayActUp", "HighBay01:command"), recorder.signals);
	}

	@Test
	void aBadMessageOrFailingListenerDoesNotAffectLaterMessages() {
		ingest.handle(HIGHBAY_UP, text("\u0000\u0001 not json at all"));
		ingest.handle("PLC/Island 1/HighBay/HighBay01/measurements/internal/failingSignal", json("x"));
		ingest.handle(HIGHBAY_UP, json(true));
		assertEquals(1, recorder.failures.get());
		assertTrue(((MonitoringHighBay) live("HighBay01")).isActUp());
		assertTrue(((MonitoringHighBay) stored("HighBay01")).isActUp());
	}

	@Test
	void queuedMessagesAreProcessedInArrivalOrderByOneThread() throws InterruptedException {
		int n = 2001;
		for (int i = 0; i < n; i++) {
			ingest.enqueue(HIGHBAY_UP, json(i % 2 == 0)); // true, false, true ... ends true
		}
		long deadline = System.currentTimeMillis() + 20_000;
		while (recorder.signals.size() < n && System.currentTimeMillis() < deadline) {
			Thread.sleep(10);
		}
		assertEquals(n, recorder.signals.size());
		assertTrue(((MonitoringHighBay) live("HighBay01")).isActUp());
		assertTrue(((MonitoringHighBay) stored("HighBay01")).isActUp());
		// a bad message in the queue does not stop the thread
		ingest.enqueue(HIGHBAY_UP, text("garbage"));
		ingest.enqueue(HIGHBAY_UP, json(false));
		deadline = System.currentTimeMillis() + 10_000;
		while (recorder.signals.size() < n + 1 && System.currentTimeMillis() < deadline) {
			Thread.sleep(10);
		}
		assertEquals(n + 1, recorder.signals.size());
		assertFalse(((MonitoringHighBay) live("HighBay01")).isActUp());
	}
}
