package gui;

import ftdt.FtdtManager;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import umlp.guiutil.Router;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.function.Consumer;

@Component
public class RunList extends RunListTOP {

  /** The runs of the latest load, the highest ID first. */
  private List<SimulationRun> loadedRuns = new ArrayList<>();

  /** Which runs were active and had last ended when the list was loaded. */
  private String loadedFor = "";

  @Override
  public void init() {
    super.init();
    loadedFor = runsOf(SimulationServiceAccess.service());
    loadRuns();
  }

  /** Loads the newest runs, one ID more than is shown telling whether older ones exist (PER-5). */
  public void loadRuns() {
    int wanted = getWantedRuns();
    // one by one: the batch loader of the runtime sends the backend only the first ID from a
    // browser, and what it loads does not report changes; a run loaded before is not asked for again
    List<SimulationRun> listed = new ArrayList<>();
    int found = 0;
    for (Long id : SimulationService.executeNewestRunIds(wanted + 1).get()) {
      if (found < wanted) {
        Optional<SimulationRun> run = FtdtManager.simulationRunOpt(id);
        if (run.isPresent()) {
          listed.add(run.get());
        }
      }
      found++;
    }
    loadedRuns = listed;
    setOlderRuns(found > wanted);
    setLoads(getLoads() + 1);
  }

  /** How many runs are listed. Loads the list again when a run has started or ended since. */
  @Override
  public String getCountText(Integer loads) {
    String runs = runsOf(SimulationServiceAccess.service());
    if (!loadedFor.equals("") && !loadedFor.equals(runs)) {
      loadedFor = runs;
      loadRuns();
    }
    int count = loadedRuns.size();
    return count == 0 ? "No stored runs" : "Newest runs shown: " + count;
  }

  /* A method of its own with the service as parameter, so that the page observes it. */
  public String runsOf(SimulationService service) {
    return service.getActiveRunId() + "/" + service.getLastEndedRunId();
  }

  @Override
  public List<SimulationRun> getShownRuns(Integer loads) {
    return loadedRuns;
  }

  @Override
  public Consumer<Void> showMore() {
    return unused -> {
      setWantedRuns(getWantedRuns() + RunTexts.RUN_PAGE_SIZE);
      loadRuns();
    };
  }

  @Override
  public Consumer<Void> openRun(SimulationRun shown) {
    return unused -> {
      RunNavigation.lastOpened = shown.getGemId();
      Router.navigate("gui", "RunView", String.valueOf(shown.getGemId()));
    };
  }

  @Override
  public Consumer<Void> compareRuns() {
    return unused -> {
      RunNavigation.comparisonOpened = true;
      Router.navigate("gui", "RunCompare");
    };
  }

  @Override
  public String getRunName(SimulationRun shown) {
    return shown.getName();
  }

  @Override
  public String getStartText(SimulationRun shown) {
    return RunTexts.dateTime(shown.getTimeCreated());
  }

  @Override
  public String getDurationText(SimulationRun shown) {
    return shown.isRunning() ? "running" : RunTexts.duration(shown.getDuration());
  }

  /** s, g and the number of machines with a multiplier other than 1.0 (ANA-1). */
  @Override
  public String getSummaryText(SimulationRun shown) {
    return summaryOf(shown.getParams());
  }

  public String summaryOf(SimulationParameters parameters) {
    int changed = 0;
    for (Double multiplier : parameters.getMachinePowerMultipliersList()) {
      if (Math.round(multiplier * 10) != 10) {
        changed++;
      }
    }
    return "s = " + parameters.getSpeedMultiplier() + ", g = "
        + RunTexts.oneDecimal(parameters.getPackageGenerationInterval()) + ", " + changed + " machines with m ≠ 1.0";
  }
}
