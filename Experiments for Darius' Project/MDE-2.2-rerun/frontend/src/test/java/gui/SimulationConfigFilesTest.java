/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.SimMachine;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.commands.Simulation_subscribeManagerEvents;
import dtps.commands.StartSimulation;
import dtps.runs.RunService;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.ConfigReader;
import gui.logic.JvmConfigReader;
import gui.simulation.RunExport;
import gui.simulation.RunImport;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.backendrte.command.CommandManager;
import umlp.test_rte.ClientSetup;

import java.time.Clock;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Export of a run and import of files, by command and observed on a client. */
class SimulationConfigFilesTest extends DtpsMockTestSetup {

  private DomainWriter writer;
  private RunService runs;

  SimulationConfigFilesTest() {
    super(ClientSetup.of(1));
  }

  private static final class Import extends RunImport {
    @Override
    public ConfigReader reader() {
      return new JvmConfigReader();
    }
  }

  private void startBackend() {
    getBackend().activate();
    writer = DomainWriter.manual();
    runs = new RunService(writer, new Random(21), Clock.systemDefaultZone());
    runs.startPublishing();
    RunService.install(runs);
    getClients(0).activate();
    CommandManager.executeCommand(new Simulation_subscribeManagerEvents());
  }

  @AfterEach
  void stopRuns() {
    if (runs != null) {
      runs.close();
    }
  }

  private static List<Simulation> clientRuns() {
    List<Simulation> list = new ArrayList<>();
    for (Simulation simulation : DtpsManager.getSimulationList()) {
      list.add(simulation);
    }
    return list;
  }

  private void finishAll() throws InterruptedException {
    long end = System.currentTimeMillis() + 20_000;
    while (clientRuns().stream().anyMatch(run -> run.getState() == SimulationState.RUNNING)) {
      assertTrue(System.currentTimeMillis() < end, "runs did not end");
      Thread.sleep(40);
      getBackend().activate();
      writer.runPending();
      getClients(0).activate();
    }
  }

  private static String exportOf(Simulation run) {
    return new RunExport().exportText(run, run.getConfig());
  }

  private static List<String> results(Simulation run) {
    List<String> lines = new ArrayList<>();
    lines.add(run.getState() + " " + run.getFailureReason() + " " + run.getTotalConsumption() + " "
        + run.getMachineKeys() + " " + run.getConfig().getRandomSeed());
    for (SimMachine slot : run.getSlotsList()) {
      lines.add(slot.getName() + (slot.isPresentResult()
          ? " " + slot.getResult().getProcessedPackagesCount() + " " + slot.getResult().getErrorCount() + " "
          + slot.getResult().getSimulatedDurationMs() + " " + slot.getResult().getConsumption() : ""));
    }
    return lines;
  }

  @Test
  void anExportedRunImportsAsTheSameRun() throws InterruptedException {
    startBackend();
    CommandManager.executeCommand(new StartSimulation("Round \"trip\"", 1000, false, "highBay,sortingLine", 20, 10,
        5, 1, 2, 3, "RANDOM", 0, true));
    finishAll();
    Simulation original = clientRuns().get(0);
    String file = exportOf(original);
    assertTrue(file.contains("\"randomSeed\": " + original.getConfig().getRandomSeed()), file);
    assertTrue(original.getConfig().getRandomSeed() > 0);

    Import view = new Import();
    view.init();
    view.importText().accept(file);
    assertEquals("", view.getProblem());
    assertEquals(2, clientRuns().size());
    finishAll();

    Simulation imported = null;
    for (Simulation run : clientRuns()) {
      if (run.getGemId() != original.getGemId()) {
        imported = run;
      }
    }
    assertEquals(original.getName(), imported.getName());
    assertEquals(file, exportOf(imported));
    assertEquals(results(original), results(imported));
  }

  @Test
  void aMinimalFileStartsARunWithTheDefaultsAndADrawnSeed() {
    startBackend();
    Import view = new Import();
    view.init();
    view.importText().accept("{\"simulationName\":\"small\",\"simulationSpeed\":100,\"allMachines\":true}");

    assertEquals("", view.getProblem());
    Simulation run = clientRuns().get(0);
    assertEquals(2, run.getConfig().getMaxRetriesPerPackage());
    assertEquals(0, run.getConfig().getErrorRecoveryTimeMs());
    assertEquals(1, run.getConfig().getRedPackagesCount());
    assertEquals(1, run.getConfig().getBluePackagesCount());
    assertTrue(run.getConfig().getRandomSeed() >= 1);
  }

  @Test
  void theExportIsEmptyUntilRunAndConfigurationHaveArrived() {
    RunExport export = new RunExport();
    assertEquals("", export.fileNameOf(null));
    assertEquals("", export.exportText(null, null));
  }

  @Test
  void aRefusedFileShowsWhyAndCreatesNothing() {
    startBackend();
    Import view = new Import();
    view.init();

    view.importText().accept("this is a text file");
    assertEquals("No run was started. The file does not hold a JSON object.", view.getProblem());
    view.importText().accept("{\"simulationName\":\"x\",\"allMachines\":true}");
    assertEquals("No run was started. simulationSpeed must be 1 or more.", view.getProblem());

    assertTrue(clientRuns().isEmpty());
    getBackend().activate();
    assertTrue(clientRuns().isEmpty());
  }
}
