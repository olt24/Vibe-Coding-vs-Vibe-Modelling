package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The run parameter form (SIM-1, SIM-2) with initialised generated state. */
class SimulationParameterFormTest extends FtdtMockTestSetup {

  SimulationParameterFormTest() {
    super(ClientSetup.of(1));
  }

  private SimulationParameterForm openForm() {
    getClients(0).activate();
    SimulationParameterForm form = new SimulationParameterForm();
    form.init();
    return form;
  }

  private static void assertDefaults(SimulationParameterForm f) {
    assertEquals("0", f.getDaysEntry());
    assertEquals("2", f.getHoursEntry());
    assertEquals("30", f.getMinutesEntry());
    assertEquals("2", f.getSpeedEntry());
    assertEquals("1.0", f.getIntervalEntry());
    assertEquals("1.0", f.getSortingLine01Entry());
    assertEquals("1.0", f.getVacuumGripper02Entry());
    assertEquals("1.0", f.getConveyorBelt01Entry());
    assertEquals("1.0", f.getVacuumGripper01Entry());
    assertEquals("1.0", f.getMultiProcessing01Entry());
    assertEquals("1.0", f.getHighBay01Entry());
  }

  @Test
  void startsWithTheDefaults() {
    assertDefaults(openForm());
  }

  @Test
  void showsTheDurationsOfTheDefaults() {
    SimulationParameterForm f = openForm();
    assertEquals("Simulated duration T: 150 minutes", f.getDurationLine());
    assertEquals("Real duration: 4500 seconds", f.getRealDurationLine());
    assertFalse(f.hasError());
    assertEquals("", f.getErrorText());
  }

  @Test
  void theDurationsFollowEveryInput() {
    SimulationParameterForm f = openForm();
    f.setMinutesEntry("31");
    assertEquals("Simulated duration T: 151 minutes", f.getDurationLine());
    assertEquals("Real duration: 4530 seconds", f.getRealDurationLine());
    f.setSpeedEntry("10");
    assertEquals("Real duration: 906 seconds", f.getRealDurationLine());
    f.setDaysEntry("1");
    assertEquals("Simulated duration T: " + (1440 + 151) + " minutes", f.getDurationLine());
    f.setHoursEntry("0");
    f.setMinutesEntry("1");
    f.setSpeedEntry("500");
    assertEquals("Simulated duration T: 1441 minutes", f.getDurationLine());
  }

  @Test
  void invalidInputIsReportedAndTheDurationsShowADash() {
    SimulationParameterForm f = openForm();
    f.setSpeedEntry("501");
    assertTrue(f.hasError());
    assertTrue(f.getErrorText().contains("speed multiplier"));
    assertTrue(f.getErrorText().contains("between 1 and 500"));
    f.setSpeedEntry("abc");
    assertTrue(f.hasError());
    assertEquals("Real duration: -", f.getRealDurationLine());
    assertEquals("Simulated duration T: 150 minutes", f.getDurationLine());
    f.setSpeedEntry("");
    assertTrue(f.hasError());
    f.setSpeedEntry("2");
    f.setMinutesEntry("");
    assertTrue(f.hasError());
    assertEquals("Simulated duration T: -", f.getDurationLine());
  }

  @Test
  void everyInputIsChecked() {
    SimulationParameterForm f = openForm();
    f.setDaysEntry("366");
    assertTrue(f.getErrorText().contains("Days"));
    f.setDaysEntry("0");
    f.setHoursEntry("24");
    assertTrue(f.getErrorText().contains("Hours"));
    f.setHoursEntry("2");
    f.setMinutesEntry("60");
    assertTrue(f.getErrorText().contains("Minutes"));
    f.setMinutesEntry("30");
    f.setIntervalEntry("5.5");
    assertTrue(f.getErrorText().contains("interval"));
    f.setIntervalEntry("1.25");
    assertTrue(f.getErrorText().contains("one decimal"));
    f.setIntervalEntry("1.0");
    assertFalse(f.hasError());

    f.setSortingLine01Entry("0.4");
    assertTrue(f.getErrorText().contains("SortingLine01"));
    f.setSortingLine01Entry("1.0");
    f.setVacuumGripper02Entry("2.1");
    assertTrue(f.getErrorText().contains("VacuumGripper02"));
    f.setVacuumGripper02Entry("1.0");
    f.setConveyorBelt01Entry("x");
    assertTrue(f.getErrorText().contains("ConveyorBelt01"));
    f.setConveyorBelt01Entry("1.0");
    f.setVacuumGripper01Entry("3");
    assertTrue(f.getErrorText().contains("VacuumGripper01"));
    f.setVacuumGripper01Entry("1.0");
    f.setMultiProcessing01Entry("0");
    assertTrue(f.getErrorText().contains("MultiProcessing01"));
    f.setMultiProcessing01Entry("1.0");
    f.setHighBay01Entry("2.05");
    assertTrue(f.getErrorText().contains("HighBay01"));
    f.setHighBay01Entry("2.0");
    assertFalse(f.hasError());
  }

  @Test
  void multipliersAreInProcessOrder() {
    SimulationParameterForm f = openForm();
    f.setSortingLine01Entry("0.5");
    f.setVacuumGripper02Entry("0.6");
    f.setConveyorBelt01Entry("0.7");
    f.setVacuumGripper01Entry("0.8");
    f.setMultiProcessing01Entry("0.9");
    f.setHighBay01Entry("1.1");
    assertEquals("0.5,0.6,0.7,0.8,0.9,1.1", String.join(",", f.getMultiplierEntries()));
  }

  @Test
  void restoreDefaultsResetsAllElevenValuesWithOneAction() {
    SimulationParameterForm f = openForm();
    f.setDaysEntry("3");
    f.setHoursEntry("5");
    f.setMinutesEntry("7");
    f.setSpeedEntry("99");
    f.setIntervalEntry("4.5");
    f.setSortingLine01Entry("0.5");
    f.setVacuumGripper02Entry("0.6");
    f.setConveyorBelt01Entry("0.7");
    f.setVacuumGripper01Entry("1.9");
    f.setMultiProcessing01Entry("2.0");
    f.setHighBay01Entry("junk");
    assertTrue(f.hasError());

    f.restoreDefaults().accept(null);

    assertDefaults(f);
    assertFalse(f.hasError());
    assertEquals("Simulated duration T: 150 minutes", f.getDurationLine());
    assertEquals("Real duration: 4500 seconds", f.getRealDurationLine());
  }

  @Test
  void anotherPageCanPrefillTheForm() {
    getClients(0).activate();
    SimulationParameterForm f = new SimulationParameterForm();
    f.setMinutesEntry("45"); // given as a parameter before the form starts
    f.setIntervalEntry("2.5");
    f.setHighBay01Entry("1.4");
    f.init();
    assertEquals("45", f.getMinutesEntry());
    assertEquals("2.5", f.getIntervalEntry());
    assertEquals("1.4", f.getHighBay01Entry());
    assertEquals("2", f.getHoursEntry(), "the rest keeps the defaults");
    assertEquals("Simulated duration T: 165 minutes", f.getDurationLine());
    assertEquals("Real duration: 4950 seconds", f.getRealDurationLine());
  }
}
