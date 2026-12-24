package ftdt.commands;

import ftdt.opt.OptimizationStore;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/** Deletes an optimization request and its suggestions, bottom-up (SRS OPT-3). */
public class DiscardRequest extends DiscardRequestTOP {

  public DiscardRequest(long requestId) {
    super(requestId);
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    OptimizationStore.discard(getRequestId());
    return replySuccess();
  }
}
