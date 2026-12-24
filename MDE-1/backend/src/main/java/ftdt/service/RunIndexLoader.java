/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import ftdt.FtdtManager;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.opt.IndexEntry;
import ftdt.opt.RunIndex;
import ftdt.opt.RunVector;
import java.util.ArrayList;
import java.util.logging.Logger;

/** Fills the {@link RunIndex} from the stored runs when the application starts (SRS OPT-3). */
@jsweet.lang.Erased
public final class RunIndexLoader {

  private static final Logger LOG = Logger.getLogger(RunIndexLoader.class.getName());

  private RunIndexLoader() {
  }

  /** Replaces the content of the shared index with the stored runs; returns how many. */
  public static int load() {
    return load(RunIndex.shared());
  }

  static int load(RunIndex index) {
    index.clear();
    int count = 0;
    for (Long id : new ArrayList<>(FtdtManager.getSimulationRunList().getIDs())) {
      SimulationRun run = FtdtManager.getSimulationRunSure(id);
      SimulationParameters p = run.getParams();
      if (p == null) {
        continue; // a run without parameters has no vector and does not count
      }
      double[] m = {run.getVectorMSortingLine01(), run.getVectorMVacuumGripper02(),
          run.getVectorMConveyorBelt01(), run.getVectorMVacuumGripper01(),
          run.getVectorMMultiProcessing01(), run.getVectorMHighBay01()};
      double hours = (p.getSimulationDays() * 1440.0 + p.getSimulationHours() * 60.0
          + p.getSimulationMinutes()) / 60.0;
      index.add(new IndexEntry(id, RunVector.distanceVector(run.getVectorG(), m), hours,
          run.getGeneratedPackages(), run.getTotalEnergy()));
      count++;
    }
    LOG.info("Run index loaded with " + count + " runs");
    return count;
  }
}
