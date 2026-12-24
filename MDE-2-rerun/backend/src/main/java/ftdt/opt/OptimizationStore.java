package ftdt.opt;

import ftdt.FtdtManager;
import ftdt.Goal;
import ftdt.OptimizationRequest;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.Suggestion;
import ftdt.sim.RunWindow;
import ftdt.sim.SharedRandom;
import jsweet.lang.Erased;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.logging.Level;
import java.util.logging.Logger;

/** The stored side of the optimization: the index of the runs and the requests with their suggestions. */
@Erased
public final class OptimizationStore {

  private static final Logger LOG = Logger.getLogger(OptimizationStore.class.getName());

  private OptimizationStore() {
  }

  /** Fills the index with all stored runs, as after a start of the backend. */
  public static void loadIndex() {
    long begin = System.nanoTime();
    RunIndex index = RunIndex.shared();
    index.clear();
    for (Long id : RunWindow.newestIds(Integer.MAX_VALUE)) {
      FtdtManager.simulationRunOpt(id).ifPresent(OptimizationStore::index);
    }
    LOG.info("Indexed " + index.size() + " stored runs for the optimization in "
        + (System.nanoTime() - begin) / 1_000_000 + " ms");
  }

  /**
   * Puts a run as it is now into the index; to be called by whoever writes a run. A run that cannot
   * be indexed only misses from the suggestions: it keeps neither the run from being stored nor the
   * backend from starting.
   */
  public static void index(SimulationRun run) {
    try {
      RunIndex.shared().put(RunIndex.Entry.of(run.getGemId(), run.getVectorG(), multipliersOf(run),
          run.getGeneratedPackages(), run.getTotalEnergy(), durationMinutes(run.getParams())));
    } catch (RuntimeException e) {
      LOG.log(Level.WARNING, "Run " + run.getGemId() + " does not count for the suggestions", e);
    }
  }

  /**
   * Computes the suggestions for a run and stores them with a new request.
   *
   * @param fixM for each machine, in process order, whether its multiplier stays at the run's value
   * @return the ID of the request, or 0 if there is no run of the given ID
   */
  public static long request(long runId, boolean fixG, boolean[] fixM, SharedRandom random) {
    Optional<SimulationRun> found = FtdtManager.simulationRunOpt(runId);
    if (found.isEmpty()) {
      LOG.warning("No suggestions: there is no run " + runId);
      return 0;
    }
    SimulationRun run = found.get();
    SimulationParameters parameters = run.getParams();
    RunVector vector = new RunVector(parameters.getSimulationDays(), parameters.getSimulationHours(),
        parameters.getSimulationMinutes(), parameters.getSpeedMultiplier(), run.getVectorG(), multipliersOf(run));
    Map<Goal, Optimizer.Candidate> best = Optimizer.suggest(vector, RunIndex.shared(), fixG, fixM, random);

    Set<Suggestion> suggestions = new LinkedHashSet<>();
    best.forEach((goal, candidate) -> suggestions.add(store(goal, candidate.parameters())));
    return FtdtManager.optimizationRequestBuilder()
        .runId(runId)
        .fixG(fixG)
        .fixMSortingLine01(fixM[0])
        .fixMVacuumGripper02(fixM[1])
        .fixMConveyorBelt01(fixM[2])
        .fixMVacuumGripper01(fixM[3])
        .fixMMultiProcessing01(fixM[4])
        .fixMHighBay01(fixM[5])
        .suggestions(suggestions)
        .build()
        .orElseThrow()
        .getGemId();
  }

  /** Removes a request and its suggestions; does nothing if there is no such request. */
  public static void discard(long requestId) {
    for (OptimizationRequest request : new ArrayList<>(FtdtManager.getOptimizationRequestList())) {
      if (request.getGemId() == requestId) {
        delete(request);
      }
    }
  }

  /** Removes every request and every suggestion, as nobody looks at them after a restart. */
  public static void deleteAll() {
    new ArrayList<>(FtdtManager.getOptimizationRequestList()).forEach(OptimizationStore::delete);
    // suggestions whose request was never completed
    List<Suggestion> left = new ArrayList<>(FtdtManager.getSuggestionList());
    left.forEach(suggestion -> FtdtManager.deleteSuggestion(suggestion.getGemId()));
  }

  /* Bottom-up: deleting does not cascade over the composition. */
  private static void delete(OptimizationRequest request) {
    // the objects are held until deleted: the manager's delete fails for one it has let go
    List<Suggestion> suggestions = new ArrayList<>(request.getSuggestionsList());
    suggestions.forEach(suggestion -> FtdtManager.deleteSuggestion(suggestion.getGemId()));
    FtdtManager.deleteOptimizationRequest(request.getGemId());
  }

  private static Suggestion store(Goal goal, RunVector parameters) {
    return FtdtManager.suggestionBuilder()
        .goal(goal)
        .simulationDays(parameters.simulationDays())
        .simulationHours(parameters.simulationHours())
        .simulationMinutes(parameters.simulationMinutes())
        .speedMultiplier(parameters.speedMultiplier())
        .packageGenerationInterval(parameters.packageGenerationInterval())
        .machinePowerMultipliers(new ArrayList<>(parameters.multipliers()))
        .build()
        .orElseThrow();
  }

  /* In process order. */
  private static List<Double> multipliersOf(SimulationRun run) {
    return List.of(run.getVectorMSortingLine01(), run.getVectorMVacuumGripper02(), run.getVectorMConveyorBelt01(),
        run.getVectorMVacuumGripper01(), run.getVectorMMultiProcessing01(), run.getVectorMHighBay01());
  }

  private static long durationMinutes(SimulationParameters parameters) {
    return parameters.getSimulationDays() * 1440L + parameters.getSimulationHours() * 60L
        + parameters.getSimulationMinutes();
  }
}
