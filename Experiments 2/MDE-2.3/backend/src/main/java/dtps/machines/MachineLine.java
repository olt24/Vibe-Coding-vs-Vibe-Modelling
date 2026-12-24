package dtps.machines;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;

/** The production line of SRS Table 1.2. */
public final class MachineLine {

  /** One machine of the line with the keys that identify it in schedules and run configurations. */
  public record Station(String machineId, String scheduleKey, String slotKey) {
  }

  /** In line order. */
  public static final List<Station> STATIONS = List.of(
      new Station("SortingLine01", "sortingLine", "sortingLine"),
      new Station("VacuumGripper01", "vacuumGripper1", "vacuumGripper-1"),
      new Station("ConveyorBelt01", "conveyorBelt", "conveyorBelt"),
      new Station("VacuumGripper02", "vacuumGripper2", "vacuumGripper-2"),
      new Station("MultiProcessing01", "multiProcessing", "multiProcessing"),
      new Station("HighBay01", "highBay", "highBay"));

  private MachineLine() {
  }

  /** The machine ID is the last segment of a machine's topic. */
  public static String machineId(String topic) {
    return topic.substring(topic.lastIndexOf('/') + 1);
  }

  public static Optional<Station> stationOfScheduleKey(String scheduleKey) {
    return STATIONS.stream().filter(station -> station.scheduleKey().equals(scheduleKey)).findFirst();
  }

  /**
   * Positions in line order: the machines of the line first, in line order, then all others in
   * registration order.
   *
   * @param machineIds machine IDs in registration order
   * @return for each of them its position, counted from 0
   */
  public static int[] linePositions(List<String> machineIds) {
    List<Integer> order = new ArrayList<>();
    for (int i = 0; i < machineIds.size(); i++) {
      order.add(i);
    }
    // the sort is stable, so machines outside the line keep their registration order
    order.sort(Comparator.comparingInt(i -> rank(machineIds.get(i))));
    int[] positions = new int[machineIds.size()];
    for (int position = 0; position < order.size(); position++) {
      positions[order.get(position)] = position;
    }
    return positions;
  }

  private static int rank(String machineId) {
    for (int i = 0; i < STATIONS.size(); i++) {
      if (STATIONS.get(i).machineId().equals(machineId)) {
        return i;
      }
    }
    return STATIONS.size();
  }
}
