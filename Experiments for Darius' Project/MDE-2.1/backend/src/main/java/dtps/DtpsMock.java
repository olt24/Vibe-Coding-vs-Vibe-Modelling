/* (c) https://github.com/MontiCore/monticore */

package dtps;

import dtps.gemlists.MonitoringMachineGemList;
import dtps.gemlists.SimMachineGemList;
import umlp.backendrte.common.GemList;
import umlp.backendrte.common.ReadOnlyGemList;

import java.util.ArrayList;
import java.util.List;

/**
 * Completes the generated test mock. MontiGem 7.9.0 leaves the list of an abstract class
 * unimplemented in the mock, also for the list command of a simulated client; the real
 * manager builds it from the lists of the subclasses, which is repeated here for each of
 * the abstract classes {@code MonitoringMachine} and {@code SimMachine}.
 */
@jsweet.lang.Erased
public class DtpsMock extends DtpsMockTOP {

  @Override
  protected GemList<MonitoringMachine> _doGetMonitoringMachineList() {
    List<Long> ids = new ArrayList<>();
    ids.addAll(_doGetMonitoringSortingLineList().getIDs());
    ids.addAll(_doGetMonitoringVacuumGripperList().getIDs());
    ids.addAll(_doGetMonitoringConveyorBeltList().getIDs());
    ids.addAll(_doGetMonitoringMultiProcessingList().getIDs());
    ids.addAll(_doGetMonitoringHighBayList().getIDs());
    return new ReadOnlyGemList<>(new MonitoringMachineGemList(ids).build().get());
  }

  @Override
  protected GemList<SimMachine> _doGetSimMachineList() {
    List<Long> ids = new ArrayList<>();
    ids.addAll(_doGetSimSortingLineList().getIDs());
    ids.addAll(_doGetSimVacuumGripperList().getIDs());
    ids.addAll(_doGetSimConveyorBeltList().getIDs());
    ids.addAll(_doGetSimMultiProcessingList().getIDs());
    ids.addAll(_doGetSimHighBayList().getIDs());
    return new ReadOnlyGemList<>(new SimMachineGemList(ids).build().get());
  }
}
