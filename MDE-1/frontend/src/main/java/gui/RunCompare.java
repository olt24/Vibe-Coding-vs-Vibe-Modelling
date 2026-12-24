package gui;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import umlp.jsweet.extension.annotation.Component;

/**
 * The comparison of the three most recent runs (SRS ANA-2, PER-5). The page asks the manager for
 * the filtered run list {@code newest:3}, which the backend answers with the three runs with the
 * highest ids, so it never loads all runs; the window is cut and ordered here as well because
 * another manager (the test mock) may answer with more.
 */
@Component()
public class RunCompare extends RunCompareTOP {

  /** How many runs are compared. */
  static final int COMPARED = 3;

  /** Loads the runs before the generated initialisation, which would load every run. */
  @Override
  public void init() {
    List<SimulationRun> asked = new ArrayList<SimulationRun>(
        FtdtManager.getFilteredSimulationRunList(RunListLogic.NEWEST_FILTER + COMPARED));
    List<SimulationRun> window = newestFirst(asked);
    while (window.size() > COMPARED) {
      window.remove(window.size() - 1);
    }
    setRuns(window);
    super.init();
  }

  /** A run that was just stored replaces the oldest of the compared runs. */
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
    List<SimulationRun> window = newestFirst(fresh);
    while (window.size() > COMPARED) {
      window.remove(window.size() - 1);
    }
    setRuns(window);
  }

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
  public Boolean isCompareEmpty(List<SimulationRun> runs) {
    return runs == null || runs.isEmpty();
  }

  /** The names of the compared values, one per line of a run column. */
  @Override
  public List<String> rowLabels() {
    List<String> labels = new ArrayList<String>();
    labels.add("Run");
    labels.add("Started");
    labels.add("Real duration");
    labels.add("Packages per hour");
    labels.add("Total energy (Wh)");
    labels.add("Expected packages");
    labels.add("Generated packages");
    labels.add("Difference");
    return labels;
  }

  /** The values of a run in the order of {@link #rowLabels()}. */
  @Override
  public List<String> compareLines(SimulationRun run) {
    List<String> lines = new ArrayList<String>();
    lines.add(run.getName());
    LocalDateTime t = run.getTimeCreated();
    lines.add(t == null ? "-" : RunListLogic.startText(t.getYear(), t.getMonthValue(),
        t.getDayOfMonth(), t.getHour(), t.getMinute(), t.getSecond()));
    lines.add(run.isRunning() ? "running" : RunListLogic.formatDuration(run.getDuration()));
    lines.add(RunListLogic.decimals(run.getRealThroughput(), 1));
    lines.add(RunListLogic.decimals(run.getTotalEnergy(), 2));
    lines.add("" + run.getExpectedPackages());
    lines.add("" + run.getGeneratedPackages());
    lines.add(RunListLogic.differenceText(run.getExpectedPackages(), run.getGeneratedPackages()));
    return lines;
  }
}
