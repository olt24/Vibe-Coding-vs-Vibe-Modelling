package ftdt.commands;

import ftdt.opt.OptimizationStore;
import ftdt.opt.RunIndex;
import ftdt.sim.SharedRandom;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/**
 * Creates the parameter suggestions for a stored run (SRS OPT-3): one request with three
 * suggestions. An unknown run creates nothing and answers with an error result.
 */
public class RequestSuggestions extends RequestSuggestionsTOP {

  public RequestSuggestions(long runId, boolean fixG, boolean fixMSortingLine01,
      boolean fixMVacuumGripper02, boolean fixMConveyorBelt01, boolean fixMVacuumGripper01,
      boolean fixMMultiProcessing01, boolean fixMHighBay01) {
    super(runId, fixG, fixMSortingLine01, fixMVacuumGripper02, fixMConveyorBelt01,
        fixMVacuumGripper01, fixMMultiProcessing01, fixMHighBay01);
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    boolean[] fixM = {isFixMSortingLine01(), isFixMVacuumGripper02(),
        isFixMConveyorBelt01(), isFixMVacuumGripper01(), isFixMMultiProcessing01(),
        isFixMHighBay01()};
    boolean created = OptimizationStore.request(getRunId(), isFixG(), fixM, RunIndex.instance(),
        SharedRandom.fromEnvironment()).isPresent();
    return created ? replySuccess() : replyFail();
  }
}
