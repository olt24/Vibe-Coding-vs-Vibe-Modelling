package ftdt.opt;

import ftdt.FtdtManager;
import ftdt.Goal;
import ftdt.OptimizationRequest;
import ftdt.OptimizationRequestBuilder;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.Suggestion;
import ftdt.sim.SharedRandom;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.logging.Logger;

/**
 * Stores and deletes optimization requests and loads the run index (SRS OPT-3), through the
 * generated manager only. A request owns exactly three suggestions, one per goal.
 */
@jsweet.lang.Erased
public final class OptimizationStore {

  private static final Logger LOG = Logger.getLogger(OptimizationStore.class.getName());

  private OptimizationStore() {
  }

  /** The vector of a stored run, from its parameters. */
  public static RunVector vectorOf(SimulationRun run) {
    SimulationParameters p = run.getParams();
    return RunVector.fromProcessOrder(p.getSimulationDays(), p.getSimulationHours(),
        p.getSimulationMinutes(), p.getSpeedMultiplier(), p.getPackageGenerationInterval(),
        p.getMachinePowerMultipliersList());
  }

  /** Rebuilds the process-wide index from all stored runs; returns how many were indexed. */
  public static int loadIndex(RunIndex index) {
    index.clear();
    for (SimulationRun run : FtdtManager.getSimulationRunList()) {
      index.put(run.getGemId(), vectorOf(run), run.getGeneratedPackages(), run.getTotalEnergy());
    }
    LOG.info("Run index loaded: " + index.size() + " runs");
    return index.size();
  }

  /**
   * Creates a request for a stored run with its three suggestions.
   *
   * @param fixM keep the multiplier of each machine, six flags in process order
   * @return the ID of the request, or empty if no run has the ID (nothing is created)
   */
  public static Optional<Long> request(long runId, boolean fixG, boolean[] fixM,
      RunIndex index, SharedRandom random) {
    Optional<SimulationRun> found = FtdtManager.simulationRunOpt(runId);
    if (!found.isPresent()) {
      LOG.warning("Suggestions requested for unknown run " + runId + "; nothing created");
      return Optional.empty();
    }
    List<Pick> picks = new Optimizer(random).suggest(vectorOf(found.get()), index, fixG, fixM);

    OptimizationRequestBuilder request = FtdtManager.optimizationRequestBuilder()
        .runId(runId)
        .fixG(fixG)
        .fixMSortingLine01(fixM[0])
        .fixMVacuumGripper02(fixM[1])
        .fixMConveyorBelt01(fixM[2])
        .fixMVacuumGripper01(fixM[3])
        .fixMMultiProcessing01(fixM[4])
        .fixMHighBay01(fixM[5]);
    for (Pick pick : picks) {
      RunVector v = pick.vector;
      request.suggestionsAdd(FtdtManager.suggestionBuilder()
          .goal(Goal.valueOf(pick.goal.name()))
          .simulationDays(v.simulationDays)
          .simulationHours(v.simulationHours)
          .simulationMinutes(v.simulationMinutes)
          .speedMultiplier(v.speedMultiplier)
          .packageGenerationInterval(v.g)
          .machinePowerMultipliers(v.multipliersInProcessOrder())
          .build().get());
    }
    OptimizationRequest stored = request.build().get();
    // a suggestion has no navigation to its request, so it carries the ID, and the singleton
    // tells the clients which request is the newest
    for (Suggestion s : stored.getSuggestionsList()) {
      s.setRequestId(stored.getGemId());
    }
    FtdtManager.getOptimizationService().setLastRequestId(stored.getGemId());
    LOG.info("Optimization request " + stored.getGemId() + " created for run " + runId);
    return Optional.of(stored.getGemId());
  }

  /** Deletes the suggestions of a request and then the request; unknown IDs do nothing. */
  public static void discard(long requestId) {
    Optional<OptimizationRequest> found = FtdtManager.optimizationRequestOpt(requestId);
    if (!found.isPresent()) {
      return;
    }
    List<Long> suggestionIds = new ArrayList<>();
    for (Suggestion s : found.get().getSuggestionsList()) {
      suggestionIds.add(s.getGemId());
    }
    for (long id : suggestionIds) {
      FtdtManager.deleteSuggestion(id);
    }
    FtdtManager.deleteOptimizationRequest(requestId);
  }

  /** Deletes every request and every suggestion; returns how many requests were deleted. */
  public static int deleteAll() {
    List<Long> requestIds = new ArrayList<>();
    for (OptimizationRequest r : FtdtManager.getOptimizationRequestList()) {
      requestIds.add(r.getGemId());
    }
    for (long id : requestIds) {
      discard(id);
    }
    List<Long> strayIds = new ArrayList<>();
    for (Suggestion s : FtdtManager.getSuggestionList()) {
      strayIds.add(s.getGemId());
    }
    for (long id : strayIds) {
      FtdtManager.deleteSuggestion(id);
    }
    LOG.info("Optimization requests deleted: " + requestIds.size());
    return requestIds.size();
  }
}
