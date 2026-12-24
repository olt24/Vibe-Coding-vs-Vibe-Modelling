package gui;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.ingest.MachineCatalog;
import ftdt.sim.MachineTotals;
import ftdt.sim.RunParameters;
import ftdt.sim.RunStore;
import ftdt.sim.RunTotals;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** A client that already shows a running run gets all results when the backend ends it. */
class RunSyncTest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2025, 5, 12, 11, 59, 13);

  RunSyncTest() {
    super(ClientSetup.of(1));
  }

  @Test
  void aClientSeesTheResultsOfARunItAlreadyRead() {
    getBackend().activate();
    long id = RunStore.createRun(
        new RunParameters(0, 2, 30, 2, 1.0, Collections.nCopies(6, 1.0)), START).getGemId();

    getClients(0).activate();
    SimulationRun shown = FtdtManager.getSimulationRunSure(id);
    assertTrue(shown.isRunning());
    assertEquals(0, shown.getEnergySeriesList().size());
    assertEquals(0, shown.getPackagesPerHourList().size());
    assertEquals(0, shown.getEnergySeriesMinutesList().size());

    getBackend().activate();
    List<MachineTotals> machines = new ArrayList<>();
    for (String machine : MachineCatalog.machineNames()) {
      machines.add(new MachineTotals(machine, 5.0, 1, 7));
    }
    RunStore.finishRun(id,
        new RunTotals(150, 148, 60, 59.2, 1, 1.01, List.of(60, 60, 28), 30.0, List.of(0.5, 0.5, 0.25),
            List.of(0.1, 0.2), machines),
        START.plusSeconds(75), 75_000L);

    getClients(0).activate();
    assertFalse(shown.isRunning());
    assertEquals(148, shown.getGeneratedPackages());
    assertEquals(List.of(0.5, 0.5, 0.25), copy(shown.getEnergySeriesList()));
    assertEquals(List.of(60, 60, 28), copy(shown.getPackagesPerHourList()));
    assertEquals(List.of(0.1, 0.2), copy(shown.getEnergySeriesMinutesList()));
  }

  private static <T> List<T> copy(Iterable<T> values) {
    List<T> copy = new ArrayList<>();
    for (T value : values) {
      copy.add(value);
    }
    return copy;
  }
}
