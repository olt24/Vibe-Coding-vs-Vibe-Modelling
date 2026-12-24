package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.MachineState;
import ftdt.SimulatedActivitySample;
import ftdt.SimulatedTwin;
import ftdt.sim.MachineModel;
import ftdt.sim.RunClock;
import ftdt.sim.SharedRandom;
import ftdt.sim.TwinSnapshot;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** MON-5: six simulated twins updated by the runner, their samples, reset at each run start. */
class TwinMirrorTest extends FtdtMockTestSetup {

  static final class TestClock implements RunClock {
    private long now = 5_000_000L;

    @Override
    public long nowMillis() {
      return now;
    }

    void advance(long millis) {
      now += millis;
    }
  }

  private final TestClock clock = new TestClock();
  private SingletonRunStatusSink sink;
  private RunController controller;

  TwinMirrorTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void setUp() {
    getBackend().activate();
    sink = new SingletonRunStatusSink();
    controller = new RunController(clock, false, sink, () -> new SharedRandom(1));
  }

  @AfterEach
  void tearDown() {
    controller.shutdown();
  }

  private static List<Double> ones() {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  private void run(long realMillis) {
    for (long done = 0; done < realMillis; done += 250) {
      clock.advance(250);
      controller.tick();
    }
  }

  private static Map<String, SimulatedTwin> twins() {
    Map<String, SimulatedTwin> map = new HashMap<>();
    for (Long id : FtdtManager.getSimulatedTwinList().getIDs()) {
      SimulatedTwin twin = FtdtManager.getSimulatedTwinSure(id);
      map.put(twin.getMachineName(), twin);
    }
    return map;
  }

  private static List<SimulatedActivitySample> samples(String machine) {
    List<SimulatedActivitySample> list = new ArrayList<>();
    for (Long id : FtdtManager.getSimulatedActivitySampleList().getIDs()) {
      SimulatedActivitySample sample = FtdtManager.getSimulatedActivitySampleSure(id);
      if (machine.equals(sample.getMachineName())) {
        list.add(sample);
      }
    }
    return list;
  }

  @Test
  void startUpCreatesOneIdleTwinPerMachineAndIsRepeatable() {
    sink.initTwins();
    sink.initTwins();
    new SingletonRunStatusSink().initTwins();
    Map<String, SimulatedTwin> twins = twins();
    assertEquals(MachineModel.machineCount(), twins.size());
    for (String name : MachineModel.machineNames()) {
      SimulatedTwin twin = twins.get(name);
      assertEquals(MachineState.IDLE, twin.getState());
      assertEquals(0, twin.getHeatLevel());
      assertEquals(0, twin.getOverheatingCounter());
    }
  }

  @Test
  void theRunnerUpdatesTheTwinsAndWritesSamples() {
    sink.initTwins();
    assertEquals(null, controller.start(0, 2, 30, 60, 1.0, ones()));
    run(20_000);
    Map<String, SimulatedTwin> twins = twins();
    for (String name : MachineModel.machineNames()) {
      assertTrue(!twins.get(name).getStateName().isEmpty(), name + " has a state name");
      List<SimulatedActivitySample> own = samples(name);
      assertTrue(own.size() >= 15 && own.size() <= 25, name + " samples " + own.size());
    }
    assertEquals(MachineModel.machineCount(), twins().size(), "no twin is created twice");
  }

  @Test
  void atMost60SamplesRemainPerMachine() {
    sink.initTwins();
    assertEquals(null, controller.start(0, 2, 30, 60, 1.0, ones()));
    run(100_000); // about 100 samples written per machine
    for (String name : MachineModel.machineNames()) {
      assertEquals(60, samples(name).size(), name);
    }
  }

  @Test
  void theHeatAndTheCounterReachTheTwinAndTheNextRunResetsEverything() {
    sink.initTwins();
    assertEquals(null, controller.start(0, 6, 0, 60, 1.0, ones()));
    run(360_000);
    boolean heated = false;
    for (SimulatedTwin twin : twins().values()) {
      heated |= twin.getOverheatingCounter() > 0;
      assertEquals(TwinSnapshot.overloadPercent(twin.getHeatLevel()), twin.getOverloadPercent());
    }
    assertTrue(heated, "some machine overheated in six hours");
    assertEquals(null, controller.start(0, 2, 30, 60, 1.0, ones()));
    for (SimulatedTwin twin : twins().values()) {
      assertEquals(0, twin.getOverheatingCounter());
      assertEquals(0, twin.getHeatLevel());
    }
    for (String name : MachineModel.machineNames()) {
      assertTrue(samples(name).size() <= 1, "samples of the earlier run are gone");
    }
  }
}
