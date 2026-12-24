package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertNull;

import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The rows and texts of the parameter suggestions (SRS OPT-4, OPT-5). */
class SuggestionRulesTest {

  private static final List<Double> CURRENT = Arrays.asList(1.0, 1.1, 1.2, 1.3, 1.4, 1.5);
  private static final List<Double> SUGGESTED = Arrays.asList(0.5, 0.6, 0.7, 0.8, 0.9, 2.0);

  private static List<List<String>> rows(boolean fixG, boolean... fixM) {
    boolean[] flags = new boolean[6];
    for (int i = 0; i < fixM.length; i++) {
      flags[i] = fixM[i];
    }
    return SuggestionRules.rows(fixG, flags, 2.3, CURRENT, 3.4, SUGGESTED);
  }

  @Test
  void withGFixedThereAreSixRowsAndNoneForG() {
    List<List<String>> rows = rows(true);
    assertEquals(6, rows.size());
    assertEquals("SortingLine01 multiplier m", rows.get(0).get(0));
    assertEquals("HighBay01 multiplier m", rows.get(5).get(0));
  }

  @Test
  void withNothingFixedThereAreSevenRowsGFirst() {
    List<List<String>> rows = rows(false);
    assertEquals(7, rows.size());
    assertEquals(Arrays.asList("Package generation interval g", "2.3", "3.4"), rows.get(0));
    assertEquals(Arrays.asList("SortingLine01 multiplier m", "1.0", "0.5"), rows.get(1));
    assertEquals(Arrays.asList("HighBay01 multiplier m", "1.5", "2.0"), rows.get(6));
  }

  @Test
  void everythingFixedGivesNoRows() {
    assertEquals(0, rows(true, true, true, true, true, true, true).size());
  }

  @Test
  void aFixedMachineIsLeftOutInProcessOrder() {
    // the second machine in process order is VacuumGripper02
    List<List<String>> rows = rows(true, false, true);
    assertEquals(5, rows.size());
    for (List<String> row : rows) {
      assertEquals(false, row.get(0).startsWith("VacuumGripper02"));
    }
  }

  @Test
  void valuesAreShownWithOneDecimal() {
    List<List<String>> rows = SuggestionRules.rows(false, new boolean[6], 2.0, CURRENT, 5.0,
        SUGGESTED);
    assertEquals("2.0", rows.get(0).get(1));
    assertEquals("5.0", rows.get(0).get(2));
  }

  @Test
  void theRowsAreANewListAtEveryCall() {
    assertNotSame(rows(false), rows(false));
    assertNotSame(SuggestionRules.header(), SuggestionRules.header());
  }

  @Test
  void theGoalsHaveLabelsAndTheHeaderThreeColumns() {
    assertEquals(3, SuggestionRules.goalCount());
    assertEquals("Most packages per hour", SuggestionRules.goalLabel(0));
    assertEquals("Least energy per hour", SuggestionRules.goalLabel(1));
    assertEquals("Least energy per package", SuggestionRules.goalLabel(2));
    assertEquals("Most packages per hour", SuggestionRules.goalLabel(9));
    assertEquals(3, SuggestionRules.header().size());
  }

  @Test
  void entryTextsPassTheValidationOfTheForm() {
    String g = SuggestionRules.decimalEntry(2.3);
    String m = SuggestionRules.decimalEntry(0.7);
    String[] multipliers = {m, m, m, m, m, m};
    assertEquals("2.3", g);
    assertEquals("0.7", m);
    assertEquals("30", SuggestionRules.wholeEntry(30));
    assertNull(SimulationFormRules.firstError(SuggestionRules.wholeEntry(0),
        SuggestionRules.wholeEntry(2), SuggestionRules.wholeEntry(30),
        SuggestionRules.wholeEntry(20), g, multipliers));
    assertNotNull(SimulationFormRules.firstError("0", "2", "30", "20", "9.9", multipliers));
  }

  @Test
  void theKeepLabelNamesTheMachine() {
    assertEquals("keep m of SortingLine01 fixed", SuggestionRules.keepLabel(0));
    assertEquals("keep m of HighBay01 fixed", SuggestionRules.keepLabel(5));
  }
}
