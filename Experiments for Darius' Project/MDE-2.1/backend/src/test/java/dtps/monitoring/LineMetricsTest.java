/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class LineMetricsTest {

  private static void count(LineMetrics metrics, MachineSnapshot machine, int times) {
    for (int i = 0; i < times; i++) {
      metrics.count(machine);
    }
  }

  @Test
  void addsAWholeStepAtEveryHundredthMessageOfAMachine() {
    var metrics = new LineMetrics();
    var belt = new MachineSnapshot(MachineKind.CONVEYOR_BELT, "a", "a", 0.8, 0.001);
    var bay = new MachineSnapshot(MachineKind.HIGH_BAY, "b", "b", 1.4, 0.006);

    count(metrics, belt, 99);
    count(metrics, bay, 99); // 198 messages, but no machine has 100
    assertEquals(0.0, metrics.co2Grams());
    assertEquals(0.0, metrics.electricityKwh());

    count(metrics, belt, 1);
    assertEquals(80.0, metrics.co2Grams(), 1e-9);
    assertEquals(0.1, metrics.electricityKwh(), 1e-9);

    count(metrics, bay, 1);
    count(metrics, belt, 199);
    assertEquals(80 + 140 + 80, metrics.co2Grams(), 1e-9);
    assertEquals(0.1 + 0.6 + 0.1, metrics.electricityKwh(), 1e-9);
    assertEquals(299, belt.acceptedMessages());
  }
}
