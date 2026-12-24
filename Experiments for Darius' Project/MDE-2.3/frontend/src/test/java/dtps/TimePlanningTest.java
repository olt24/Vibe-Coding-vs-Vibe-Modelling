package dtps;

import dtps.commands.CreateSchedule;
import dtps.schedules.ScheduleService;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.ScheduleCsv;
import gui.scheduling.TimePlanning;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import org.junit.jupiter.api.Test;
import umlp.backendrte.command.CommandManager;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class TimePlanningTest extends DtpsMockTestSetup {

  TimePlanningTest() {
    super(ClientSetup.of(1));
  }

  private int commandsOfThePage;

  private TimePlanning openPage() {
    ScheduleService.install(new ScheduleService(() -> commandsOfThePage++));
    getClients(0).activate();
    TimePlanning page = new TimePlanning() {
      @Override
      protected String now() {
        return "2027-03-10T12:00";
      }
    };
    page.init();
    return page;
  }

  private static String csv() {
    return ScheduleCsv.text(DtpsManager.getScheduleList());
  }

  @Test
  void showsTheCurrentMonthOfTheChosenMachine() {
    TimePlanning page = openPage();
    page.setMachine("conveyorBelt");

    assertEquals("2027-03", page.getMonth());
    assertEquals("Throughput per hour, ConveyorBelt #1, March 2027",
        page.getTimelineTitle(page.getMachine(), page.getMonth()));
    assertEquals("Best: 2027-03-29, 03:00\u201304:00: throughput 34, error rate 2.188 %",
        page.getBestText("conveyorBelt", "2027-03"));
    assertTrue(page.getSecondText("conveyorBelt", "2027-03").startsWith("Second best: 2027-03-11, 05:00"));
    TimeSeriesData data = page.getChartData("conveyorBelt", "2027-03");
    assertEquals(744, data.getSeriesList().get(0).getDatapointsList().size());
    assertEquals(LocalDateTime.of(2027, 3, 1, 0, 0), data.getSeries(0).getDatapoints(0).getTimestamp());
    assertEquals(LocalDateTime.of(2027, 3, 31, 23, 0), data.getSeries(0).getDatapoints(743).getTimestamp());
    assertTrue(data == page.getChartData("conveyorBelt", "2027-03"));
    assertTrue(data != page.getChartData("highBay", "2027-03"));
    assertTrue(!page.getBestText("highBay", "2027-03").equals(page.getBestText("conveyorBelt", "2027-03")));
  }

  @Test
  void keepsDraftsOnTheViewAndLeavesTheSchedulesAlone() {
    TimePlanning page = openPage();
    CommandManager.executeCommand(
        new CreateSchedule("Belt check", "conveyorBelt", "2027-03-20", 30, "MINUTES", 2, "WEEKS"));
    String before = csv();
    commandsOfThePage = 0;
    page.setMachine("conveyorBelt");
    assertTrue(page.hasNoDraft(page.getDrafts()));

    page.applyBest().accept(null);
    page.applyBest().accept(null);
    page.applySecond().accept(null);
    page.setMachine("highBay");
    page.applyBest().accept(null);

    List<String> drafts = page.getDraftLines(page.getDrafts());
    assertEquals(3, drafts.size());
    assertEquals("ConveyorBelt #1: 2027-03-29, 03:00\u201304:00", drafts.get(0));
    assertEquals("ConveyorBelt #1: 2027-03-11, 05:00\u201306:00", drafts.get(1));
    assertTrue(drafts.get(2).startsWith("HighBay #1: 2027-03-"));
    assertEquals(before, csv());
    assertEquals(1, DtpsManager.getScheduleList().size());
    assertEquals(0, commandsOfThePage);
    assertEquals(List.of("ConveyorBelt #1: Belt check, from 2027-03-20 00:00, 30 minutes, every 2 weeks, unconfirmed"),
        page.getListed(page.getSchedules()).stream().map(page::getScheduleLine).toList());
    assertTrue(openPage().hasNoDraft(openPage().getDrafts()));
  }
}
