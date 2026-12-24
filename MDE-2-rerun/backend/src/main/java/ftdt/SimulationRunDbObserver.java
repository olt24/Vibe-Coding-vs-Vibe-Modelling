package ftdt;

import jsweet.lang.Erased;

/**
 * Stores an entry added to a list of a run by writing the list as it now is. The generated version
 * reads the stored list first and inserts the entry at its index, which costs an extra read and
 * requires that every earlier entry has been stored one by one. {@code ftdt.sim.RunStore} relies on
 * this to write a series of thousands of entries once.
 */
@Erased
public class SimulationRunDbObserver extends SimulationRunDbObserverTOP {

  @Override
  public void notifyAddPackagesPerHour(SimulationRun run, Integer added, int index) {
    FtdtDAOFactory.getSimulationRunDAO().updatePackagesPerHour(run.getGemId(), run.getPackagesPerHourList());
  }

  @Override
  public void notifyAddEnergySeries(SimulationRun run, Double added, int index) {
    FtdtDAOFactory.getSimulationRunDAO().updateEnergySeries(run.getGemId(), run.getEnergySeriesList());
  }

  @Override
  public void notifyAddEnergySeriesMinutes(SimulationRun run, Double added, int index) {
    FtdtDAOFactory.getSimulationRunDAO().updateEnergySeriesMinutes(run.getGemId(), run.getEnergySeriesMinutesList());
  }
}
