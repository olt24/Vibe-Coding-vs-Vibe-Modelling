/* (c) https://github.com/MontiCore/monticore */

package gui;

import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * A missing stylesheet breaks neither compilation nor any other test, so it goes unnoticed; one has
 * been lost from the sources by a build step before. The state colours and dashboard bands are
 * requirements, so their stylesheets are checked here.
 */
class StylesheetsTest {

  /** Gradle runs the tests in the frontend project directory. */
  private static final Path GUI = Path.of("src/main/gui/gui");

  private static void assertRules(String stylesheet, String... rules) throws IOException {
    Path file = GUI.resolve(stylesheet);
    assertTrue(Files.isRegularFile(file), "missing stylesheet " + file.toAbsolutePath());
    String content = Files.readString(file, StandardCharsets.UTF_8);
    for (String rule : rules) {
      assertTrue(content.contains(rule), stylesheet + " lacks " + rule);
    }
  }

  @Test
  void everyStateHasItsColour() throws IOException {
    for (String state : List.of("stopped", "running", "uninitialized-idle", "initialized-idle",
        "uninitialized-active", "initialized-active", "error")) {
      assertRules("common/StateBadge.scss", "var(--state-" + state + ")");
      String global = Files.readString(Path.of("config/src/styles.scss"), StandardCharsets.UTF_8);
      assertTrue(global.contains("--state-" + state + ": light-dark("), "no colours for " + state);
    }
  }

  @Test
  void theSimulationOverviewKeepsItsStyles() throws IOException {
    assertRules("simulation/NewRunForm.scss", ".problemText", ".machineRow");
    assertRules("simulation/RunEstimateView.scss", ".longRunText");
    assertRules("simulation/RunList.scss", ".runTable", "--run-columns");
    assertRules("simulation/RunRow.scss", "var(--run-columns)");
  }

  /** The file components are hand-written throughout; without a file they silently do nothing. */
  @Test
  void theFileComponentsKeepTheirSources() throws IOException {
    for (String component : List.of("common/FileDownloadButton", "common/FileUploadButton")) {
      assertRules(component + ".scss", ".fileButton");
      assertRules(component + ".html", "fileButton");
      assertRules(component + ".ts", "templateUrl");
    }
    assertRules("simulation/RunImport.scss", ".importProblem");
  }

  @Test
  void theCalendarKeepsItsStyles() throws IOException {
    String global = Files.readString(Path.of("config/src/styles.scss"), StandardCharsets.UTF_8);
    for (String key : List.of("sortingLine", "vacuumGripper1", "conveyorBelt", "vacuumGripper2",
        "multiProcessing", "highBay")) {
      assertTrue(global.contains("--key-" + key + ": light-dark("), "no colours for " + key);
      assertRules("scheduling/CalendarChip.scss", "var(--key-" + key + ")");
    }
    assertRules("scheduling/MonthCalendar.scss", ".weekRow", "repeat(7,");
    assertRules("scheduling/CalendarDay.scss", ".outsideNumber");
    assertRules("scheduling/NewScheduleForm.scss", ".problemText");
    assertRules("scheduling/TimePlanner.scss", ".apexcharts-area", ".apexcharts-xaxis-label", "--planning-columns", ".draftBox");
    assertRules("scheduling/PlanningSchedule.scss", "var(--planning-columns)");
    assertRules("scheduling/ScheduleBoard.scss", ".watchColumn", ".calendarPlace", ".listPlace");
    assertRules("scheduling/NextEntry.scss", ".nextTime");
    assertRules("scheduling/UnconfirmedEntry.scss", ".openWarning");
    assertRules("scheduling/ScheduleDetails.scss", ".timeHint");
    assertRules("scheduling/ScheduleEditor.scss", ".editorProblem");
    assertRules("scheduling/SlotSuggestions.scss", "gem-chart-legend", ".gem-legend");
    assertRules("scheduling/CalendarChip.scss", ".chipBox .gem-button");
    assertTrue(global.contains(".scheduleDialogBody"));
    assertRules("common/FileDownloadButton.html", "getLabel()");
  }

  @Test
  void theComparisonKeepsItsStyles() throws IOException {
    assertRules("simulation/ComparisonBoard.scss", ".leftSide, .rightSide");
    assertRules("simulation/ComparedMachine.scss", ".machineBody", ".machineName");
  }

  @Test
  void theRunDetailsKeepTheirStyles() throws IOException {
    assertRules("simulation/SlotDetails.scss", ".logText", "white-space: pre-wrap", "column-reverse");
    assertRules("simulation/RunDetails.scss", ".summaryText");
    assertTrue(Files.readString(Path.of("config/src/styles.scss"), StandardCharsets.UTF_8).contains(".runDialogBody"));
  }

  @Test
  void theMachineFlowKeepsItsStyles() throws IOException {
    for (String state : List.of("Stopped", "Running", "UninitializedIdle", "InitializedIdle",
        "UninitializedActive", "InitializedActive", "Error")) {
      assertRules("monitoring/FlowNode.scss", ".flowNode:has(.state" + state + ") { --node-colour: var(--state-");
    }
    assertRules("monitoring/MachineFlow.scss", ".flowGrid", ".arrowGripperTwoToProcessing", "mat-icon");
  }

  @Test
  void theOverviewAndDashboardKeepTheirStyles() throws IOException {
    assertRules("monitoring/MachineEntry.scss", ".cardEntry .gem-button", ".rowEntry .gem-button");
    assertRules("monitoring/MonitoringOverview.scss", ".machineCards");
    assertRules("dashboard/StatisticsPanel.scss", "var(--health-good)", "var(--health-fair)",
        "var(--health-poor)");
    assertRules("dashboard/DashboardMachine.scss", ".activeMark");
    assertRules("dashboard/Dashboard.scss", ".previewRow");
  }
}
