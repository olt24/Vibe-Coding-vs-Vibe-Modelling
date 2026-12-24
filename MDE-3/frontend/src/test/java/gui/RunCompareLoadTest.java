package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.MachineResult;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * PER-5: with 20,000 stored runs the data of the comparison page (the IDs of all runs, the three
 * newest and their batch load) is ready within 3 seconds. The runs are seeded straight through the
 * generated builders; only the work of the page is timed.
 */
class RunCompareLoadTest extends FtdtMockTestSetup {

  private static final int RUNS = 20_000;
  private static final String[] MACHINES = {"SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"};

  RunCompareLoadTest() {
    super(ClientSetup.of(1));
  }

  private static List<Long> seed(int count) {
    List<Long> ids = new ArrayList<>(count);
    List<Double> multipliers = Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
    LocalDateTime start = LocalDateTime.of(2026, 1, 1, 0, 0, 0);
    for (int i = 0; i < count; i++) {
      SimulationParameters params = FtdtManager.simulationParametersBuilder()
          .simulationDays(0).simulationHours(2).simulationMinutes(30).speedMultiplier(2)
          .packageGenerationInterval(1.0).machinePowerMultipliers(multipliers).build().get();
      Set<MachineResult> results = new HashSet<>();
      for (String machine : MACHINES) {
        results.add(FtdtManager.machineResultBuilder().machineName(machine).energy(0.0)
            .overheatingCounter(0).processedSteps(0).build().get());
      }
      SimulationRun run = FtdtManager.simulationRunBuilder()
          .name("Run " + i).timeCreated(start.plusSeconds(i)).timeEnded(Optional.empty())
          .duration(0L).vectorG(1.0).vectorMSortingLine01(1.0).vectorMVacuumGripper02(1.0)
          .vectorMConveyorBelt01(1.0).vectorMVacuumGripper01(1.0).vectorMMultiProcessing01(1.0)
          .vectorMHighBay01(1.0).expectedPackages(150).generatedPackages(86)
          .estimatedThroughput(0).realThroughput(34.4).estimatedTimePerPackage(0)
          .realTimePerPackage(0.0).packagesPerHour(new ArrayList<Integer>()).totalEnergy(731.1)
          .energySeries(new ArrayList<Double>()).running(false).params(params).results(results)
          .build().get();
      ids.add(run.getGemId());
    }
    return ids;
  }

  @Test
  void theDataOf20000RunsIsReadyWithinThreeSeconds() {
    getBackend().activate();
    List<Long> seeded = seed(RUNS);
    assertEquals(RUNS, seeded.size());
    FtdtManager.getSimulationService();
    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();

    long start = System.nanoTime();
    RunCompare page = new RunCompare();
    page.init();
    List<SimulationRun> columns = page.getColumns();
    long ms = (System.nanoTime() - start) / 1_000_000;

    assertEquals(3, columns.size());
    List<Long> sorted = new ArrayList<>(seeded);
    sorted.sort(java.util.Collections.reverseOrder());
    assertEquals(sorted.get(0), columns.get(0).getGemId(), "the newest run is first");
    assertEquals(sorted.get(2), columns.get(2).getGemId());
    assertTrue(FtdtManager.isLoadedSimulationRun(sorted.get(2)));
    assertFalse(FtdtManager.isLoadedSimulationRun(sorted.get(3)), "only three runs are loaded");
    System.out.println("PER-5 (compare, mock): the page data of " + RUNS + " runs took " + ms
        + " ms");
    assertTrue(ms < 3_000, "the data of " + RUNS + " runs took " + ms + " ms");
  }
}
