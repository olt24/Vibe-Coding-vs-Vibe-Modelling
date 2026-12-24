package gui;

import gui.logic.RunComparison;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class RunComparisonTest {

  @Test
  void roundsToOneDecimalHalfUp() {
    assertEquals("548.6", RunComparison.oneDecimal((800.0 + 514.2857 + 900.0 + 514.2857 + 252.6316 + 310.3448) / 6));
    assertEquals("302.0", RunComparison.oneDecimal(302.0134));
    assertEquals("857.1", RunComparison.oneDecimal(857.142857));
    assertEquals("0.3", RunComparison.oneDecimal(0.25));
    assertEquals("10.0", RunComparison.oneDecimal(9.96));
    assertEquals("0.0", RunComparison.oneDecimal(0));
  }
}
