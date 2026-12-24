package gui;

import ftdt.FtdtManager;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Consumer;
import umlp.backendrte.common.GemList;
import umlp.backendrte.common.UMLPArrayList;
import umlp.jsweet.extension.annotation.Component;

/**
 * The run list (SRS ANA-1, PER-5): the stored runs newest first, {@link RunWindow#RUN_PAGE_SIZE}
 * at a time. The generated initialisation of the list parameter would load every run; this class
 * overrides it and loads only the window: the IDs are sorted once, the newest ones are loaded in
 * one batch, and the summary of each shown run is read from its parameters, because the
 * parameters of a run are loaded asynchronously and cannot be read in a synchronous getter. Runs
 * that the generated observers add to the list later are not shown until the next load, because
 * their summary has not been prepared.
 */
@Component
public class RunList extends RunListTOP {

  /** How many runs the window shows now; "Show more" adds {@link RunWindow#RUN_PAGE_SIZE}. */
  private int visibleCount = RunWindow.RUN_PAGE_SIZE;

  /** All stored runs, known from the ID list. */
  private int total;

  /** The sorted IDs and the number of IDs they were sorted for. */
  private List<Long> sortedIds = new ArrayList<Long>();
  private int sortedFor = -1;

  /** The route navigated to last. */
  private String lastRoute = "";

  /** Summary text per run ID, prepared when the window is loaded. */
  private final Map<Long, String> summaries = new HashMap<Long, String>();

  // ---------------------------------------------------------------- loading

  /** Replaces the generated initialisation of the list: only the window of runs is loaded. */
  @Override
  @jsweet.lang.Async
  protected void initShownRuns() {
    loadWindow();
  }

  /**
   * The IDs of all stored runs, without loading any run. In the browser this is native
   * TypeScript, because the transpiler turns every GemList value that Java code touches into a
   * plain array and loads all its elements (all 20,000 runs); the body below is for the JVM tests.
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
   * so a batch of several IDs would return one run. In the browser the runs that are not loaded
   * yet are therefore requested as one comma-joined entry; the client cannot match that entry to
   * the runs, so the result is then read with the real IDs from the runs it now knows. The body
   * below is for the JVM tests, where no JSON is involved.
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

  /**
   * Loads the newest {@link #visibleCount} runs with one batch call and prepares their rows.
   */
  @jsweet.lang.Async
  public void loadWindow() {
    List<Long> ids = fetchAllRunIds();
    total = ids.size();
    if (sortedFor != ids.size()) {
      sortedIds = RunWindow.sortDescending(ids);
      sortedFor = ids.size();
    }
    List<Long> window = RunWindow.firstN(sortedIds, visibleCount);
    List<SimulationRun> loaded = loadBatch(window);
    List<SimulationRun> ordered = RunWindow.orderLike(loaded, window);
    for (int i = 0; i < ordered.size(); i++) {
      SimulationRun run = ordered.get(i);
      Long id = Long.valueOf(run.getGemId());
      if (!summaries.containsKey(id)) {
        SimulationParameters p = run.getParams();
        summaries.put(id, RunFormat.summary(p.getSpeedMultiplier(),
            p.getPackageGenerationInterval(), p.getMachinePowerMultipliersList()));
      }
    }
    setShownRuns(ordered);
  }

  /** Click handler of "Show more": the window grows by one page and is loaded again. */
  public Consumer<Void> showMore() {
    return v -> {
      visibleCount = visibleCount + RunWindow.RUN_PAGE_SIZE;
      loadWindow();
    };
  }

  // ---------------------------------------------------------------- rows

  /** The rows: the loaded runs with a prepared summary, highest ID first. */
  public List<SimulationRun> getRows() {
    List<SimulationRun> known = new ArrayList<SimulationRun>();
    List<Long> order = new ArrayList<Long>();
    if (getShownRuns() != null) {
      for (SimulationRun run : getShownRuns()) {
        if (summaries.containsKey(Long.valueOf(run.getGemId()))) {
          known.add(run);
          order.add(Long.valueOf(run.getGemId()));
        }
      }
    }
    return RunWindow.orderLike(known, RunWindow.sortDescending(order));
  }

  public Boolean hasRows() {
    return getRows().size() > 0;
  }

  public Boolean hasMore() {
    return RunWindow.hasMore(total, getRows().size());
  }

  /** "Showing 50 of 120 runs". */
  public String getCountText() {
    return "Showing " + getRows().size() + " of " + total + " runs";
  }

  public String getEmptyText() {
    return "No runs are stored yet.";
  }

  public String getNameOf(SimulationRun r) {
    return r.getName();
  }

  public String getStartOf(SimulationRun r) {
    return RunFormat.startText(r.getTimeCreated());
  }

  public String getDurationOf(SimulationRun r) {
    Long ms = r.getDuration();
    return RunFormat.durationText(ms == null ? 0 : ms);
  }

  public String getSummaryOf(SimulationRun r) {
    String text = summaries.get(Long.valueOf(r.getGemId()));
    return text == null ? "" : text;
  }

  /** Click handler of a row: opens the results page of the run. */
  public Consumer<Void> openRun(SimulationRun r) {
    final String route = getRunRoute(r);
    return v -> {
      navigateTo(route);
    };
  }

  /** Click handler of "Compare runs": opens the comparison of the newest runs. */
  public Consumer<Void> openCompare() {
    return v -> {
      navigateTo("/gui/RunCompare");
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

  /** The route navigated to last (for the JVM tests). */
  public String getLastRoute() {
    return lastRoute;
  }

  /** The route of the results page of a run, e.g. "/gui/RunView/7". */
  public String getRunRoute(SimulationRun r) {
    return "/gui/RunView/" + r.getGemId();
  }
}
