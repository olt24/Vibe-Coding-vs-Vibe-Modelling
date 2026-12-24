package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.time.Clock;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;
import java.util.function.Consumer;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

import com.SE.Vibe.Coding_Base.config.ConflictException;
import com.SE.Vibe.Coding_Base.push.PushHandler;
import com.fasterxml.jackson.databind.ObjectMapper;

/** Moments of a run that timing alone would hardly hit, brought about through the writes of the run. */
class RunExecutionTests {

	private final SimulationRepository repository = mock(SimulationRepository.class);
	private final AtomicReference<Simulation> stored = new AtomicReference<>();
	private SimulationService service;

	/** Starts a full run against a repository that only remembers the last write. */
	private void start(String fields, Consumer<Simulation> onWrite) {
		when(repository.insert(any())).thenAnswer(call -> {
			Simulation run = call.getArgument(0);
			return new Simulation(1L, run.name(), run.state(), null, run.fullSimulation(), run.machineKeys(),
					run.startTime(), 0, 0, 0, run.countMachines(), run.config(), run.machines());
		});
		doAnswer(call -> {
			onWrite.accept(call.getArgument(0));
			stored.set(call.getArgument(0));
			return null;
		}).when(repository).update(any());
		when(repository.find(anyLong())).thenAnswer(call -> Optional.ofNullable(stored.get()));
		service = new SimulationService(repository, Clock.systemDefaultZone(), new PushHandler(new ObjectMapper()));
		service.start(new SimulationRequestReader()
				.read("{\"simulationName\": \"x\", \"allMachines\": true, " + fields + "}"));
	}

	@AfterEach
	void shutDown() {
		service.shutDown();
	}

	private Simulation awaitEnd() throws InterruptedException {
		for (int i = 0; i < 500; i++) {
			Simulation run = stored.get();
			if (run != null && run.state() != RunState.RUNNING) {
				return run;
			}
			Thread.sleep(10);
		}
		throw new AssertionError("the run did not end");
	}

	@Test
	void logsAStopBetweenTwoSlotsOnTheLastStartedOne() throws InterruptedException {
		AtomicBoolean stopped = new AtomicBoolean();
		start("\"simulationSpeed\": 1000", run -> {
			// The write at the end of the first slot, on that slot's own thread: the second cannot start before.
			if (Thread.currentThread().getName().equals("run-1-sortingLine") && !stopped.getAndSet(true)) {
				stored.set(run);
				try {
					service.stop(1);
				} catch (InterruptedException impossible) {
					throw new AssertionError(impossible);
				}
			}
		});

		Simulation run = awaitEnd();

		assertEquals("Stopped by user", run.failureReason());
		assertEquals(RunState.FAILED, run.state());
		assertEquals(1, run.countMachines());
		SimMachineData first = run.machines().get(0);
		assertTrue(first.actionLog().get(first.actionLog().size() - 1).endsWith(" Stopped by user"));
		assertTrue(first.actionLog().get(first.actionLog().size() - 2).endsWith(" Slot finished: 2/2 workpieces"));
		assertEquals(1, first.result().duration(), "the slot had finished");
		assertNull(run.machines().get(1).result());
	}

	@Test
	void writesTheFinalStateAgainIfItFailed() throws InterruptedException {
		AtomicInteger finalWrites = new AtomicInteger();
		start("\"simulationSpeed\": 10000", run -> {
			if (run.state() != RunState.RUNNING && finalWrites.incrementAndGet() == 1) {
				throw new IllegalStateException("the database is away");
			}
		});

		Simulation run = awaitEnd();
		Thread.sleep(600);

		assertEquals(RunState.FINISHED, run.state());
		assertEquals(2, finalWrites.get(), "written once more, and then no further");
		assertThrows(ConflictException.class, () -> service.stop(1));
	}
}
