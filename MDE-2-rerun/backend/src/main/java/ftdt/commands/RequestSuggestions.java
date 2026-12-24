package ftdt.commands;

import ftdt.opt.OptimizationStore;
import ftdt.sim.SharedRandom;
import umlp.backendrte.command.SimpleResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/** {@code OptimizationService.requestSuggestions}: the ID of the new request, 0 for an unknown run (OPT-1). */
public class RequestSuggestions extends RequestSuggestionsTOP {

  public RequestSuggestions(long runId, boolean fixG, boolean fixMSortingLine01, boolean fixMVacuumGripper02,
                            boolean fixMConveyorBelt01, boolean fixMVacuumGripper01, boolean fixMMultiProcessing01,
                            boolean fixMHighBay01) {
    super(runId, fixG, fixMSortingLine01, fixMVacuumGripper02, fixMConveyorBelt01, fixMVacuumGripper01,
        fixMMultiProcessing01, fixMHighBay01);
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public SimpleResult<Long> doAction() {
    long request = OptimizationStore.request(getRunId(), isFixG(),
        new boolean[] {isFixMSortingLine01(), isFixMVacuumGripper02(), isFixMConveyorBelt01(),
            isFixMVacuumGripper01(), isFixMMultiProcessing01(), isFixMHighBay01()},
        SharedRandom.shared());
    return new SimpleResult<>(getId(), request, "java.lang.Long");
  }
}
