/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.DtpsManager;
import dtps.Schedule;
import dtps.ScheduleDurationUnit;
import dtps.ScheduleRepeatUnit;
import dtps.SchedulingCommands;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.MaintenanceTimeline;
import gui.logic.ScheduleCsv;
import gui.logic.ScheduleForm;
import gui.logic.TimelineText;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * The time-planning view as a simulated client sees it: the machine and its timeline, the suggested
 * hours, the draft that changes nothing else, and the read-only list of schedules. The chart drawing
 * and the layout are checked in a browser.
 */
class TimePlanningTest extends DtpsMockTestSetup {

  private final RecordingSchedulingHandler handler = new RecordingSchedulingHandler();

  TimePlanningTest() {
    super(ClientSetup.of(1));
  }

  @AfterEach
  void removeHandler() {
    SchedulingCommands.install(null);
  }

  /** The page of a day on which it is 24 December 2026, with a command handler that records. */
  private TimePlanning open() {
    SchedulingCommands.install(handler);
    getBackend().activate();
    getClients(0).activate();
    TimePlanning page = new TimePlanning() {
      @Override
      protected String todayText() {
        return "2026-12-24";
      }
    };
    page.setSchedules(DtpsManager.getScheduleList());
    page.init();
    return page;
  }

  private void backendSchedule(String description, String machine) {
    getBackend().activate();
    DtpsManager.scheduleBuilder().description(description).machine(machine).duration(30)
        .durationUnit(ScheduleDurationUnit.MINUTES).repeatEvery(1).repeatUnit(ScheduleRepeatUnit.WEEKS)
        .startTime("2026-12-24T08:00").exactTimeSpecified(true).applyToMonitoring(false).build().orElseThrow();
    getClients(0).activate();
  }

  private static int points(TimeSeriesData data) {
    return data.getSeries(0).sizeDatapoints();
  }

  // ---- machine and timeline

  @Test
  void theFirstMachineIsChosenAndOffersTheSixMachinesInLineOrder() {
    TimePlanning page = open();

    assertEquals("sortingLine", page.getMachineEntry());
    assertEquals(6, page.getMachineOptions().size());
    for (int i = 0; i < 6; i++) {
      assertEquals(ScheduleForm.MACHINE_KEYS[i], page.getMachineOptions().get(i).getValue());
      assertEquals(ScheduleForm.MACHINE_NAMES[i], page.getMachineOptions().get(i).getDisplay());
    }
  }

  @Test
  void theChartHasOnePointPerHourOfTheCurrentMonth() {
    TimePlanning page = open();

    TimeSeriesData data = page.getTimelineChart();
    assertEquals(1, data.sizeSeries());
    assertEquals(744, points(data));
    assertEquals("SortingLine #1 throughput", data.getSeries(0).getName());
    assertEquals(83.0, data.getSeries(0).getDatapoints(0).getValue());
    assertEquals(125.0, data.getSeries(0).getDatapoints(743).getValue());
  }

  @Test
  void theSameDataIsHandedOnWhileTheMachineStays() {
    TimePlanning page = open();

    assertSame(page.getTimelineChart(), page.getTimelineChart());
  }

  @Test
  void theSuggestionsAreTheFixedHoursOfTheSortingLine() {
    TimePlanning page = open();

    assertEquals("Best hour: 2026-12-20, 05:00-06:00, throughput 64, error rate 2.42 %", page.getBestText());
    assertEquals("Second-best hour: 2026-12-01, 03:00-04:00, throughput 64, error rate 2.62 %", page.getSecondText());
  }

  @Test
  void anotherMachineReplacesTheChartAndTheSuggestions() {
    TimePlanning page = open();
    TimeSeriesData first = page.getTimelineChart();
    String best = page.getBestText();

    page.setMachineEntry("highBay");

    MaintenanceTimeline highBay = new MaintenanceTimeline(5, 2026, 12);
    assertNotEquals(best, page.getBestText());
    assertEquals(TimelineText.bestText(highBay), page.getBestText());
    assertEquals(TimelineText.secondText(highBay), page.getSecondText());
    TimeSeriesData second = page.getTimelineChart();
    assertTrue(first != second);
    assertEquals("HighBay #1 throughput", second.getSeries(0).getName());
    assertEquals(744, points(second));
  }

  @Test
  void aMonthWithThirtyDaysHasSevenHundredTwentyPoints() {
    SchedulingCommands.install(handler);
    getBackend().activate();
    getClients(0).activate();
    TimePlanning page = new TimePlanning() {
      @Override
      protected String todayText() {
        return "2026-11-05";
      }
    };
    page.setSchedules(DtpsManager.getScheduleList());
    page.init();

    assertEquals(720, points(page.getTimelineChart()));
  }

  // ---- the draft

  @Test
  void noDraftAtFirst() {
    TimePlanning page = open();

    assertEquals("", page.getDraftText());
    assertEquals(TimelineText.NO_DRAFT, page.getDraftLine());
  }

  @Test
  void applyingTheBestHourRecordsADraftWithMachineDateAndRange() {
    TimePlanning page = open();

    page.applyBest().accept(null);

    assertEquals("Draft: SortingLine #1, 2026-12-20, 05:00-06:00 (shown here only: no schedule is created)",
        page.getDraftLine());
  }

  @Test
  void applyingTheSecondBestHourReplacesTheDraft() {
    TimePlanning page = open();
    page.applyBest().accept(null);

    page.applySecond().accept(null);

    assertEquals("Draft: SortingLine #1, 2026-12-01, 03:00-04:00 (shown here only: no schedule is created)",
        page.getDraftLine());
  }

  @Test
  void clearingTheDraftShowsTheHintAgain() {
    TimePlanning page = open();
    page.applyBest().accept(null);

    page.clearDraft().accept(null);

    assertEquals(TimelineText.NO_DRAFT, page.getDraftLine());
  }

  @Test
  void aDraftStaysWhenAnotherMachineIsChosen() {
    TimePlanning page = open();
    page.applyBest().accept(null);
    String draft = page.getDraftLine();

    page.setMachineEntry("conveyorBelt");

    assertEquals(draft, page.getDraftLine());
  }

  @Test
  void applyingCreatesAndChangesNoScheduleAndSendsNoCommand() {
    backendSchedule("Belt check", "conveyorBelt");
    TimePlanning page = open();
    String csvBefore = ScheduleCsv.text(DtpsManager.getScheduleList());
    int countBefore = DtpsManager.getScheduleList().size();
    Schedule schedule = DtpsManager.getScheduleList().get(0);
    String startBefore = schedule.getStartTime();
    boolean confirmedBefore = schedule.isExactTimeSpecified();

    page.applyBest().accept(null);
    page.applySecond().accept(null);
    page.setMachineEntry("multiProcessing");
    page.applyBest().accept(null);
    page.clearDraft().accept(null);

    assertEquals(countBefore, DtpsManager.getScheduleList().size());
    assertEquals(csvBefore, ScheduleCsv.text(DtpsManager.getScheduleList()));
    assertEquals(startBefore, schedule.getStartTime());
    assertEquals(confirmedBefore, schedule.isExactTimeSpecified());
    assertEquals(List.of(), handler.creates);
    assertEquals(List.of(), handler.saves);
    assertEquals(List.of(), handler.deletes);
  }

  // ---- the schedules

  @Test
  void allSchedulesAreListedReadOnly() {
    backendSchedule("Belt check", "conveyorBelt");
    backendSchedule("Crane", "highBay");
    TimePlanning page = open();

    assertEquals(List.of(
        "ConveyorBelt #1: Belt check, starts 2026-12-24 08:00, 30 minutes, every 1 week",
        "HighBay #1: Crane, starts 2026-12-24 08:00, 30 minutes, every 1 week"), page.getScheduleLines());
  }

  @Test
  void noSchedulesGiveAnEmptyList() {
    assertEquals(new ArrayList<String>(), open().getScheduleLines());
  }

  @Test
  void aScheduleAddedLaterAndOneDeletedFollow() {
    TimePlanning page = open();
    assertEquals(0, page.getScheduleLines().size());

    backendSchedule("Late", "highBay");
    page.notifyScheduleAdded(DtpsManager.getScheduleList().get(0));
    assertEquals(1, page.getScheduleLines().size());

    Schedule late = DtpsManager.getScheduleList().get(0);
    getBackend().activate();
    DtpsManager.deleteSchedule(late.getGemId());
    getClients(0).activate();
    page.notifyScheduleDeleted(late.getGemId());
    assertEquals(0, page.getScheduleLines().size());
  }
}
