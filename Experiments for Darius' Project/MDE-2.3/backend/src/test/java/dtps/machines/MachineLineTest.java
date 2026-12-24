package dtps.machines;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MachineLineTest {

  @Test
  void linePositionsFollowTable12() {
    int[] positions = MachineLine.linePositions(List.of("ConveyorBelt01", "HighBay01", "MultiProcessing01",
        "SortingLine01", "VacuumGripper01", "VacuumGripper02"));

    assertArrayEquals(new int[] {2, 5, 4, 0, 1, 3}, positions);
  }

  @Test
  void otherInstancesFollowInRegistrationOrder() {
    int[] positions = MachineLine.linePositions(
        List.of("HighBay02", "HighBay01", "ConveyorBelt07", "SortingLine01"));

    assertArrayEquals(new int[] {2, 1, 3, 0}, positions);
  }

  @Test
  void scheduleKeysIdentifyTheStations() {
    assertEquals("VacuumGripper02", MachineLine.stationOfScheduleKey("vacuumGripper2").orElseThrow().machineId());
    assertEquals(List.of("sortingLine", "vacuumGripper1", "conveyorBelt", "vacuumGripper2", "multiProcessing",
        "highBay"), MachineLine.STATIONS.stream().map(MachineLine.Station::scheduleKey).toList());
    assertEquals(List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing",
        "highBay"), MachineLine.STATIONS.stream().map(MachineLine.Station::slotKey).toList());
    assertTrue(MachineLine.stationOfScheduleKey("punchingMachine").isEmpty());
  }

  @Test
  void machineIdIsTheLastTopicSegment() {
    assertEquals("ConveyorBelt01", MachineLine.machineId("PLC/Island 1/ConveyorBelt/ConveyorBelt01"));
    assertEquals("HighBay01", MachineLine.machineId("HighBay01"));
  }
}
