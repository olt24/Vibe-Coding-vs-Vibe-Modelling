package ftdt.sim;

import ftdt.FtdtDAOFactory;
import ftdt.FtdtManager;
import jsweet.lang.Erased;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * The newest runs by ID. Only IDs are read, so that the views load the runs they show and no others
 * (PER-5).
 */
@Erased
public final class RunWindow {

  private RunWindow() {
  }

  /** The IDs of at most {@code count} runs, the highest first. */
  public static List<Long> newestIds(int count) {
    List<Long> ids = new ArrayList<>(allIds());
    ids.sort(Collections.reverseOrder());
    return new ArrayList<>(ids.subList(0, Math.max(0, Math.min(count, ids.size()))));
  }

  /* Listing the runs through the manager would load every one of them. */
  private static List<Long> allIds() {
    if (FtdtManager.getSingleton() instanceof RunIdSource source) {
      return source.allRunIds();
    }
    return FtdtDAOFactory.getSimulationRunDAO().selectAllIdsSimulationRun();
  }
}
