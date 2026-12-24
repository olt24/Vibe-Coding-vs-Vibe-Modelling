package gui;

import ftdt.FtdtManager;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;
import umlp.guiutil.Router;
import umlp.jsweet.extension.annotation.Component;

/**
 * The list of stored runs (SRS ANA-1, PER-5): newest first, only the newest 50 are loaded and
 * "Show more" loads 50 more. The page asks for the filtered run list {@code newest:<N>}, which the
 * backend answers with the newest runs only; it never loads all runs.
 */
@Component()
public class RunList extends RunListTOP {

  /** Whether older runs exist than the window shows. */
  private boolean hasMore;

  // --- loading ---------------------------------------------------------------------------

  /** Loads the window before the generated initialisation, which would load every run. */
  @Override
  public void init() {
    Integer wanted = getShown();
    loadWindow(wanted == null ? RunListLogic.RUN_PAGE_SIZE : wanted);
    super.init();
  }

  /**
   * Asks the manager for the filtered run list {@code newest:<count + 1>}: the backend answers with
   * the newest runs only, so older runs are never loaded; the one extra run tells whether more
   * exist. Another manager (the test mock) may answer with more runs, so the window is cut here.
   */
  private void loadWindow(int count) {
    List<SimulationRun> asked = new ArrayList<SimulationRun>(
        FtdtManager.getFilteredSimulationRunList(RunListLogic.NEWEST_FILTER + (count + 1)));
    List<SimulationRun> window = newestFirst(asked);
    hasMore = window.size() > count;
    while (window.size() > count) {
      window.remove(window.size() - 1);
    }
    setRuns(window);
  }

  /** A run that was just stored is added to the window. */
  @Override
  public void notifySimulationRunAdded(SimulationRun added) {
    List<SimulationRun> fresh = new ArrayList<SimulationRun>();
    List<SimulationRun> current = getRuns();
    boolean known = false;
    for (int i = 0; current != null && i < current.size(); i++) {
      fresh.add(current.get(i));
      if (current.get(i).getGemId() == added.getGemId()) {
        known = true;
      }
    }
    if (!known) {
      fresh.add(added);
    }
    setRuns(fresh);
  }

  // --- events ----------------------------------------------------------------------------

  @Override
  public Consumer<Void> showMoreRuns(Integer count) {
    return v -> {
      int next = (count == null ? RunListLogic.RUN_PAGE_SIZE : count) + RunListLogic.RUN_PAGE_SIZE;
      loadWindow(next);
      setShown(next);
    };
  }

  // --- texts -----------------------------------------------------------------------------

  /** The runs by descending id, newest first. */
  @Override
  public List<SimulationRun> newestFirst(List<SimulationRun> runs) {
    List<SimulationRun> sorted = new ArrayList<SimulationRun>();
    for (int i = 0; runs != null && i < runs.size(); i++) {
      SimulationRun run = runs.get(i);
      int at = sorted.size();
      while (at > 0 && sorted.get(at - 1).getGemId() < run.getGemId()) {
        at--;
      }
      sorted.add(at, run);
    }
    return sorted;
  }

  @Override
  public Boolean isListEmpty(List<SimulationRun> runs) {
    return runs == null || runs.isEmpty();
  }

  /** Whether older runs exist that are not loaded yet. */
  @Override
  public Boolean canShowMore(List<SimulationRun> runs, Integer shown) {
    return hasMore;
  }

  @Override
  public String nameInfo(SimulationRun run) {
    return run.getName();
  }

  @Override
  public String startInfo(SimulationRun run) {
    LocalDateTime t = run.getTimeCreated();
    if (t == null) {
      return "-";
    }
    return RunListLogic.startText(t.getYear(), t.getMonthValue(), t.getDayOfMonth(), t.getHour(),
        t.getMinute(), t.getSecond());
  }

  @Override
  public String durationInfo(SimulationRun run) {
    if (run.isRunning()) {
      return "running";
    }
    return RunListLogic.formatDuration(run.getDuration());
  }

  /** {@code s = 2, g = 1.0, 1 machines with m ≠ 1.0}. */
  @Override
  public String summaryInfo(SimulationRun run) {
    SimulationParameters params = run.getParams();
    int speed = params == null ? 0 : params.getSpeedMultiplier();
    double[] multipliers = {run.getVectorMSortingLine01(), run.getVectorMVacuumGripper02(),
        run.getVectorMConveyorBelt01(), run.getVectorMVacuumGripper01(),
        run.getVectorMMultiProcessing01(), run.getVectorMHighBay01()};
    return RunListLogic.summaryText(speed, run.getVectorG(), multipliers);
  }

  /** Selecting a row opens the view of the run: {@code gui/RunView/<id>}. */
  @Override
  public Consumer<Void> openRun(SimulationRun run) {
    return v -> Router.navigate("gui", "RunView", "" + run.getGemId());
  }

  /** The link to the comparison of the three most recent runs. */
  @Override
  public Consumer<Void> openCompare() {
    return v -> Router.navigate("gui", "RunCompare");
  }

  /** The route of the run view. */
  public String routeOf(SimulationRun run) {
    return "/gui/RunView/" + run.getGemId();
  }
}
