package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.sim.RunParameters;
import ftdt.sim.RunResultValues;
import ftdt.sim.RunStore;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The results page of one run (SRS ANA-3): found, not found, running and finished. */
class RunViewTest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 3, 1, 12, 0, 0);

  RunViewTest() {
    super(ClientSetup.of(1));
  }

  private static RunResultValues results(int generated, double totalEnergy) {
    List<RunResultValues.MachineValues> machines = new ArrayList<>();
    for (int i = 0; i < 6; i++) {
      machines.add(new RunResultValues.MachineValues(10.0 + i, i, 100 + i));
    }
    return new RunResultValues(150, generated, 60, 34.4, 1, 1.74, Arrays.asList(36, 34, 16),
        totalEnergy, Arrays.asList(5.5, 6.5), machines);
  }

  private long storeRun(boolean finished, int generated) {
    getBackend().activate();
    long id = RunStore.createRun(new RunParameters(0, 2, 30, 2, 1.5,
        Arrays.asList(0.5, 1.2, 1.4, 2.0, 1.8, 1.1)), START);
    if (finished) {
      RunStore.finishRun(id, results(generated, 731.1), START.plusMinutes(5), 4_500_000L);
    }
    getClients(0).activate();
    return id;
  }

  private RunView openPage(Integer routeId) {
    getBackend().activate();
    FtdtManager.getSimulationService();
    FtdtManager.getOptimizationService();
    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();
    ftdt.MockSingletons.loadOptimizationServiceForClient();
    RunView page = new RunView();
    page.gui_RunView_run_RoutingId = routeId;
    page.init();
    return page;
  }

  // ----------------------------------------------------------------- a finished run

  @Test
  void aFinishedRunShowsItsParameters() {
    long id = storeRun(true, 86);
    RunView page = openPage((int) id);
    assertTrue(page.isRunFound());
    assertEquals("Run 2026-03-01 12:00:00", page.getTitleText());
    assertEquals(Arrays.asList(
        "Simulated duration T: 150 minutes",
        "Speed multiplier s: 2",
        "Package generation interval g: 1.5 minutes",
        "SortingLine01 multiplier m: 0.5",
        "VacuumGripper02 multiplier m: 1.2",
        "ConveyorBelt01 multiplier m: 1.4",
        "VacuumGripper01 multiplier m: 2.0",
        "MultiProcessing01 multiplier m: 1.8",
        "HighBay01 multiplier m: 1.1"), page.getParameterLines());
  }

  @Test
  void aFinishedRunShowsItsStoredResults() {
    long id = storeRun(true, 86);
    RunView page = openPage((int) id);
    assertEquals(Arrays.asList(
        "Expected packages: 150",
        "Generated packages: 86",
        "Estimated throughput: 60 packages/h",
        "Real throughput: 34.4 packages/h",
        "Estimated time per package: 1 min",
        "Real time per package: 1.7 min",
        "Packages per hour: 36, 34, 16",
        "Total energy: 731.1 Wh",
        "Energy per package: 8.5 Wh"), page.getResultLines());
    assertEquals("Real duration: 75 min 0 s", page.getDurationText());
    assertTrue(page.getStartText().startsWith("Started: 2026-03-01 "), page.getStartText());
    assertTrue(page.getNoteText().contains("not stored"));
    assertFalse(page.isStillRunning());
  }

  @Test
  void theMachineResultsAreInProcessOrder() {
    long id = storeRun(true, 86);
    RunView page = openPage((int) id);
    assertEquals(Arrays.asList(
        "SortingLine01: energy 10.0 Wh, overheating 0, processed steps 100",
        "VacuumGripper02: energy 11.0 Wh, overheating 1, processed steps 101",
        "ConveyorBelt01: energy 12.0 Wh, overheating 2, processed steps 102",
        "VacuumGripper01: energy 13.0 Wh, overheating 3, processed steps 103",
        "MultiProcessing01: energy 14.0 Wh, overheating 4, processed steps 104",
        "HighBay01: energy 15.0 Wh, overheating 5, processed steps 105"), page.getMachineLines());
  }

  @Test
  void aRunWithoutGeneratedPackagesShowsZeroEnergyPerPackage() {
    long id = storeRun(true, 0);
    RunView page = openPage((int) id);
    assertEquals("Generated packages: 0", page.getResultLines().get(1));
    assertEquals("Energy per package: 0.0 Wh", page.getResultLines().get(8));
  }

  // ----------------------------------------------------------------- a running run

  @Test
  void aRunThatIsStillRunningSaysSo() {
    long id = storeRun(false, 0);
    RunView page = openPage((int) id);
    assertTrue(page.isRunFound());
    assertTrue(page.isStillRunning());
    assertEquals(9, page.getParameterLines().size(), "its parameters are known from the start");
    assertEquals(6, page.getMachineLines().size(), "six empty machine results");
  }

  @Test
  void theNoticeGoesWhenTheRunEnds() {
    long id = storeRun(false, 0);
    RunView page = openPage((int) id);
    assertTrue(page.isStillRunning());
    getBackend().activate();
    RunStore.finishRun(id, results(86, 731.1), START.plusMinutes(5), 4_500_000L);
    getClients(0).activate();
    assertFalse(page.isStillRunning());
    assertEquals("Generated packages: 86", page.getResultLines().get(1));
  }

  // ----------------------------------------------------------------- not found

  @Test
  void anUnknownRunShowsRunNotFoundInsteadOfFailing() {
    storeRun(true, 86);
    RunView page = openPage(999_999);
    assertFalse(page.isRunFound(), "the page shows 'Run not found'");
    assertEquals("Run", page.getTitleText());
    assertTrue(page.getParameterLines().isEmpty());
    assertTrue(page.getResultLines().isEmpty());
    assertTrue(page.getMachineLines().isEmpty());
    assertFalse(page.isStillRunning());
  }

  @Test
  void aPageOpenedWithoutAnIdShowsRunNotFound() {
    RunView page = openPage(null);
    assertFalse(page.isRunFound());
    assertTrue(page.getResultLines().isEmpty());
  }
}
