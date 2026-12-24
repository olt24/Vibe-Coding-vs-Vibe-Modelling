package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.MachineResult;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * PER-5: with 20,000 stored runs the first page of the run list (the IDs of all runs, the newest
 * 50 and their batch load) is available within 3 seconds. The runs are seeded straight through the
 * generated builders; only the work of the list is timed.
 */
class RunListLoadTest extends FtdtMockTestSetup {

  static final int RUNS = 20_000;
  static final int PAGE = 50;

  RunListLoadTest() {
    super(ClientSetup.of(0));
  }

  /** Stores runs with their parameters and six results, as RunStore does, without log lines. */
  static List<Long> seed(int count) {
    List<Long> ids = new ArrayList<>(count);
    List<Double> multipliers = Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
    LocalDateTime start = LocalDateTime.of(2026, 1, 1, 0, 0, 0);
    for (int i = 0; i < count; i++) {
      SimulationParameters params = FtdtManager.simulationParametersBuilder()
          .simulationDays(0).simulationHours(2).simulationMinutes(30).speedMultiplier(2)
          .packageGenerationInterval(1.0).machinePowerMultipliers(multipliers).build().get();
      java.util.Set<MachineResult> results = new java.util.HashSet<>();
      for (String machine : SimConstants.MACHINES) {
        results.add(FtdtManager.machineResultBuilder().machineName(machine).energy(0.0)
            .overheatingCounter(0).processedSteps(0).build().get());
      }
      SimulationRun run = FtdtManager.simulationRunBuilder()
          .name("Run " + i).timeCreated(start.plusSeconds(i)).timeEnded(Optional.empty())
          .duration(0L).vectorG(1.0).vectorMSortingLine01(1.0).vectorMVacuumGripper02(1.0)
          .vectorMConveyorBelt01(1.0).vectorMVacuumGripper01(1.0).vectorMMultiProcessing01(1.0)
          .vectorMHighBay01(1.0).expectedPackages(0).generatedPackages(0)
          .estimatedThroughput(0).realThroughput(0.0).estimatedTimePerPackage(0)
          .realTimePerPackage(0.0).packagesPerHour(new ArrayList<Integer>()).totalEnergy(0.0)
          .energySeries(new ArrayList<Double>()).running(false).params(params).results(results)
          .build().get();
      ids.add(run.getGemId());
    }
    return ids;
  }

  @Test
  void theFirstPageOf20000RunsLoadsWithinThreeSeconds() {
    getBackend().activate();
    long seedStart = System.nanoTime();
    List<Long> seeded = seed(RUNS);
    long seedMs = (System.nanoTime() - seedStart) / 1_000_000;
    assertEquals(RUNS, seeded.size());

    long start = System.nanoTime();
    List<Long> ids = new ArrayList<>(FtdtManager.getSimulationRunList().getIDs());
    assertEquals(RUNS, ids.size());
    Collections.sort(ids, Collections.reverseOrder());
    List<Long> window = new ArrayList<>(ids.subList(0, PAGE));
    List<SimulationRun> page = FtdtManager.loadAllSimulationRunWithIDs(window);
    long ms = (System.nanoTime() - start) / 1_000_000;

    assertEquals(PAGE, page.size());
    assertEquals(Collections.max(seeded), window.get(0), "the newest run is first");
    System.out.println("PER-5 (mock): seeding " + RUNS + " runs took " + seedMs
        + " ms, the first page took " + ms + " ms");
    assertTrue(ms < 3_000, "the first page of " + RUNS + " runs took " + ms + " ms");
  }
}
