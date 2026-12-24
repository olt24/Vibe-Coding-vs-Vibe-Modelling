package dtps;

import dtps.gemlists.MonitoringMachineGemList;
import umlp.backendrte.common.GemList;
import umlp.backendrte.common.ReadOnlyGemList;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

/**
 * Completes the generated in-memory manager of the mock test setup. It leaves the list of an abstract
 * class unimplemented, although the database-backed manager and the clients support it.
 */
public class DtpsMock extends DtpsMockTOP {

  /** Same as the database-backed manager: the union of the lists of the five machine classes. */
  @Override
  protected GemList<MonitoringMachine> _doGetMonitoringMachineList() {
    List<Long> ids = new ArrayList<>(Stream.of(
            _doGetMonitoringSortingLineList(),
            _doGetMonitoringVacuumGripperList(),
            _doGetMonitoringConveyorBeltList(),
            _doGetMonitoringMultiProcessingList(),
            _doGetMonitoringHighBayList())
        .flatMap(list -> list.stream().map(MonitoringMachine::getGemId))
        .toList());
    return new ReadOnlyGemList<>(new MonitoringMachineGemList(ids).build().orElseThrow());
  }
}
