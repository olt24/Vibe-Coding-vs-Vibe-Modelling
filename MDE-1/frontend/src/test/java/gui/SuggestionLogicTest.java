package gui;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

/** Names and texts of the parameter suggestions. */
class SuggestionLogicTest {

  @Test
  void theParametersAreGAndTheSixMachinesInProcessOrder() {
    assertEquals(7, SuggestionLogic.parameterCount());
    assertEquals("g", SuggestionLogic.parameterName(0));
    assertEquals("m SortingLine01", SuggestionLogic.parameterName(1));
    assertEquals("m VacuumGripper02", SuggestionLogic.parameterName(2));
    assertEquals("m ConveyorBelt01", SuggestionLogic.parameterName(3));
    assertEquals("m VacuumGripper01", SuggestionLogic.parameterName(4));
    assertEquals("m MultiProcessing01", SuggestionLogic.parameterName(5));
    assertEquals("m HighBay01", SuggestionLogic.parameterName(6));
    assertEquals(4, SuggestionLogic.positionOf("m VacuumGripper01"));
    assertEquals(-1, SuggestionLogic.positionOf("x"));
  }

  @Test
  void theGoalsHaveLabels() {
    assertEquals("Most packages per hour", SuggestionLogic.goalLabel(SuggestionLogic.MAX_PACKAGES));
    assertEquals("Least energy per hour", SuggestionLogic.goalLabel(SuggestionLogic.MIN_ENERGY_HOUR));
    assertEquals("Least energy per package",
        SuggestionLogic.goalLabel(SuggestionLogic.MIN_ENERGY_PACKAGE));
    assertEquals("", SuggestionLogic.goalLabel("x"));
    assertEquals("Suggestion for the goal: Least energy per hour",
        SuggestionLogic.goalInfo(SuggestionLogic.MIN_ENERGY_HOUR));
  }

  @Test
  void aSuggestionBecomesTheElevenStringsOfTheForm() {
    String[] values = SuggestionLogic.formStrings(0, 3, 45, 7, 2.6,
        new double[] {1.1, 1.2, 1.3, 1.4, 1.5, 2.0});
    assertArrayEquals(new String[] {"0", "3", "45", "7", "2.6", "1.1", "1.2", "1.3", "1.4",
        "1.5", "2.0"}, values);
  }
}
