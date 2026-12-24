/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.MachineState;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.EnumSource;

import static org.junit.jupiter.api.Assertions.assertEquals;

class MachineTextTest {

  @ParameterizedTest
  @EnumSource(MachineState.class)
  void everyStateIsNamed(MachineState state) {
    assertEquals(state.name(), MachineText.stateName(state));
  }

  @Test
  void booleansReadYesOrNoAndTheBeltDirectionForwardOrBackward() {
    assertEquals("yes", MachineText.yesNo(true));
    assertEquals("no", MachineText.yesNo(false));
    assertEquals("forward", MachineText.direction(true));
    assertEquals("backward", MachineText.direction(false));
  }

  @ParameterizedTest
  @CsvSource({"false,false,none", "true,false,up", "false,true,down", "true,true,up"})
  void anAxisIsOneValueAndItsFirstSignalWins(boolean up, boolean down, String shown) {
    assertEquals(shown, MachineText.axis(up, down, "up", "down"));
  }

  @ParameterizedTest
  @CsvSource({"0,0.00", "296.4705882352941,296.47", "124.70588235294116,124.71", "343.5294,343.53",
      "47.5,47.50", "65,65.00", "43.05,43.05", "0.005,0.01", "9.999,10.00", "-1.5,-1.50", "-0.001,0.00"})
  void showsTwoDecimals(double value, String shown) {
    assertEquals(shown, MachineText.twoDecimals(value));
  }

  /** The CO2 total grows without end: no number DTPS can reach may wrap around. */
  @ParameterizedTest
  @CsvSource({"21474836.47,21474836.47", "21474836.48,21474836.48", "41000000.5,41000000.50",
      "123456789012.345,123456789012.35", "9999999999.999,10000000000.00", "-123456789012.5,-123456789012.50"})
  void showsLargeNumbersWithTwoDecimals(double value, String shown) {
    assertEquals(shown, MachineText.twoDecimals(value));
  }

  @Test
  void addsTheUnits() {
    assertEquals("47.50 °C", MachineText.celsius(47.5));
    assertEquals("296.47°", MachineText.degrees(296.4705882));
    assertEquals("0 mm", MachineText.millimetres(0));
    assertEquals("124 mm", MachineText.millimetres(124));
  }
}
