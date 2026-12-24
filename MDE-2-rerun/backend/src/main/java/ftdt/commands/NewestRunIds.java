package ftdt.commands;

import ftdt.sim.RunWindow;
import umlp.backendrte.command.ListResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

import java.util.List;

/** {@code SimulationService.newestRunIds}: the IDs of the newest runs, the highest first. */
public class NewestRunIds extends NewestRunIdsTOP {

  public NewestRunIds(int count) {
    super(count);
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public ListResult<Long, List<Long>> doAction() {
    return ListResult.of(getId(), RunWindow.newestIds(getCount()), "java.lang.Long");
  }
}
