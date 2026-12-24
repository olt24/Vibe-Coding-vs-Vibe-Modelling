package gui;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.sim.RunController;
import ftdt.sim.SharedRandom;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/*
 * A SimulatedGUI does not create the child components of a page, so the tests follow the bindings:
 * what the page hands to the form, what the form hands to a field, and what the form hands back.
 */
class SimulationGUITest extends FtdtMockTestSetup {

  private static final List<String> DEFAULTS =
      List.of("0", "2", "30", "2", "1.0", "1.0", "1.0", "1.0", "1.0", "1.0", "1.0");

  SimulationGUITest() {
    super(ClientSetup.of(1));
  }

  @BeforeEach
  void startTheBackend() {
    RunController.use(new RunController(() -> 0, LocalDateTime::now, new SharedRandom(7)));
    // the backend creates the singleton when it starts
    getBackend().activate();
    FtdtManager.getSimulationService();
  }

  @AfterEach
  void restore() {
    RunController.use(null);
  }

  private Simulation openPage() {
    getClients(0).activate();
    Simulation page = new Simulation();
    page.init();
    return page;
  }

  private static SimulationParameterForm form(Simulation page) {
    SimulationParameterForm form = new SimulationParameterForm();
    form.setSimulationDays(page.getParameterFormSimulationDays());
    form.setSimulationHours(page.getParameterFormSimulationHours());
    form.setSimulationMinutes(page.getParameterFormSimulationMinutes());
    form.setSpeedMultiplier(page.getParameterFormSpeedMultiplier());
    form.setPackageGenerationInterval(page.getParameterFormPackageGenerationInterval());
    form.setMSortingLine01(page.getParameterFormMSortingLine01());
    form.setMVacuumGripper02(page.getParameterFormMVacuumGripper02());
    form.setMConveyorBelt01(page.getParameterFormMConveyorBelt01());
    form.setMVacuumGripper01(page.getParameterFormMVacuumGripper01());
    form.setMMultiProcessing01(page.getParameterFormMMultiProcessing01());
    form.setMHighBay01(page.getParameterFormMHighBay01());
    form.setRestore(page::parameterFormRestore);
    form.init();
    return form;
  }

  private static List<String> values(Simulation page) {
    return List.of(page.getSimulationDays(), page.getSimulationHours(), page.getSimulationMinutes(),
        page.getSpeedMultiplier(), page.getPackageGenerationInterval(), page.getMSortingLine01(),
        page.getMVacuumGripper02(), page.getMConveyorBelt01(), page.getMVacuumGripper01(),
        page.getMMultiProcessing01(), page.getMHighBay01());
  }

  private static void changeEverything(Simulation page) {
    page.setSimulationDays("1");
    page.setSimulationHours("3");
    page.setSimulationMinutes("5");
    page.setSpeedMultiplier("100");
    page.setPackageGenerationInterval("2,5");
    page.setMSortingLine01("1.1");
    page.setMVacuumGripper02("1.2");
    page.setMConveyorBelt01("1.3");
    page.setMVacuumGripper01("1.4");
    page.setMMultiProcessing01("1.5");
    page.setMHighBay01("1.6");
  }

  private static SimulationRun activeRun() {
    return FtdtManager.getSimulationRunSure(FtdtManager.getSimulationService().getActiveRunId());
  }

  @Test
  void theStopButtonSaysThatTheResultsAreKept() {
    assertEquals("Stop run and keep results", openPage().getStopButtonLabel());
  }

  @Test
  void opensWithTheDefaultsAndTheirDurations() {
    Simulation page = openPage();

    assertEquals(DEFAULTS, values(page));
    SimulationParameterForm form = form(page);
    assertEquals("T = 150 min", form.getTotalDurationValue());
    assertEquals("Real duration: 4500 s", form.getRealDurationValue());
    assertFalse(page.getStartButtonDisabled());
    assertTrue(page.getStopButtonDisabled());
    assertEquals("", page.getStatusMessageValue());
  }

  @Test
  void theDurationsFollowTheEntries() {
    Simulation page = openPage();

    page.setParameterFormSimulationMinutes("31");

    SimulationParameterForm form = form(page);
    assertEquals("T = 151 min", form.getTotalDurationValue());
    assertEquals("Real duration: 4530 s", form.getRealDurationValue());
  }

  /* The button is in the form, but only the page can change the values: nothing is copied by hand. */
  @Test
  void restoreDefaultsSetsAllElevenValuesBack() {
    Simulation page = openPage();
    changeEverything(page);

    form(page).restoreButtonLeftClick(null);

    assertEquals(DEFAULTS, values(page));
    assertEquals("Real duration: 4500 s", form(page).getRealDurationValue());
  }

  @Test
  void anEntryOutsideItsRangeIsMarkedAndBlocksStarting() {
    Simulation page = openPage();
    page.setMHighBay01("2.5");

    RunParameterField field = new RunParameterField();
    field.setKind(RunInput.MULTIPLIER);
    field.setEntry(page.getParameterFormMHighBay01());
    field.init();
    assertTrue(field.getGuard0Condition());
    assertEquals("Allowed: 0.5 to 2.0 with one decimal", field.getFieldErrorValue());
    field.setEntry("2.0");
    assertFalse(field.getGuard0Condition());
    assertTrue(page.getStartButtonDisabled());

    page.startButtonLeftClick(null);
    assertFalse(FtdtManager.getSimulationService().isRunActive());

    page.setMHighBay01("2.0");
    assertFalse(page.getStartButtonDisabled());
    page.setSimulationHours("0");
    page.setSimulationMinutes("0");
    assertTrue(page.getStartButtonDisabled(), "T = 0");
  }

  @Test
  void startsARunWithTheEnteredParameters() {
    Simulation page = openPage();
    changeEverything(page);

    page.startButtonLeftClick(null);

    SimulationService service = FtdtManager.getSimulationService();
    assertTrue(service.isRunActive(), service.getStatusMessage());
    assertTrue(page.getStartButtonDisabled());
    assertFalse(page.getStopButtonDisabled());
    getBackend().activate();
    SimulationRun run = activeRun();
    assertEquals(1, run.getParams().getSimulationDays());
    assertEquals(3, run.getParams().getSimulationHours());
    assertEquals(5, run.getParams().getSimulationMinutes());
    assertEquals(100, run.getParams().getSpeedMultiplier());
    assertEquals(2.5, run.getParams().getPackageGenerationInterval());
    assertEquals(List.of(1.1, 1.2, 1.3, 1.4, 1.5, 1.6),
        new ArrayList<>(run.getParams().getMachinePowerMultipliersList()));
  }

  @Test
  void aSecondStartWhileARunIsActiveShowsTheRejection() {
    Simulation page = openPage();
    page.startButtonLeftClick(null);
    long first = FtdtManager.getSimulationService().getActiveRunId();

    page.startButtonLeftClick(null);

    assertEquals("A run is already active. Stop it before starting another one.", page.getStatusMessageValue());
    assertEquals(first, FtdtManager.getSimulationService().getActiveRunId());
    getBackend().activate();
    assertEquals(1, FtdtManager.getSimulationRunList().size());
  }

  @Test
  void stopsTheActiveRun() {
    Simulation page = openPage();
    page.startButtonLeftClick(null);

    page.stopButtonLeftClick(null);

    assertFalse(FtdtManager.getSimulationService().isRunActive());
    assertFalse(page.getStartButtonDisabled());
    assertTrue(page.getStopButtonDisabled());
    assertEquals("", page.getStatusMessageValue());
  }
}
