/* (c) https://github.com/MontiCore/monticore */

package ftdt;

import ftdt.gemlists.SimulationRunGemList;
import ftdt.sim.RunWindow;
import java.util.List;
import umlp.backendrte.common.ReadOnlyGemList;
import umlp.backendrte.common.GemList;
import umlp.backendrte.common.GemListBuilder;

/**
 * The manager of the backend with one addition (SRS ANA-1, PER-5): the filtered run list
 * {@code newest:<N>} contains only the N runs with the highest ids, so that the run list page
 * loads its window and not all runs. Every other filter is handled by the generated manager.
 */
@jsweet.lang.Erased
public class FtdtManagerImpl extends FtdtManagerImplTOP {

  @Override
  protected GemList<SimulationRun> _doGetFilteredSimulationRunList(String filter) {
    int count = RunWindow.newestCount(filter);
    if (count < 0) {
      return super._doGetFilteredSimulationRunList(filter);
    }
    List<Long> ids = RunWindow.newestIds(
        FtdtDAOFactory.getSimulationRunDAO().selectAllIdsSimulationRun(), count);
    GemListBuilder<SimulationRun> list = new SimulationRunGemList(ids);
    return new ReadOnlyGemList<>(list.build().get());
  }
}
