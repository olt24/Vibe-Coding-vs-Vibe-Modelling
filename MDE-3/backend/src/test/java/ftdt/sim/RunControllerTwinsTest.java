package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.MachineData;
import ftdt.MachineState;
import ftdt.SimulatedSample;
import ftdt.SimulatedTwin;
import ftdt.ingest.LiveTwinInitializer;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** Run control drives the simulated twin mirror (SRS MON-5) with a fake clock. */
class RunControllerTwinsTest extends FtdtMockTestSetup {

  private final RunControllerTest.FakeClock clock = new RunControllerTest.FakeClock();
  private final RunControllerTest.RecordingSink sink = new RunControllerTest.RecordingSink();

  RunControllerTwinsTest() {
    super(ClientSetup.of(0));
  }

  /** Records the calls so that the order and the number of syncs can be checked. */
  static final class RecordingTwinMirror implements TwinMirror {
    final List<String> calls = new ArrayList<>();
    final List<Long> syncTimes = new ArrayList<>();

    @Override
    public void reset() {
      calls.add("reset");
    }

    @Override
    public void sync(TwinSource source, long nowRealMs) {
      calls.add("sync");
      syncTimes.add(nowRealMs);
    }

    int count(String call) {
      int n = 0;
      for (String c : calls) {
        if (c.equals(call)) {
          n++;
        }
      }
      return n;
    }
  }

  private RunController controller(TwinMirror twins) {
    return new RunController(clock, sink, RunPersistence.STORE, new SimPackageMirror(), twins);
  }

  private static Map<String, SimulatedTwin> twins() {
    Map<String, SimulatedTwin> map = new HashMap<>();
    for (SimulatedTwin t : FtdtManager.getSimulatedTwinList()) {
      map.put(t.getMachineName(), t);
    }
    return map;
  }

  private void runToEnd(RunController c, long limitMs) {
    long spent = 0;
    while (c.isActive() && spent < limitMs) {
      clock.advance(50);
      spent += 50;
      c.tick();
    }
  }

  // ----------------------------------------------------------------- order of calls

  @Test
  void resetAndFirstSyncAtStartThenSyncsWithTheStatusStepAndAFinalOne() {
    getBackend().activate();
    RecordingTwinMirror mirror = new RecordingTwinMirror();
    RunController c = controller(mirror);
    assertTrue(c.start(RunControllerTest.params(10, 20, 3.0)));
    assertEquals(Arrays.asList("reset", "sync"), mirror.calls);
    for (int i = 0; i < 20; i++) { // one second of real time in 50 ms ticks
      clock.advance(50);
      c.tick();
    }
    assertEquals(1 + 4, mirror.count("sync"), "one sync per 250 ms status step");
    assertEquals(1, mirror.count("reset"));
    c.stop();
    assertEquals(1 + 4 + 1, mirror.count("sync"), "and a final one when the run ends");
    assertEquals(clock.nowMs(), (long) mirror.syncTimes.get(mirror.syncTimes.size() - 1),
        "the real time of the clock is passed on");
  }

  @Test
  void aResetOfTheRunControlResetsTheTwins() {
    getBackend().activate();
    RecordingTwinMirror mirror = new RecordingTwinMirror();
    controller(mirror).reset();
    assertEquals(Arrays.asList("reset"), mirror.calls);
  }

  // ----------------------------------------------------------------- real mirror

  @Test
  void theTwinsExistFromTheStartAndFollowTheRun() {
    getBackend().activate();
    RunController c = controller(new SimulatedTwinMirror());
    assertTrue(c.start(RunControllerTest.params(10, 20, 3.0)));
    assertEquals(6, twins().size());
    assertEquals(MachineState.RUNNING, twins().get("SortingLine01").getState());
    assertEquals("Running", twins().get("SortingLine01").getStateName());
    assertEquals(MachineState.IDLE, twins().get("VacuumGripper02").getState());

    clock.advance(500); // 10 simulated seconds: sorting line done, VacuumGripper02 moving
    c.tick();
    clock.advance(250);
    c.tick();
    assertEquals(MachineState.IDLE, twins().get("SortingLine01").getState());
    assertEquals(MachineState.RUNNING, twins().get("VacuumGripper02").getState());
    assertEquals("P1toP2", twins().get("VacuumGripper02").getStateName());
  }

  @Test
  void aRunWithOverheatingShowsEventsInTheTwins() {
    getBackend().activate();
    RunController c = controller(new SimulatedTwinMirror());
    c.start(RunControllerTest.params(60, 500, 1.5)); // AC-4: two events at VacuumGripper01
    runToEnd(c, 60_000);
    assertFalse(c.isActive());
    assertEquals(2, twins().get("VacuumGripper01").getOverheatingCounter());
    assertEquals(0, twins().get("SortingLine01").getOverheatingCounter());
  }

  @Test
  void aNewRunResetsTheTwinsAndRemovesTheOldSamples() {
    getBackend().activate();
    RunController c = controller(new SimulatedTwinMirror());
    c.start(RunControllerTest.params(60, 500, 1.5));
    runToEnd(c, 60_000);
    assertEquals(2, twins().get("VacuumGripper01").getOverheatingCounter());
    int oldSamples = FtdtManager.getSimulatedSampleList().size();
    assertTrue(oldSamples > 0);

    assertTrue(c.start(RunControllerTest.params(10, 20, 3.0)));
    assertEquals(6, twins().size(), "the same six twins");
    for (SimulatedTwin t : twins().values()) {
      assertEquals(0, t.getOverheatingCounter(), t.getMachineName());
      assertEquals(0, t.getHeatLevel(), t.getMachineName());
      assertEquals(0, t.getOverloadPercent(), t.getMachineName());
    }
    assertEquals(6, FtdtManager.getSimulatedSampleList().size(),
        "only the first sample of the new run per machine");
  }

  @Test
  void samplesAreWrittenOncePerSecondOfRealTimeAndBoundedTo60() {
    getBackend().activate();
    RunController c = controller(new SimulatedTwinMirror());
    c.start(RunControllerTest.params(120, 20, 3.0)); // 6 minutes of real time
    int seconds = 75;
    for (int i = 0; i < seconds * 20; i++) { // 75 s of real time in 50 ms ticks
      clock.advance(50);
      c.tick();
    }
    int perMachine = 0;
    for (SimulatedSample s : FtdtManager.getSimulatedSampleList()) {
      if (s.getMachineName().equals("HighBay01")) {
        perMachine++;
      }
    }
    assertEquals(60, perMachine, "the newest 60 of about 75");
  }

  // ----------------------------------------------------------------- live data stays untouched

  @Test
  void theLiveTwinsAndTheLiveSamplesAreNotTouched() {
    getBackend().activate();
    LiveTwinInitializer.ensureTwins();
    List<String> before = new ArrayList<>();
    collectLive(before);
    int liveSamples = FtdtManager.getActivitySampleList().size();

    RunController c = controller(new SimulatedTwinMirror());
    c.start(RunControllerTest.params(60, 500, 1.5));
    runToEnd(c, 60_000);

    List<String> after = new ArrayList<>();
    collectLive(after);
    assertEquals(before, after);
    assertEquals(liveSamples, FtdtManager.getActivitySampleList().size());
  }

  private static void collectLive(List<String> out) {
    List<MachineData> all = new ArrayList<>();
    all.addAll(FtdtManager.getSortingLineTwinList());
    all.addAll(FtdtManager.getVacuumGripperTwinList());
    all.addAll(FtdtManager.getConveyorBeltTwinList());
    all.addAll(FtdtManager.getMultiProcessingTwinList());
    all.addAll(FtdtManager.getHighBayTwinList());
    for (MachineData d : all) {
      out.add(d.getGemId() + " " + d.getMachineName() + " " + d.getState() + " "
          + d.getTimestamp());
    }
  }

  // ----------------------------------------------------------------- failures

  @Test
  void aFailingTwinMirrorDoesNotStopTheRunOrTheStatus() {
    getBackend().activate();
    TwinMirror failing = new TwinMirror() {
      @Override
      public void reset() {
        throw new IllegalStateException("twins down");
      }

      @Override
      public void sync(TwinSource source, long nowRealMs) {
        throw new IllegalStateException("twins down");
      }
    };
    RunController c = controller(failing);
    assertTrue(c.start(RunControllerTest.params(5, 500, 5.0)), "the start still works");
    runToEnd(c, 10_000);
    assertFalse(c.isActive(), "the run still ends");
    assertEquals(1, c.status().generatedPackages);
    long id = c.status().lastEndedRunId;
    assertFalse(FtdtManager.simulationRunOpt(id).get().isRunning(), "and its results are stored");
  }
}
