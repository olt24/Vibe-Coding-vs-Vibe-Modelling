/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

class DashboardRulesTest {

  private static List<Boolean> bands(int score) {
    return List.of(HealthBand.isUnknown(score), HealthBand.isGood(score), HealthBand.isFair(score),
        HealthBand.isPoor(score));
  }

  @Test
  void everyScoreFallsIntoExactlyOneCase() {
    assertEquals(List.of(true, false, false, false), bands(-1));
    for (int score : new int[] {100, 80}) {
      assertEquals(List.of(false, true, false, false), bands(score), "score " + score);
    }
    for (int score : new int[] {79, 50}) {
      assertEquals(List.of(false, false, true, false), bands(score), "score " + score);
    }
    for (int score : new int[] {49, 25, 0}) {
      assertEquals(List.of(false, false, false, true), bands(score), "score " + score);
    }
  }

  @Test
  void writesTotalsWithTwoDecimals() {
    assertEquals("41000.00 g", MachineFormat.grams(41_000.0));
    assertEquals("109.21 kWh", MachineFormat.kilowattHours(109.21));
    assertEquals("0.00 g", MachineFormat.grams(0));
    assertEquals("80.05 g", MachineFormat.grams(80.05));
    assertEquals("0.10 kWh", MachineFormat.kilowattHours(0.1));
    assertEquals("67 %", MachineFormat.percent(67));
  }

  @Test
  void findsNoMachineWithoutAList() {
    assertNull(MachineOrder.atLinePosition(null, 0));
    assertNull(MachineOrder.atLinePosition(List.of(), 3));
  }

  @Test
  void writesLargeTotals() {
    assertEquals("123456789.13 g", MachineFormat.grams(123_456_789.125));
    assertEquals("3000000000.00 g", MachineFormat.grams(3_000_000_000.0));
  }
}
