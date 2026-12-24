package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationService;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The progress block: the run control status is set in the backend and read in the client. */
class RunProgressTest extends FtdtMockTestSetup {

  RunProgressTest() {
    super(ClientSetup.of(1));
  }

  private RunProgress openBlock() {
    getBackend().activate();
    FtdtManager.getSimulationService(); // the singleton exists in the backend
    getClients(0).activate();
    RunProgress block = new RunProgress();
    // the mock only gives a client its singleton while a dummy provider is set (see
    // SimulationPageTest); the client keeps it afterwards
    ftdt.MockSingletons.enable();
    try {
      block.init();
    } finally {
      ftdt.MockSingletons.disable();
    }
    return block;
  }

  private void setStatus(long elapsed, long total, int expected, int generated, int completed,
      int events) {
    getBackend().activate();
    SimulationService s = FtdtManager.getSimulationService();
    s.setRunActive(true);
    s.setElapsedSimSeconds(elapsed);
    s.setTotalSimSeconds(total);
    s.setExpectedPackages(expected);
    s.setGeneratedPackages(generated);
    s.setCompletedPackages(completed);
    s.setOverheatingEvents(events);
    getClients(0).activate();
  }

  private static int filled(RunProgress block) {
    int n = 0;
    for (String s : block.getBarSegments()) {
      if (block.isFilled(s)) {
        n++;
      }
    }
    return n;
  }

  @Test
  void showsZeroBeforeAnythingHappened() {
    RunProgress block = openBlock();
    assertEquals("Simulated time: 0 min 0 s of 0 min 0 s", block.getTimeText());
    assertEquals("Done: 0 %", block.getPercentText());
    assertEquals("Packages: 0 expected, 0 generated, 0 completed", block.getPackagesText());
    assertEquals("Overheating events: 0", block.getOverheatingText());
    assertEquals(0, filled(block));
    assertEquals(RunProgressRules.SEGMENTS, block.getBarSegments().size());
  }

  @Test
  void halfWayShowsFiftyPercentAndTheTimes() {
    RunProgress block = openBlock();
    setStatus(300, 600, 24, 12, 10, 2);
    assertEquals("Simulated time: 5 min 0 s of 10 min 0 s", block.getTimeText());
    assertEquals("Done: 50 %", block.getPercentText());
    assertEquals(50, block.getPercent());
    assertEquals("Packages: 24 expected, 12 generated, 10 completed", block.getPackagesText());
    assertEquals("Overheating events: 2", block.getOverheatingText());
    assertEquals(25, filled(block));
  }

  @Test
  void theBarGrowsWithTheRun() {
    RunProgress block = openBlock();
    int previous = -1;
    for (long elapsed = 0; elapsed <= 600; elapsed += 50) {
      setStatus(elapsed, 600, 24, 0, 0, 0);
      int now = filled(block);
      assertTrue(now >= previous, "the bar never shrinks");
      previous = now;
    }
    assertEquals(50, previous, "full at the end");
    setStatus(150, 600, 24, 0, 0, 0);
    assertEquals(12, filled(block), "25 % is 12 filled segments");
    setStatus(450, 600, 24, 0, 0, 0);
    assertEquals(37, filled(block), "75 % is 37 filled segments");
  }

  @Test
  void thePercentageIsRoundedDown() {
    RunProgress block = openBlock();
    setStatus(2, 3, 1, 1, 0, 0);
    assertEquals("Done: 66 %", block.getPercentText());
  }

  @Test
  void everyCallBuildsAFreshBarList() {
    RunProgress block = openBlock();
    setStatus(300, 600, 24, 12, 10, 2);
    assertTrue(block.getBarSegments() != block.getBarSegments(), "never the same list object");
  }

  @Test
  void followsLaterChangesWithoutANewBlock() {
    RunProgress block = openBlock();
    setStatus(60, 600, 24, 3, 1, 0);
    assertEquals("Done: 10 %", block.getPercentText());
    setStatus(360, 600, 24, 15, 12, 4);
    assertEquals("Done: 60 %", block.getPercentText());
    assertEquals("Overheating events: 4", block.getOverheatingText());
  }

  @Test
  void aBlockWithoutTheSingletonShowsZeros() {
    getClients(0).activate();
    RunProgress block = new RunProgress(); // not initialised: no singleton
    assertEquals("Done: 0 %", block.getPercentText());
    assertEquals("Overheating events: 0", block.getOverheatingText());
    assertEquals("Packages: 0 expected, 0 generated, 0 completed", block.getPackagesText());
  }
}
