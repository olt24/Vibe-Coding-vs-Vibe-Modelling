/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.DtpsManager;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class RunComparisonTest extends DtpsMockTestSetup {

  RunComparisonTest() {
    super(ClientSetup.of(0));
  }

  private static Simulation withoutResults() {
    return DtpsManager.simulationBuilder().simulationId("7").name("Idle").state(SimulationState.RUNNING)
        .failureReason("").fullSimulation(true).machineKeys("").startTime("2026-01-01T10:00:00.000").duration(0)
        .totalConsumption(0).avgConsumption(0).countMachines(6).config(DtpsManager.simConfigBuilder()
            .speedModifier(1).errorChance(0.0).nonRecoverableErrorChance(0.0).maxRetriesPerPackage(2)
            .errorRecoveryTimeMs(0L).randomSeed(1).redPackagesCount(1).bluePackagesCount(1)
            .packageOrder(dtps.PackageOrder.COLOR_SORTED).verboseLog(false).processName("").build().get())
        .build().get();
  }

  @Test
  void aRunWithoutResultsHasNoThroughputAndSumsOfNothing() {
    Simulation run = withoutResults();
    assertTrue(RunComparison.averageThroughput(run) < 0);
    assertEquals(RunComparison.NOT_AVAILABLE, RunComparison.throughputText(run));
    assertEquals(0, RunComparison.downtimeMs(run));
    assertEquals(0, RunComparison.processed(run));
    assertEquals(0, RunComparison.errors(run));
  }

  @Test
  void showsATimeInSecondsWithOnlyTheDecimalsItNeeds() {
    assertEquals("0 s", RunComparison.inSeconds(0));
    assertEquals("30 s", RunComparison.inSeconds(30_000));
    assertEquals("2.5 s", RunComparison.inSeconds(2_500));
    assertEquals("0.05 s", RunComparison.inSeconds(50));
    assertEquals("1.001 s", RunComparison.inSeconds(1_001));
  }

  @Test
  void offersARunByNameAndIdentifierAndFindsItAgain() {
    Simulation run = withoutResults();
    assertEquals("Idle (ID 7)", RunComparison.label(run));
    assertEquals(List.of(run), RunComparison.chosen(List.of(run), "7"));
    assertTrue(RunComparison.chosen(List.of(run), "").isEmpty());
    assertTrue(RunComparison.chosen(null, "7").isEmpty());
  }
}
