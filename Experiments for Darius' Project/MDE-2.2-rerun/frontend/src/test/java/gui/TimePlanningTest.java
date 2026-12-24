/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DtpsManager;
import dtps.Schedule;
import dtps.commands.CreateSchedule;
import dtps.commands.Schedule_subscribeManagerEvents;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.ScheduleCsv;
import gui.scheduling.PlanningSchedule;
import gui.scheduling.TimePlanner;
import gui.scheduling.TimePlanning;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeries;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import org.junit.jupiter.api.Test;
import umlp.backendrte.command.CommandManager;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The time-planning view: timeline, draft and the schedules it only shows. */
class TimePlanningTest extends DtpsMockTestSetup {

  TimePlanningTest() {
    super(ClientSetup.of(1));
  }

  private static final class Planner extends TimePlanner {
    @Override
    public String today() {
      return "2026-04-17";
    }
  }

  private static List<Schedule> schedules() {
    List<Schedule> list = new ArrayList<>();
    for (Schedule schedule : DtpsManager.getScheduleList()) {
      list.add(schedule);
    }
    return new TimePlanning().current(list);
  }

  @Test
  void theChartHoldsOnePointPerHourFromTheFirstOfTheMonth() {
    TimePlanner planner = new Planner();
    planner.init();
    assertEquals("sortingLine", planner.getMachine());
    TimeSeriesData data = planner.timeline("conveyorBelt");
    assertEquals(1, data.getSeriesList().size());
    TimeSeries series = data.getSeries(0);
    assertEquals(720, series.getDatapointsList().size());
    assertEquals(LocalDateTime.of(2026, 4, 1, 0, 0), series.getDatapoints(0).getTimestamp());
    assertEquals(LocalDateTime.of(2026, 4, 30, 23, 0), series.getDatapoints(719).getTimestamp());
    assertEquals(90.0, series.getDatapoints(0).getValue());
    assertEquals(6, planner.machineOptions().size());
  }

  @Test
  void applyingRecordsADraftAndChangesNoSchedule() {
    getClients(0).activate();
    CommandManager.executeCommand(new Schedule_subscribeManagerEvents());
    CommandManager.executeCommand(new CreateSchedule("Belt check", "conveyorBelt", "2026-04-05", 30, "MINUTES", 1,
        "WEEKS"));
    String before = ScheduleCsv.text(schedules());

    TimePlanner planner = new Planner();
    planner.init();
    assertFalse(planner.hasDraft(planner.getDraft()));
    planner.applyBest("conveyorBelt").accept(null);
    assertEquals("Draft: ConveyorBelt #1, 2026-04-09 02:00–03:00", planner.getDraft());
    planner.applySecond("conveyorBelt").accept(null);
    assertEquals("Draft: ConveyorBelt #1, 2026-04-28 00:00–01:00", planner.getDraft());
    assertTrue(planner.hasDraft(planner.getDraft()));

    assertEquals(before, ScheduleCsv.text(schedules()));
    assertEquals(1, schedules().size());
    getBackend().activate();
    assertEquals(before, ScheduleCsv.text(schedules()));

    TimePlanner reopened = new Planner();
    reopened.init();
    assertEquals("", reopened.getDraft());
  }

  @Test
  void aScheduleIsShownWithItsValues() {
    getClients(0).activate();
    CommandManager.executeCommand(new Schedule_subscribeManagerEvents());
    CommandManager.executeCommand(new CreateSchedule("Rails", "highBay", "2026-04-05", 2, "HOURS", 3, "MONTHS"));

    PlanningSchedule row = new PlanningSchedule();
    row.setSchedule(schedules().get(0));
    row.init();
    assertEquals(List.of("Rails", "HighBay #1", "2026-04-05 00:00", "2 hours", "every 3 months", "no"),
        List.of(row.getLineDescriptionValue(), row.getLineMachineValue(), row.getLineStartValue(),
            row.getLineDurationValue(), row.getLineIntervalValue(), row.getLineConfirmedValue()));
  }
}
