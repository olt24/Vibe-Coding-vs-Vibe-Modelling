package gui;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;
import umlp.backendrte.common.GemList;
import umlp.backendrte.common.UMLPArrayList;
import umlp.jsweet.extension.annotation.Component;

/**
 * The comparison of the three newest runs (SRS ANA-2, PER-5). Like the run list, it replaces the
 * generated initialisation of the list parameter, which would load every run: the IDs of all
 * runs are read without loading a run, the three highest are chosen and only those are loaded
 * with one batch call. The two loading methods are the same as in {@link RunList}, which cannot
 * be shared because they are page methods with native TypeScript bodies.
 */
@Component
public class RunCompare extends RunCompareTOP {

  /** The route navigated to last (for the JVM tests). */
  private String lastRoute = "";

  // ---------------------------------------------------------------- loading

  /** Replaces the generated initialisation of the list: only the newest runs are loaded. */
  @Override
  @jsweet.lang.Async
  protected void initShownRuns() {
    loadNewest();
  }

  /**
   * The IDs of all stored runs, without loading any run. In the browser this is native
   * TypeScript, because the transpiler turns every GemList value that Java code touches into a
   * plain array and loads all its elements; the body below is for the JVM tests.
   */
  @jsweet.lang.Async
  @jsweet.lang.Replace("return (await FtdtManager.getSimulationRunList()).getIDs().toArray();")
  public List<Long> fetchAllRunIds() {
    GemList<SimulationRun> all = FtdtManager.getSimulationRunList();
    return all.getIDs();
  }

  /**
   * Loads the given runs with one batch command. The generated client writes the IDs as separate
   * array entries, but the generated backend reads only the first entry and splits it at commas,
   * so the runs that are not loaded yet are requested as one comma-joined entry; the result is
   * then read with the real IDs from the runs the client now knows. The body below is for the
   * JVM tests, where no JSON is involved.
   */
  @jsweet.lang.Async
  @jsweet.lang.Replace("const missing: string[] = []; for (const id of ids) { if (!(await FtdtManager.isLoadedSimulationRun(id))) { missing.push(String(id)); } } if (missing.length > 0) { const joined: UMLPArrayList<any> = new UMLPArrayList<any>(); await joined.add(missing.join(',')); await FtdtManager.loadAllSimulationRunWithIDs(joined); } const real: UMLPArrayList<any> = new UMLPArrayList<any>(); for (const id of ids) { await real.add(id); } return await GemListUtil.toArraySync(await FtdtManager.loadAllSimulationRunWithIDs(real));")
  public List<SimulationRun> loadBatch(List<Long> ids) {
    UMLPArrayList<Long> batch = new UMLPArrayList<Long>();
    for (int i = 0; i < ids.size(); i++) {
      batch.add(ids.get(i));
    }
    return FtdtManager.loadAllSimulationRunWithIDs(batch);
  }

  /** Loads the runs with the three highest IDs with one batch call, newest first. */
  @jsweet.lang.Async
  public void loadNewest() {
    List<Long> window = RunCompareRules.newestIds(fetchAllRunIds());
    List<SimulationRun> loaded = loadBatch(window);
    setShownRuns(RunWindow.orderLike(loaded, window));
  }

  // ---------------------------------------------------------------- columns

  /** The columns: the loaded runs, highest ID first. */
  public List<SimulationRun> getColumns() {
    List<SimulationRun> known = new ArrayList<SimulationRun>();
    List<Long> order = new ArrayList<Long>();
    if (getShownRuns() != null) {
      for (SimulationRun run : getShownRuns()) {
        known.add(run);
        order.add(Long.valueOf(run.getGemId()));
      }
    }
    return RunWindow.orderLike(known, RunWindow.sortDescending(order));
  }

  public Boolean hasColumns() {
    return getColumns().size() > 0;
  }

  public String getEmptyText() {
    return "No runs are stored yet.";
  }

  public String getNameOf(SimulationRun r) {
    return r.getName();
  }

  /** The figure lines of one run: see {@link RunCompareRules#columnLines}. */
  public List<String> getLinesOf(SimulationRun r) {
    Long ms = r.getDuration();
    return RunCompareRules.columnLines(RunFormat.startText(r.getTimeCreated()),
        RunFormat.durationText(ms == null ? 0 : ms), r.getRealThroughput(), r.getTotalEnergy(),
        r.getExpectedPackages(), r.getGeneratedPackages());
  }

  // ---------------------------------------------------------------- navigation

  /** Click handler of "Back to runs": opens the run list. */
  public Consumer<Void> openRunList() {
    return v -> {
      navigateTo("/gui/RunList");
    };
  }

  /**
   * Navigates to a route of the app. The generated page has an Angular router that Java code
   * cannot reach, so the browser version is native TypeScript; on the JVM the route is only kept.
   */
  @jsweet.lang.Replace("this._router.navigate([route]);")
  public void navigateTo(String route) {
    lastRoute = route;
  }

  public String getLastRoute() {
    return lastRoute;
  }
}
