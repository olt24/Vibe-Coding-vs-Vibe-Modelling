package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.sim.RunParameters;
import ftdt.sim.RunStore;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The run list (SRS ANA-1, PER-5): order, summaries, paging and loading only the window. */
class RunListTest extends FtdtMockTestSetup {

  RunListTest() {
    super(ClientSetup.of(1));
  }

  private static List<Double> ones() {
    return Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
  }

  /** Stores a run in the backend; returns its id. */
  private long store(int speed, double interval, List<Double> multipliers, int minute) {
    getBackend().activate();
    long id = RunStore.createRun(new RunParameters(0, 0, 10, speed, interval, multipliers),
        LocalDateTime.of(2026, 3, 1, 12, minute % 60, 0));
    getClients(0).activate();
    return id;
  }

  private RunList openPage() {
    getBackend().activate();
    FtdtManager.getSimulationService();
    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();
    RunList page = new RunList();
    page.init();
    return page;
  }

  // ----------------------------------------------------------------- order and summary

  @Test
  void threeRunsAreListedNewestFirst() {
    long a = store(2, 1.0, ones(), 1);
    long b = store(20, 1.5, Arrays.asList(1.0, 1.0, 1.0, 2.0, 1.0, 1.0), 2);
    long c = store(5, 3.0, Arrays.asList(0.5, 1.0, 1.0, 1.0, 1.0, 1.0), 3);
    RunList page = openPage();
    List<SimulationRun> rows = page.getRows();
    assertEquals(3, rows.size());
    assertEquals(c, (long) rows.get(0).getGemId());
    assertEquals(b, (long) rows.get(1).getGemId());
    assertEquals(a, (long) rows.get(2).getGemId());
    assertTrue(page.hasRows());
    assertFalse(page.hasMore());
    assertEquals("Showing 3 of 3 runs", page.getCountText());
  }

  @Test
  void theSummaryShowsSpeedIntervalAndTheNumberOfChangedMachines() {
    store(2, 1.0, ones(), 1);
    store(20, 1.5, Arrays.asList(1.0, 1.0, 1.0, 2.0, 1.0, 1.0), 2);
    RunList page = openPage();
    List<SimulationRun> rows = page.getRows();
    assertEquals("s = 20, g = 1.5, 1 machines with m ≠ 1.0", page.getSummaryOf(rows.get(0)));
    assertEquals("s = 2, g = 1.0, 0 machines with m ≠ 1.0", page.getSummaryOf(rows.get(1)));
  }

  @Test
  void aRowShowsNameStartDurationAndTheRouteToItsView() {
    long id = store(2, 1.0, ones(), 7);
    getBackend().activate();
    FtdtManager.simulationRunOpt(id).get().setDuration(336_000L);
    getClients(0).activate();
    RunList page = openPage();
    SimulationRun r = page.getRows().get(0);
    assertEquals("Run 2026-03-01 12:07:00", page.getNameOf(r));
    assertEquals("5 min 36 s", page.getDurationOf(r));
    assertTrue(page.getStartOf(r).startsWith("2026-03-01 "), page.getStartOf(r));
    assertEquals("/gui/RunView/" + id, page.getRunRoute(r));
  }

  @Test
  void clickingARowNavigatesToTheViewOfThatRun() {
    store(2, 1.0, ones(), 1);
    long second = store(3, 1.0, ones(), 2);
    RunList page = openPage();
    assertEquals("", page.getLastRoute());
    page.openRun(page.getRows().get(0)).accept(null);
    assertEquals("/gui/RunView/" + second, page.getLastRoute());
  }

  @Test
  void withoutRunsTheListShowsAHint() {
    RunList page = openPage();
    assertFalse(page.hasRows());
    assertFalse(page.hasMore());
    assertEquals("No runs are stored yet.", page.getEmptyText());
    assertEquals("Showing 0 of 0 runs", page.getCountText());
  }

  // ----------------------------------------------------------------- paging

  @Test
  void aHundredAndTwentyRunsShowFiftyAtATimeAndLoadOnlyTheWindow() {
    List<Long> ids = new ArrayList<Long>();
    for (int i = 0; i < 120; i++) {
      ids.add(store(2, 1.0, ones(), i));
    }
    RunList page = openPage();

    assertEquals(50, page.getRows().size(), "the first page");
    assertTrue(page.hasMore());
    assertEquals("Showing 50 of 120 runs", page.getCountText());
    assertEquals((long) ids.get(119), (long) page.getRows().get(0).getGemId(), "newest on top");
    assertEquals((long) ids.get(70), (long) page.getRows().get(49).getGemId());
    // only the shown runs were loaded into the client, not all 120
    getClients(0).activate();
    assertTrue(FtdtManager.isLoadedSimulationRun(ids.get(119)));
    assertTrue(FtdtManager.isLoadedSimulationRun(ids.get(70)));
    assertFalse(FtdtManager.isLoadedSimulationRun(ids.get(69)), "outside the window");
    assertFalse(FtdtManager.isLoadedSimulationRun(ids.get(0)), "outside the window");

    page.showMore().accept(null);
    assertEquals(100, page.getRows().size());
    assertTrue(page.hasMore());
    assertEquals("Showing 100 of 120 runs", page.getCountText());
    assertEquals((long) ids.get(119), (long) page.getRows().get(0).getGemId());
    assertEquals((long) ids.get(20), (long) page.getRows().get(99).getGemId());
    assertFalse(FtdtManager.isLoadedSimulationRun(ids.get(19)));

    page.showMore().accept(null);
    assertEquals(120, page.getRows().size(), "all of them");
    assertFalse(page.hasMore(), "no more to show");
    assertEquals((long) ids.get(0), (long) page.getRows().get(119).getGemId());
  }

  @Test
  void exactlyFiftyRunsOfferNoShowMore() {
    for (int i = 0; i < 50; i++) {
      store(2, 1.0, ones(), i);
    }
    RunList page = openPage();
    assertEquals(50, page.getRows().size());
    assertFalse(page.hasMore());
  }

  @Test
  void rowsAreAFreshListAndTheOrderIsNeverChangedInPlace() {
    store(2, 1.0, ones(), 1);
    store(2, 1.0, ones(), 2);
    RunList page = openPage();
    assertNotNull(page.getRows());
    assertTrue(page.getRows() != page.getRows());
  }

  @Test
  void aRunCreatedWhileThePageIsOpenIsNotShownUntilTheNextLoad() {
    store(2, 1.0, ones(), 1);
    RunList page = openPage();
    assertEquals(1, page.getRows().size());
    long later = store(2, 1.0, ones(), 2); // no summary prepared for it yet
    assertEquals(1, page.getRows().size());
    page.loadWindow();
    assertEquals(2, page.getRows().size());
    assertEquals(later, (long) page.getRows().get(0).getGemId());
  }
}
