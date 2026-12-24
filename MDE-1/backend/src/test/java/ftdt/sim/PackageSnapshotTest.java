package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The snapshots of the engine's packages for the tracking view (SRS SIM-8). */
class PackageSnapshotTest {

  private static List<Double> ones() {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  private static RunSession session(int hours, int minutes, FakeRunClock clock) {
    return new RunSession(new RunParameters(0, hours, minutes, 60, 1.0, ones()), clock,
        new SharedRandom(1));
  }

  private static void runSeconds(RunSession s, FakeRunClock clock, int seconds) {
    for (int i = 0; i < seconds * 4; i++) {
      clock.advance(250);
      s.tick();
    }
  }

  @Test
  void snapshotsAreOrderedByIdAndLimitedToMaxPackets() {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(6, 0, clock);
    runSeconds(s, clock, 360);
    int generated = s.getEngine().getGeneratedPackages();
    assertTrue(generated > SimConstants.MAX_PACKETS, "generated " + generated);
    List<PackageSnapshot> snapshots = s.packageSnapshots();
    assertEquals(SimConstants.MAX_PACKETS, snapshots.size());
    assertEquals(generated - SimConstants.MAX_PACKETS, snapshots.get(0).getPackageId());
    assertEquals(generated - 1, snapshots.get(snapshots.size() - 1).getPackageId());
    for (int i = 1; i < snapshots.size(); i++) {
      assertEquals(snapshots.get(i - 1).getPackageId() + 1, snapshots.get(i).getPackageId());
    }
  }

  @Test
  void progressIsTransfersOverSixAndCompletedIs100AtTheHighBay() {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(2, 30, clock);
    runSeconds(s, clock, 100);
    List<LinePackage> engine = s.getEngine().getPackages();
    List<PackageSnapshot> snapshots = s.packageSnapshots();
    boolean sawCompleted = false;
    boolean sawTravelling = false;
    for (PackageSnapshot snapshot : snapshots) {
      LinePackage p = engine.get((int) snapshot.getPackageId());
      assertEquals(p.getColour(), snapshot.getColour());
      assertNotNull(snapshot.getMachineName());
      if (p.isCompleted()) {
        sawCompleted = true;
        assertEquals(100, snapshot.getProgressPercent());
        assertEquals("HighBay01", snapshot.getMachineName());
        assertTrue(snapshot.isCompleted());
      } else {
        sawTravelling = true;
        assertEquals(p.getTransfers() * 100 / 6, snapshot.getProgressPercent());
        assertFalse(snapshot.isCompleted());
        assertTrue(snapshot.getProgressPercent() <= 100);
      }
    }
    assertTrue(sawCompleted && sawTravelling, "completed " + sawCompleted + " travelling " + sawTravelling);
  }

  @Test
  void aRunWithoutPackagesHasNoSnapshots() {
    FakeRunClock clock = new FakeRunClock();
    RunSession s = session(0, 1, clock);
    assertTrue(s.packageSnapshots().isEmpty());
  }
}
