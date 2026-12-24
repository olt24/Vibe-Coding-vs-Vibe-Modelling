package dtps;

import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.JvmRunConfigFile;
import gui.logic.RunConfigFile;
import gui.simulation.RunDetails;
import gui.simulation.SimulationOverview;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;

class RunImportTest extends DtpsMockTestSetup {

  private RunHarness harness;

  RunImportTest() {
    super(ClientSetup.of(1));
  }

  private RunHarness harness() {
    harness = new RunHarness(this);
    return harness;
  }

  @AfterEach
  void stopWhatStillRuns() {
    if (harness != null) {
      harness.runs.close();
    }
  }

  private static SimulationOverview openPage() {
    SimulationOverview page = new SimulationOverview() {
      @Override
      protected RunConfigFile configFile() {
        return new JvmRunConfigFile();
      }
    };
    page.init();
    return page;
  }

  private static RunDetails details(Simulation run) {
    RunDetails details = new RunDetails();
    details.setRun(run);
    details.setClosed(event -> {
    });
    details.init();
    return details;
  }

  private static List<Object> parameters(Simulation run) {
    SimConfig config = run.getConfig();
    return List.of(run.getName(), run.isFullSimulation(), run.getMachineKeys(), config.getSpeedModifier(),
        config.getErrorChance(), config.getNonRecoverableErrorChance(), config.getMaxRetriesPerPackage(),
        config.getErrorRecoveryTimeMs(), config.getRedPackagesCount(), config.getBluePackagesCount(),
        config.getPackageOrder(), config.getRandomSeed(), config.isVerboseLog());
  }

  @Test
  void importsTheExportOfARunAsTheSameRun() {
    RunHarness h = harness();
    h.start(new RunHarness.Start().partial("highBay,sortingLine").errors(30, 10, 7).workpieces(2, 3)
        .order("RANDOM", 0).verbose());
    h.finish();
    Simulation original = RunHarness.simulations().get(0);
    RunDetails details = details(original);
    String file = details.getExportContent(original);
    assertEquals("Simulation 1.json", details.getExportName(original));
    SimulationOverview page = openPage();

    page.importFile().accept(file);
    h.finish();

    assertFalse(page.hasImportMessage(page.getImportMessage()));
    List<Simulation> runs = RunHarness.simulations();
    assertEquals(2, runs.size());
    assertNotEquals(0, runs.get(0).getConfig().getRandomSeed());
    assertEquals(parameters(runs.get(0)), parameters(runs.get(1)));
    assertEquals(file, details(runs.get(1)).getExportContent(runs.get(1)));
  }

  @Test
  void refusedFilesCreateNoRunAndTheMessageGoesWithTheNextGoodOne() {
    RunHarness h = harness();
    SimulationOverview page = openPage();

    page.importFile().accept("this is a note, not a configuration");
    assertEquals("The file is not a JSON object", page.getImportMessage());
    page.importFile().accept("{\"simulationName\":\"n\",\"allMachines\":true}");
    assertEquals("simulationSpeed must be a whole number from 1 to 2147483647", page.getImportMessage());
    page.importFile().accept("{\"simulationName\":\"n\",\"simulationSpeed\":10}");
    assertEquals("No machine is selected for the partial run", page.getImportMessage());
    h.write();
    assertEquals(0, RunHarness.simulations().size());

    page.importFile().accept("{\"simulationName\":\"n\",\"simulationSpeed\":10000,\"allMachines\":true}");
    h.finish();

    assertEquals("", page.getImportMessage());
    assertEquals(1, RunHarness.simulations().size());
    assertEquals(0, RunHarness.simulations().get(0).getConfig().getErrorRecoveryTimeMs());
    assertNotEquals(0, RunHarness.simulations().get(0).getConfig().getRandomSeed());
  }
}
