package ftdt.commands;

import ftdt.opt.OptimizationStore;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/** {@code OptimizationService.discardRequest}: removes a request with its suggestions. */
public class DiscardRequest extends DiscardRequestTOP {

  public DiscardRequest(long requestId) {
    super(requestId);
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    OptimizationStore.discard(getRequestId());
    return StatusResult.ok(getId());
  }
}
