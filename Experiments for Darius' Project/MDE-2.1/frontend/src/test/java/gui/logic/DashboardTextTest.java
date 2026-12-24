/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import static org.junit.jupiter.api.Assertions.assertEquals;

class DashboardTextTest {

  @ParameterizedTest
  @CsvSource({"-1,N/A", "0,0 %", "25,25 %", "67,67 %", "100,100 %"})
  void showsTheHealthScoreAsAPercentageOrNotAvailable(int score, String shown) {
    assertEquals(shown, DashboardText.healthText(score));
  }

  @ParameterizedTest
  @CsvSource({"100,Good", "81,Good", "80,Good", "79,Fair", "51,Fair", "50,Fair", "49,Poor", "1,Poor",
      "0,Poor", "-1,''"})
  void aKnownScoreIsInExactlyOneBand(int score, String band) {
    assertEquals("Good".equals(band), DashboardText.isGood(score));
    assertEquals("Fair".equals(band), DashboardText.isFair(score));
    assertEquals("Poor".equals(band), DashboardText.isPoor(score));
  }

  @Test
  void showsTheTotalsWithTwoDecimalsAndTheirUnits() {
    assertEquals("0.00 g", DashboardText.grams(0));
    assertEquals("0.00 kWh", DashboardText.kilowattHours(0));
    assertEquals("41000.00 g", DashboardText.grams(41000));
    // the energy total of one pass as the backend adds it up
    assertEquals("109.21 kWh", DashboardText.kilowattHours(109.21000000000001));
    assertEquals("123456789012.35 g", DashboardText.grams(123456789012.345));
  }
}
