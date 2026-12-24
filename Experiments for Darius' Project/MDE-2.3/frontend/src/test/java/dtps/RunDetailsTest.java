package dtps;

import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.simulation.RunDetails;
import gui.simulation.SimulationOverview;
import gui.simulation.SlotDetails;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class RunDetailsTest extends DtpsMockTestSetup {

  private RunHarness harness;

  RunDetailsTest() {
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

  private static RunDetails open(Simulation run) {
    RunDetails details = new RunDetails();
    details.setRun(run);
    details.setClosed(event -> {
    });
    details.init();
    return details;
  }

  private static SlotDetails open(SimMachine slot) {
    SlotDetails details = new SlotDetails();
    details.setSlot(slot);
    details.init();
    return details;
  }

  private static Simulation only() {
    List<Simulation> all = RunHarness.simulations();
    assertEquals(1, all.size());
    return all.get(0);
  }

  private static List<String> slotRows(RunDetails details) {
    return details.getSlots(details.getRun()).stream().map(slot -> {
      SlotDetails row = open(slot);
      return row.getSlotKey(slot) + ", " + row.getProcessedText(slot) + ", " + row.getStateText(slot);
    }).toList();
  }

  @Test
  void showsAFinishedRunWithItsSixSlotsAndCollapsedLogs() {
    RunHarness h = harness();
    h.start(new RunHarness.Start());
    h.finish();
    Simulation run = only();

    RunDetails details = open(run);

    assertEquals("Simulation ID: " + run.getGemId(), details.getIdText(run));
    assertEquals("completed in " + run.getDuration() + " s", details.getSummary(run));
    assertEquals("Mode: full", details.getModeText(run));
    assertFalse(details.isRunning(run));
    assertEquals(List.of("sortingLine, 2 of 2 workpieces, FINALIZING",
        "vacuumGripper-1, 2 of 2 workpieces, FINALIZING", "conveyorBelt, 2 of 2 workpieces, FINALIZING",
        "vacuumGripper-2, 2 of 2 workpieces, FINALIZING", "multiProcessing, 2 of 2 workpieces, FINALIZING",
        "highBay, 2 of 2 workpieces, FINALIZING"), slotRows(details));

    SimMachine first = details.getSlots(run).get(0);
    SlotDetails slot = open(first);
    assertFalse(slot.isLogShown(slot.isLogOpen()));
    assertEquals("Show log", slot.getLogToggleLabel(slot.isLogOpen()));
    slot.toggleLog().accept(null);
    assertTrue(slot.isLogShown(slot.isLogOpen()));
    assertEquals("Hide log", slot.getLogToggleLabel(slot.isLogOpen()));
    assertEquals(first.getActionLog(), slot.getLogText(first));
    assertFalse(first.getActionLog().isEmpty());
  }

  @Test
  void showsWhyARunFailedAndWhichSlotsNeverStarted() {
    RunHarness h = harness();
    h.start(new RunHarness.Start().errors(100, 100, 0).workpieces(1, 0));
    h.finish();
    Simulation run = only();

    RunDetails details = open(run);

    assertEquals("failed after " + run.getDuration() + " s: " + run.getFailureReason(), details.getSummary(run));
    assertTrue(run.getFailureReason().startsWith("sortingLine: "));
    List<String> rows = slotRows(details);
    assertEquals("sortingLine, 0 of 1 workpieces, ERROR", rows.get(0));
    assertEquals("highBay, 0 of 1 workpieces, INIT", rows.get(5));
    SimMachine last = details.getSlots(run).get(5);
    assertEquals("No log lines yet", open(last).getLogText(last));
  }

  @Test
  void stopsARunningRunAndSaysThatItWasStopped() {
    RunHarness h = harness();
    h.start(new RunHarness.Start().speed(1).workpieces(50, 50));
    h.writeFor(1_200);
    Simulation run = only();
    RunDetails details = open(run);
    assertTrue(details.isRunning(run));
    assertEquals("running for " + run.getDuration() + " s", details.getSummary(run));
    assertTrue(run.getDuration() >= 1);

    details.stop(run).accept(null);
    h.finish();

    assertFalse(details.isRunning(run));
    assertEquals("stopped by user after " + run.getDuration() + " s", details.getSummary(run));
  }

  @Test
  void restartsAnEndedRunAndCloses() {
    RunHarness h = harness();
    h.start(new RunHarness.Start().partial("highBay,sortingLine"));
    h.finish();
    Simulation old = only();
    RunDetails details = open(old);
    assertEquals("Mode: partial", details.getModeText(old));

    List<String> closings = new ArrayList<>();
    details.setClosed(event -> closings.add("closed"));
    details.restart(old).accept(null);
    h.finish();

    assertEquals(List.of("closed"), closings);
    details.close().accept(null);
    assertEquals(2, closings.size());
    List<Simulation> runs = RunHarness.simulations();
    assertEquals(2, runs.size());
    assertEquals(old.getName(), runs.get(1).getName());
    assertEquals(old.getConfig().getRandomSeed(), runs.get(1).getConfig().getRandomSeed());
    assertEquals(SimulationState.FINISHED, runs.get(0).getState());
  }

  @Test
  void opensTheDetailsOfTheChosenRunFromTheList() {
    RunHarness h = harness();
    h.start(new RunHarness.Start());
    h.start(new RunHarness.Start().partial("sortingLine"));
    h.finish();
    SimulationOverview page = new SimulationOverview();
    page.init();
    assertFalse(page.isDetailsOpen());
    assertTrue(page.getSelectedRuns(page.getSimulations(), page.getSelectedId()).isEmpty());

    Simulation partial = RunHarness.simulations().get(1);
    page.openDetails(partial).accept(null);

    assertTrue(page.isDetailsOpen());
    assertEquals(List.of(partial.getGemId()),
        page.getSelectedRuns(page.getSimulations(), page.getSelectedId()).stream().map(Simulation::getGemId).toList());

    page.closeDetails().accept(null);
    assertFalse(page.isDetailsOpen());
  }
}
