package gui;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import umlp.guiutil.Router;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.function.Consumer;

@Component
public class RunCompare extends RunCompareTOP {

  /** How many runs are compared (ANA-2). */
  private static final int COMPARED_RUNS = 3;

  /** What stands for a result that a run does not have. */
  private static final String NONE = "-";

  /** The runs of the latest load, the highest ID first. */
  private List<SimulationRun> loadedRuns = new ArrayList<>();

  /** Which runs were active and had last ended when the runs were loaded. */
  private String loadedFor = "";

  @Override
  public void init() {
    super.init();
    loadedFor = runsOf(SimulationServiceAccess.service());
    loadRuns();
  }

  /** Loads the newest runs by their IDs, and no others (PER-5). */
  public void loadRuns() {
    List<SimulationRun> compared = new ArrayList<>();
    for (Long id : SimulationService.executeNewestRunIds(COMPARED_RUNS).get()) {
      Optional<SimulationRun> run = FtdtManager.simulationRunOpt(id);
      if (run.isPresent()) {
        compared.add(run.get());
      }
    }
    loadedRuns = compared;
    setLoads(getLoads() + 1);
  }

  /** What is compared. Loads the runs again when a run has started or ended since. */
  @Override
  public String getHintText(Integer loads) {
    String runs = runsOf(SimulationServiceAccess.service());
    if (!loadedFor.equals("") && !loadedFor.equals(runs)) {
      loadedFor = runs;
      loadRuns();
    }
    return loadedRuns.isEmpty() ? "No stored runs to compare." : "The most recent runs, newest first.";
  }

  /* A method of its own with the service as parameter, so that the page observes it. */
  public String runsOf(SimulationService service) {
    return service.getActiveRunId() + "/" + service.getLastEndedRunId();
  }

  @Override
  public List<SimulationRun> getComparedRuns(Integer loads) {
    return loadedRuns;
  }

  @Override
  public String getRunName(SimulationRun compared) {
    return compared.getName();
  }

  @Override
  public String getStartText(SimulationRun compared) {
    return "Start date: " + RunTexts.dateTime(compared.getTimeCreated());
  }

  @Override
  public String getDurationText(SimulationRun compared) {
    return "Real duration: " + (compared.isRunning() ? "running" : RunTexts.duration(compared.getDuration()));
  }

  /** Packages per hour are the real throughput of SRS Table 4.3 (interpretation 7). */
  @Override
  public String getThroughputText(SimulationRun compared) {
    return "Packages per hour: " + (compared.isRunning() ? NONE : RunTexts.twoDecimals(compared.getRealThroughput()));
  }

  @Override
  public String getEnergyText(SimulationRun compared) {
    return "Total energy: " + (compared.isRunning() ? NONE : RunTexts.twoDecimals(compared.getTotalEnergy()) + " Wh");
  }

  @Override
  public String getExpectedText(SimulationRun compared) {
    return "Expected packages: " + (compared.isRunning() ? NONE : "" + compared.getExpectedPackages());
  }

  @Override
  public String getGeneratedText(SimulationRun compared) {
    return "Generated packages: " + (compared.isRunning() ? NONE : "" + compared.getGeneratedPackages());
  }

  @Override
  public String getDifferenceText(SimulationRun compared) {
    return "Difference: " + (compared.isRunning() || compared.getExpectedPackages() == 0
        ? NONE : RunTexts.differenceInPercent(compared.getExpectedPackages(), compared.getGeneratedPackages()));
  }

  @Override
  public Consumer<Void> openRun(SimulationRun compared) {
    return unused -> {
      RunNavigation.lastOpened = compared.getGemId();
      Router.navigate("gui", "RunView", String.valueOf(compared.getGemId()));
    };
  }
}
