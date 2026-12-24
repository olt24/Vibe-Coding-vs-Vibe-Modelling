/* (c) https://github.com/MontiCore/monticore */

package ftdt.commands;

import ftdt.service.OptimizationStore;
import umlp.backendrte.command.StatusResult;

/**
 * Discards an optimization request: its suggestions are deleted first, then the request. An
 * unknown id is ignored.
 */
public class DiscardRequest extends DiscardRequestTOP {

  public DiscardRequest(long requestId) {
    super(requestId);
  }

  @Override
  @umlp.jsweet.extension.annotation.BackendOnly(
      umlp.jsweet.extension.annotation.BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    OptimizationStore.discard(getRequestId());
    return replySuccess();
  }
}
