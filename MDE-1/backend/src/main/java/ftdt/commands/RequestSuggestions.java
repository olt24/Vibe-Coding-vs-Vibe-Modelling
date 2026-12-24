/* (c) https://github.com/MontiCore/monticore */

package ftdt.commands;

import ftdt.service.OptimizationStore;
import umlp.backendrte.command.StatusResult;

/**
 * Requests parameter suggestions for a stored run (SRS OPT-1, OPT-2): creates one request with
 * three suggestions, one per goal. For an unknown run nothing is created and the request is
 * logged. The behaviour lives in {@link OptimizationStore}.
 */
public class RequestSuggestions extends RequestSuggestionsTOP {

  public RequestSuggestions(long runId, boolean fixG, boolean fixMSortingLine01,
      boolean fixMVacuumGripper02, boolean fixMConveyorBelt01, boolean fixMVacuumGripper01,
      boolean fixMMultiProcessing01, boolean fixMHighBay01) {
    super(runId, fixG, fixMSortingLine01, fixMVacuumGripper02, fixMConveyorBelt01,
        fixMVacuumGripper01, fixMMultiProcessing01, fixMHighBay01);
  }

  @Override
  @umlp.jsweet.extension.annotation.BackendOnly(
      umlp.jsweet.extension.annotation.BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    boolean[] fixM = {isFixMSortingLine01(), isFixMVacuumGripper02(), isFixMConveyorBelt01(),
        isFixMVacuumGripper01(), isFixMMultiProcessing01(), isFixMHighBay01()};
    OptimizationStore.request(getRunId(), isFixG(), fixM);
    return replySuccess();
  }
}
