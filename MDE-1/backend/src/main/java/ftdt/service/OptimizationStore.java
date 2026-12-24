/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import ftdt.FtdtManager;
import ftdt.Goal;
import ftdt.OptimizationRequest;
import ftdt.OptimizationRequestBuilder;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.Suggestion;
import ftdt.opt.Objective;
import ftdt.opt.Optimizer;
import ftdt.opt.RunIndex;
import ftdt.opt.RunVector;
import ftdt.opt.SuggestionResult;
import ftdt.sim.SharedRandom;
import java.util.ArrayList;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Creates and discards optimization requests with their suggestions (SRS OPT-1 to OPT-3). All
 * persistence goes through the generated manager. The generated delete needs an object that is
 * loaded, which after a restart it is not, so every object is loaded before it is deleted.
 */
@jsweet.lang.Erased
public final class OptimizationStore {

  private static final Logger LOG = Logger.getLogger(OptimizationStore.class.getName());

  private OptimizationStore() {
  }

  /**
   * Computes the suggestions for the run and stores one request with three suggestions.
   *
   * @return the id of the request, or -1 if the run does not exist (nothing is created)
   */
  public static long request(long runId, boolean fixG, boolean[] fixM) {
    return request(runId, fixG, fixM, SharedRandom.fromConfiguration(), RunIndex.shared());
  }

  static long request(long runId, boolean fixG, boolean[] fixM, SharedRandom random,
      RunIndex index) {
    if (!FtdtManager.getSimulationRunList().getIDs().contains(runId)) {
      LOG.warning("Suggestions requested for unknown run " + runId + "; nothing is created");
      return -1L;
    }
    SimulationRun run = FtdtManager.getSimulationRunSure(runId);
    SimulationParameters p = run.getParams();
    double[] m = {run.getVectorMSortingLine01(), run.getVectorMVacuumGripper02(),
        run.getVectorMConveyorBelt01(), run.getVectorMVacuumGripper01(),
        run.getVectorMMultiProcessing01(), run.getVectorMHighBay01()};
    RunVector vector = new RunVector(p.getSimulationDays(), p.getSimulationHours(),
        p.getSimulationMinutes(), p.getSpeedMultiplier(), run.getVectorG(), m);
    List<SuggestionResult> results = Optimizer.suggest(vector, index, fixG, fixM, random);

    // the parts first, then the request that holds them
    List<Suggestion> parts = new ArrayList<>();
    for (SuggestionResult result : results) {
      List<Double> multipliers = new ArrayList<>();
      for (int i = 0; i < RunVector.MACHINES; i++) {
        multipliers.add(result.getM(i));
      }
      parts.add(FtdtManager.suggestionBuilder()
          .goal(goalOf(result.getObjective()))
          .simulationDays(result.getDays())
          .simulationHours(result.getHours())
          .simulationMinutes(result.getMinutes())
          .speedMultiplier(result.getSpeedMultiplier())
          .packageGenerationInterval(result.getG())
          .machinePowerMultipliers(multipliers)
          .build().get());
    }
    OptimizationRequestBuilder builder = FtdtManager.optimizationRequestBuilder()
        .runId(runId)
        .fixG(fixG)
        .fixMSortingLine01(fixM[0])
        .fixMVacuumGripper02(fixM[1])
        .fixMConveyorBelt01(fixM[2])
        .fixMVacuumGripper01(fixM[3])
        .fixMMultiProcessing01(fixM[4])
        .fixMHighBay01(fixM[5]);
    for (Suggestion part : parts) {
      builder.suggestionsAdd(part);
    }
    OptimizationRequest created = builder.build().get();
    LOG.info("Created optimization request " + created.getGemId() + " for run " + runId
        + " with " + parts.size() + " suggestions (seed " + random.getSeed() + ")");
    return created.getGemId();
  }

  private static Goal goalOf(Objective objective) {
    return Goal.valueOf(objective.name());
  }

  /** Deletes the suggestions of the request bottom-up and then the request; unknown ids are ignored. */
  public static boolean discard(long requestId) {
    if (!FtdtManager.getOptimizationRequestList().getIDs().contains(requestId)) {
      return false;
    }
    OptimizationRequest request = FtdtManager.getOptimizationRequestSure(requestId);
    List<Long> children = new ArrayList<>();
    for (Suggestion suggestion : request.getSuggestionsList()) {
      children.add(suggestion.getGemId());
    }
    for (int i = children.size() - 1; i >= 0; i--) {
      FtdtManager.getSuggestionSure(children.get(i));
      FtdtManager.deleteSuggestion(children.get(i));
    }
    FtdtManager.deleteOptimizationRequest(requestId);
    return true;
  }

  /** At start-up: deletes every leftover request and suggestion. */
  public static void deleteAll() {
    try {
      for (Long id : new ArrayList<>(FtdtManager.getOptimizationRequestList().getIDs())) {
        FtdtManager.getOptimizationRequestSure(id);
        discard(id);
      }
      for (Long id : new ArrayList<>(FtdtManager.getSuggestionList().getIDs())) {
        FtdtManager.getSuggestionSure(id);
        FtdtManager.deleteSuggestion(id);
      }
    } catch (RuntimeException e) {
      LOG.log(Level.WARNING, "Deleting leftover optimization requests failed", e);
      throw e;
    }
  }
}
