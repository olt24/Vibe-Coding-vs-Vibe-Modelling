/* (c) https://github.com/MontiCore/monticore */

package dtps;

import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.List;
import java.util.concurrent.atomic.AtomicReference;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The entities of a run as the generated builders create them, and as a client reads them. */
class SimulationDataTest extends DtpsMockTestSetup {

  SimulationDataTest() {
    super(ClientSetup.of(1));
  }

  private static SimConfig config(String processName) {
    return DtpsManager.simConfigBuilder().speedModifier(100).errorChance(0.3).nonRecoverableErrorChance(0.1)
        .maxRetriesPerPackage(2).errorRecoveryTimeMs(5_000L).randomSeed(42).redPackagesCount(1)
        .bluePackagesCount(1).packageOrder(SimPackageOrder.COLOR_SORTED).verboseLog(false)
        .processName(processName).build().orElseThrow();
  }

  private static SimMachineResult result(String machineName) {
    return DtpsManager.simMachineResultBuilder().simMachineResultId("1").machineName(machineName)
        .processedPackagesCount(0).errorCount(0).downtimeMs(0L).simulatedDurationMs(0L).realDurationMs(0L)
        .duration(0).consumption(0L).throughput(0.0).build().orElseThrow();
  }

  /** A run with a sorting line that has started and a high bay that has not, on the backend. */
  private Simulation buildRun() {
    SimSortingLine sorting = DtpsManager.simSortingLineBuilder().name("sortingLine")
        .currentState(SimMachineState.INIT).running(true).actionLog("").config(config("sortItem"))
        .result(result("sortingLine")).build().orElseThrow();
    SimHighBay bay = DtpsManager.simHighBayBuilder().name("highBay").currentState(SimMachineState.INIT)
        .running(false).actionLog("").config(config("insertItem")).itemOnCantilever(false)
        .cranePosition(SimCranePosition.HOME).storedItems(0).build().orElseThrow();
    Simulation run = DtpsManager.simulationBuilder().simulationId("0").name("Simulation 1")
        .state(SimulationState.RUNNING).failureReason("").fullSimulation(false).machineKeys("sortingLine,highBay")
        .startTime("2026-12-01T10:00:00.000").duration(0).totalConsumption(0).avgConsumption(0).countMachines(2)
        .config(config("")).slotsAdd(sorting).slotsAdd(bay).build().orElseThrow();
    return run;
  }

  @Test
  void aClientReadsARunWithItsConfigurationSlotsInOrderAndResults() {
    getBackend().activate();
    buildRun();
    getClients(0).activate();

    List<Simulation> runs = DtpsManager.getSimulationList();
    assertEquals(1, runs.size());
    Simulation run = runs.get(0);
    assertEquals(SimulationState.RUNNING, run.getState());
    assertEquals("sortingLine,highBay", run.getMachineKeys());
    assertEquals(0.3, run.getConfig().getErrorChance());
    assertEquals(5_000L, run.getConfig().getErrorRecoveryTimeMs());
    assertEquals(42, run.getConfig().getRandomSeed());
    assertEquals(SimPackageOrder.COLOR_SORTED, run.getConfig().getPackageOrder());

    List<SimMachine> slots = run.getSlotsList();
    assertEquals(2, slots.size());
    assertTrue(slots.get(0) instanceof SimSortingLine, "in the order they were added");
    assertTrue(slots.get(1) instanceof SimHighBay);
    assertEquals("sortItem", slots.get(0).getConfig().getProcessName());
    assertEquals("insertItem", slots.get(1).getConfig().getProcessName());
    assertNotSame(slots.get(0).getConfig(), slots.get(1).getConfig(), "each slot has its own copy");
    assertEquals("sortingLine", slots.get(0).getResult().getMachineName());
    assertFalse(slots.get(1).getResultGem().isPresent(), "a result only exists once the slot has started");
    assertEquals(SimCranePosition.HOME, ((SimHighBay) slots.get(1)).getCranePosition());
    assertEquals(2, DtpsManager.getSimMachineList().size(), "the abstract list holds both subtypes");
  }

  @Test
  void aChangeOfTheBackendReachesTheClient() {
    getBackend().activate();
    Simulation run = buildRun();
    getClients(0).activate();
    Simulation seen = DtpsManager.getSimulationList().get(0);

    getBackend().activate();
    run.setState(SimulationState.FAILED);
    run.setFailureReason("Stopped by user");
    run.getSlotsList().get(1).setRunning(true);
    getClients(0).activate();

    assertEquals(SimulationState.FAILED, seen.getState());
    assertEquals("Stopped by user", seen.getFailureReason());
    assertTrue(seen.getSlotsList().get(1).isRunning());
  }

  @Test
  void anotherThreadCanChangeTheObjectsWhileABackendContextIsActive() throws InterruptedException {
    getBackend().activate();
    Simulation run = buildRun();
    SimMachineResult result = run.getSlotsList().get(0).getResult();
    getClients(0).activate();
    Simulation seen = DtpsManager.getSimulationList().get(0);
    assertFalse(seen.getSlotsList().get(0).getResult() == null);
    getBackend().activate();

    AtomicReference<Throwable> failure = new AtomicReference<>();
    Thread writer = new Thread(() -> {
      try {
        run.setDuration(7);
        result.setProcessedPackagesCount(3);
        run.getSlotsList().get(0).setCurrentState(SimMachineState.DETECT_COLOR);
      } catch (Throwable e) {
        failure.set(e);
      }
    });
    writer.start();
    writer.join(5_000);
    getClients(0).activate();

    assertNull(failure.get(), String.valueOf(failure.get()));
    assertEquals(7, seen.getDuration());
    assertEquals(3, seen.getSlotsList().get(0).getResult().getProcessedPackagesCount());
    assertEquals(SimMachineState.DETECT_COLOR, seen.getSlotsList().get(0).getCurrentState());
  }
}
