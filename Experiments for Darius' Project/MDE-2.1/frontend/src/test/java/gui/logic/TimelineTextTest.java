/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;

import static org.junit.jupiter.api.Assertions.assertEquals;

/** The texts of the time-planning view. */
class TimelineTextTest extends DtpsMockTestSetup {

  TimelineTextTest() {
    super(ClientSetup.of(1));
  }

  @Test
  void rangesAreOneHourLong() {
    assertEquals("00:00-01:00", TimelineText.rangeText(0));
    assertEquals("03:00-04:00", TimelineText.rangeText(27));
    assertEquals("05:00-06:00", TimelineText.rangeText(461));
    assertEquals("23:00-24:00", TimelineText.rangeText(23));
  }

  @Test
  void datesFollowTheMonth() {
    MaintenanceTimeline timeline = new MaintenanceTimeline(0, 2026, 12);
    assertEquals("2026-12-01", TimelineText.dateText(timeline, 3));
    assertEquals("2026-12-20", TimelineText.dateText(timeline, 461));
    assertEquals("2026-12-31", TimelineText.dateText(timeline, 743));
  }

  @Test
  void numbersAreWholeOrTwoDecimals() {
    assertEquals("64", TimelineText.throughputText(64.0));
    assertEquals("2.42", TimelineText.percentText(2.419));
    assertEquals("2.62", TimelineText.percentText(2.622));
    assertEquals("0.00", TimelineText.percentText(0));
    assertEquals("1.05", TimelineText.percentText(1.05));
    assertEquals("1.50", TimelineText.percentText(1.5));
    assertEquals("0.01", TimelineText.percentText(0.005));
  }

  @Test
  void suggestionLinesNameDateRangeThroughputAndErrorRate() {
    MaintenanceTimeline timeline = new MaintenanceTimeline(0, 2026, 12);
    assertEquals("Best hour: 2026-12-20, 05:00-06:00, throughput 64, error rate 2.42 %",
        TimelineText.bestText(timeline));
    assertEquals("Second-best hour: 2026-12-01, 03:00-04:00, throughput 64, error rate 2.62 %",
        TimelineText.secondText(timeline));
  }

  @Test
  void theDraftLineNamesMachineDateAndRange() {
    MaintenanceTimeline timeline = new MaintenanceTimeline(0, 2026, 12);
    assertEquals("Draft: SortingLine #1, 2026-12-20, 05:00-06:00 (shown here only: no schedule is created)",
        TimelineText.draftText("SortingLine #1", timeline, 461));
  }

  @Test
  void aScheduleLineHasMachineDescriptionStartDurationAndInterval() {
    getBackend().activate();
    dtps.Schedule schedule = dtps.DtpsManager.scheduleBuilder().description("Belt check").machine("conveyorBelt")
        .duration(30).durationUnit(dtps.ScheduleDurationUnit.MINUTES).startTime("2026-12-24T08:00").repeatEvery(1)
        .repeatUnit(dtps.ScheduleRepeatUnit.WEEKS).exactTimeSpecified(true).applyToMonitoring(false).build().orElseThrow();
    assertEquals("ConveyorBelt #1: Belt check, starts 2026-12-24 08:00, 30 minutes, every 1 week",
        TimelineText.scheduleLine(schedule));
    ArrayList<dtps.Schedule> list = new ArrayList<>();
    list.add(schedule);
    assertEquals(1, TimelineText.scheduleLines(list).size());
    assertEquals(0, TimelineText.scheduleLines(null).size());
  }
}
