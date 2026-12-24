package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The pacing of a run against a fake clock, AC-7 and AC-8; no threads and no sleeping. */
class RunSessionTest {

  private static List<Double> ones() {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  private static RunParameters params(int days, int hours, int minutes, int s, double g) {
    return new RunParameters(days, hours, minutes, s, g, ones());
  }

  private static RunSession session(RunParameters p, FakeRunClock clock) {
    return new RunSession(p, clock, new SharedRandom(1));
  }

  /** Ticks every 50 ms of fake real time until the run reaches T. */
  private static RunSession runToTheEnd(RunParameters p) {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(p, clock);
    int guard = 0;
    while (!s.tick()) {
      clock.advance(50);
      assertTrue(++guard < 10_000_000, "the run does not end");
    }
    s.finish();
    return s;
  }

  // --- pacing -----------------------------------------------------------------------------------

  @Test
  void simulatedTimeIsRealTimeTimesTheSpeedMultiplier() {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(params(0, 0, 10, 20, 3.0), clock);
    assertEquals(0L, s.getSimulatedMs());
    clock.advance(15_000);
    assertEquals(300_000L, s.getSimulatedMs()); // 15 s at s = 20 are 5 minutes
    assertFalse(s.tick());
    assertEquals(300_000L, s.getEngine().getTimeMs());
  }

  @Test
  void theSimulatedTimeStartsAtZeroAndIsCappedAtT() {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(params(0, 0, 10, 20, 3.0), clock);
    clock.advance(1_000_000); // far more than the 30 s that T = 10 minutes needs at s = 20
    assertEquals(600_000L, s.getSimulatedMs());
    assertTrue(s.tick());
    assertEquals(600_000L, s.getEngine().getTimeMs());
  }

  @Test
  void tickReportsTheEndExactlyWhenTIsReached() {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(params(0, 0, 10, 20, 3.0), clock);
    clock.advance(29_999);
    assertFalse(s.tick());
    clock.advance(1);
    assertTrue(s.tick());
  }

  @Test
  void aClockThatGoesBackwardsDoesNotMoveTheSimulation() {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(params(0, 0, 10, 20, 3.0), clock);
    clock.advance(10_000);
    s.tick();
    long reached = s.getEngine().getTimeMs();
    clock.advance(-5_000);
    s.tick();
    assertEquals(reached, s.getEngine().getTimeMs());
  }

  @Test
  void stoppingEndsTheRunAtTheSimulatedTimeOfThatMoment() {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(params(0, 1, 0, 10, 1.0), clock);
    clock.advance(7_500);
    s.stopNow();
    assertTrue(s.isFinished());
    assertEquals(75_000L, s.getEngine().getTimeMs());
    assertEquals(7_500L, s.getRealDurationMs());
    clock.advance(60_000);
    assertTrue(s.tick());
    assertEquals(75_000L, s.getEngine().getTimeMs()); // nothing changes after the end
    assertEquals(7_500L, s.getRealDurationMs());
  }

  @Test
  void theRealDurationGrowsWhileTheRunGoes() {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(params(0, 1, 0, 10, 1.0), clock);
    clock.advance(1_234);
    assertEquals(1_234L, s.getRealDurationMs());
  }

  // --- AC-7 and AC-8 ----------------------------------------------------------------------------

  @Test
  void ac7StoppedAfterFifteenSecondsAtSpeedTwenty() {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(params(0, 0, 10, 20, 3.0), clock);
    clock.advance(15_000);
    s.stopNow();
    RunResults r = s.results();
    assertEquals(2, r.getGeneratedPackages());
    assertEquals(1, r.getCompletedPackages());
    assertEquals(4, r.getExpectedPackages()); // T stays the configured 10 minutes
    assertEquals(20.26, r.getTotalEnergy(), 20.26 * 0.05);
  }

  @Test
  void ac8TheSameRunAtSpeed10AndAtSpeed500GivesTheSameNumbers() {
    RunResults slow = runToTheEnd(params(0, 2, 30, 10, 1.0)).results(); // T = 150 minutes
    RunResults fast = runToTheEnd(params(0, 2, 30, 500, 1.0)).results();
    assertEquals(slow.getGeneratedPackages(), fast.getGeneratedPackages(),
        Math.max(1.0, slow.getGeneratedPackages() * 0.05));
    assertEquals(slow.getTotalEnergy(), fast.getTotalEnergy(), slow.getTotalEnergy() * 0.05);
    // the model does not depend on the pacing at all: the numbers are identical
    assertEquals(slow.getGeneratedPackages(), fast.getGeneratedPackages());
    assertEquals(slow.getTotalEnergy(), fast.getTotalEnergy(), 0.0);
    assertEquals(86, fast.getGeneratedPackages());
  }

  // --- progress and events ------------------------------------------------------------------------

  @Test
  void theProgressShowsTheElapsedAndTotalSecondsAndTheLiveStatistics() {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(params(0, 0, 10, 20, 3.0), clock);
    RunProgress start = s.progress();
    assertEquals(0L, start.getElapsedSimSeconds());
    assertEquals(600L, start.getTotalSimSeconds());
    assertEquals(0, start.getGeneratedPackages());
    clock.advance(10_000); // 200 s simulated
    s.tick();
    RunProgress p = s.progress();
    assertEquals(200L, p.getElapsedSimSeconds());
    assertEquals(4, p.getExpectedPackages());
    assertEquals(2, p.getGeneratedPackages());
    assertEquals(1, p.getCompletedPackages());
    assertEquals(2, p.getPackagesRed() + p.getPackagesBlue() + p.getPackagesWhite());
    assertEquals(173.28, p.getAverageLeadTimeSeconds(), 1e-9);
    assertEquals(0, p.getOverheatingEvents());
  }

  @Test
  void overheatingEventsAreReportedOnlyOnce() {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(params(0, 1, 0, 500, 1.5), clock); // AC-4: two events
    List<OverheatingEvent> all = new ArrayList<>();
    int guard = 0;
    while (!s.tick()) {
      all.addAll(s.newOverheatingEvents());
      clock.advance(50);
      assertTrue(++guard < 100_000);
    }
    all.addAll(s.newOverheatingEvents());
    assertEquals(2, all.size());
    assertEquals("VacuumGripper01", all.get(0).getMachineName());
    assertTrue(s.newOverheatingEvents().isEmpty());
    assertEquals(2, s.progress().getOverheatingEvents());
  }

  @Test
  void aSessionNeedsItsParts() {
    assertThrows(IllegalArgumentException.class,
        () -> new RunSession(null, new FakeRunClock(), new SharedRandom(1)));
    assertThrows(IllegalArgumentException.class,
        () -> new RunSession(params(0, 1, 0, 2, 1.0), null, new SharedRandom(1)));
    assertThrows(IllegalArgumentException.class,
        () -> new RunSession(params(0, 1, 0, 2, 1.0), new FakeRunClock(), null));
  }
}
