/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class MachineFormatTest {

  @Test
  void readsBooleansAndTheBeltDirection() {
    assertEquals("yes", MachineFormat.yesNo(true));
    assertEquals("no", MachineFormat.yesNo(false));
    assertEquals("forward", MachineFormat.direction(true));
    assertEquals("backward", MachineFormat.direction(false));
  }

  @Test
  void givesOneValuePerAxisAndPrefersTheFirstNamed() {
    assertEquals("up", MachineFormat.axis(true, false, "up", "down"));
    assertEquals("down", MachineFormat.axis(false, true, "up", "down"));
    assertEquals("none", MachineFormat.axis(false, false, "up", "down"));
    assertEquals("up", MachineFormat.axis(true, true, "up", "down"));
  }

  @Test
  void writesAnglesAndTemperaturesWithTwoDecimals() {
    assertEquals("343.53 °", MachineFormat.degrees(343.5294117647));
    assertEquals("0.00 °", MachineFormat.degrees(0));
    assertEquals("5.88 °", MachineFormat.degrees(5.8823));
    assertEquals("124.71 °", MachineFormat.degrees(124.70588));
    assertEquals("0.00 °", MachineFormat.degrees(359.9999999999), "360 degrees is 0");
    assertEquals("43.00 °C", MachineFormat.celsius(43));
    assertEquals("55.20 °C", MachineFormat.celsius(55.2));
    assertEquals("64.05 °C", MachineFormat.celsius(64.05));
  }

  @Test
  void writesMillimetres() {
    assertEquals("54 mm", MachineFormat.millimetres(54));
    assertEquals("-3 mm", MachineFormat.millimetres(-3));
  }
}
