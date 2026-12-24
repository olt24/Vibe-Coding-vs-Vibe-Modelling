package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Random;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The window of the run list: ordering, window sizes and ordering of loaded runs. */
class RunWindowTest extends FtdtMockTestSetup {

  RunWindowTest() {
    super(ClientSetup.of(0));
  }

  private static List<Long> ids(long... values) {
    List<Long> list = new ArrayList<Long>();
    for (long v : values) {
      list.add(v);
    }
    return list;
  }

  // ----------------------------------------------------------------- sorting

  @Test
  void sortsDescendingIntoANewList() {
    List<Long> input = ids(3, 11, 7, 1, 9);
    List<Long> sorted = RunWindow.sortDescending(input);
    assertEquals(ids(11, 9, 7, 3, 1), sorted);
    assertNotSame(input, sorted);
    assertEquals(ids(3, 11, 7, 1, 9), input, "the input is not changed");
  }

  @Test
  void sortsEmptyAndSingleLists() {
    assertTrue(RunWindow.sortDescending(null).isEmpty());
    assertTrue(RunWindow.sortDescending(new ArrayList<Long>()).isEmpty());
    assertEquals(ids(5), RunWindow.sortDescending(ids(5)));
  }

  @Test
  void sortsDuplicatesAndAlreadySortedLists() {
    assertEquals(ids(4, 4, 2, 2, 1), RunWindow.sortDescending(ids(2, 4, 1, 4, 2)));
    assertEquals(ids(9, 8, 7), RunWindow.sortDescending(ids(9, 8, 7)));
    assertEquals(ids(9, 8, 7), RunWindow.sortDescending(ids(7, 8, 9)));
  }

  @Test
  void sortsTwentyThousandLargeIdsCorrectlyAndFast() {
    Random random = new Random(7);
    List<Long> input = new ArrayList<Long>();
    for (int i = 0; i < 20_000; i++) {
      input.add(1_000_000L + (long) random.nextInt(5_000_000));
    }
    long start = System.nanoTime();
    List<Long> sorted = RunWindow.sortDescending(input);
    long ms = (System.nanoTime() - start) / 1_000_000;
    assertEquals(20_000, sorted.size());
    for (int i = 1; i < sorted.size(); i++) {
      assertTrue(sorted.get(i - 1) >= sorted.get(i), "position " + i);
    }
    assertTrue(ms < 1_000, "sorting 20,000 ids took " + ms + " ms");
  }

  // ----------------------------------------------------------------- window sizes

  @Test
  void theFirstPageAndShowMore() {
    List<Long> all = new ArrayList<Long>();
    for (long id = 120; id >= 1; id--) {
      all.add(id);
    }
    assertEquals(50, RunWindow.firstN(all, RunWindow.RUN_PAGE_SIZE).size());
    assertEquals(120L, (long) RunWindow.firstN(all, 50).get(0));
    assertEquals(71L, (long) RunWindow.firstN(all, 50).get(49));
    assertEquals(100, RunWindow.firstN(all, 2 * RunWindow.RUN_PAGE_SIZE).size());
    assertEquals(120, RunWindow.firstN(all, 3 * RunWindow.RUN_PAGE_SIZE).size(), "all of them");
    assertEquals(0, RunWindow.firstN(null, 50).size());
    assertEquals(0, RunWindow.firstN(all, 0).size());
  }

  @Test
  void showMoreIsOfferedUntilAllRunsAreShown() {
    assertTrue(RunWindow.hasMore(120, 50));
    assertTrue(RunWindow.hasMore(120, 100));
    assertFalse(RunWindow.hasMore(120, 120));
    assertFalse(RunWindow.hasMore(30, 30));
    assertFalse(RunWindow.hasMore(0, 0));
  }

  @Test
  void theWindowIsAFreshListEveryTime() {
    List<Long> all = ids(3, 2, 1);
    assertNotSame(RunWindow.firstN(all, 2), RunWindow.firstN(all, 2));
  }

  // ----------------------------------------------------------------- loaded runs

  @Test
  void loadedRunsAreOrderedLikeTheIdsAndMissingOnesAreSkipped() {
    getBackend().activate();
    List<SimulationRun> loaded = new ArrayList<SimulationRun>();
    List<Long> order = new ArrayList<Long>();
    for (int i = 0; i < 3; i++) {
      long id = RunStore.createRun(new ftdt.sim.RunParameters(0, 0, 5, 2, 1.0,
          Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0)), java.time.LocalDateTime.now());
      loaded.add(FtdtManager.simulationRunOpt(id).get());
      order.add(0, id); // newest first
    }
    order.add(999_999L); // an id that was not loaded
    List<SimulationRun> ordered = RunWindow.orderLike(loaded, order);
    assertEquals(3, ordered.size());
    assertTrue(ordered.get(0).getGemId() > ordered.get(1).getGemId());
    assertTrue(ordered.get(1).getGemId() > ordered.get(2).getGemId());
    assertEquals(0, RunWindow.orderLike(null, order).size());
  }

  private static final class RunStore {
    static long createRun(ftdt.sim.RunParameters p, java.time.LocalDateTime start) {
      return ftdt.sim.RunStore.createRun(p, start);
    }
  }
}
