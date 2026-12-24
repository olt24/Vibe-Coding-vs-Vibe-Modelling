package dtps.schedules;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ScheduleRequestTest {

  private static ScheduleRequest request(String description, String machine, String date, int duration,
                                         String durationUnit, int every, String unit) {
    return new ScheduleRequest(description, machine, date, duration, durationUnit, every, unit);
  }

  private static String problem(ScheduleRequest request) {
    return request.problem().orElse("");
  }

  @Test
  void acceptsACompleteRequestAndStartsAtMidnight() {
    ScheduleRequest request = request("Belt check", "conveyorBelt", "2028-02-29", 30, "MINUTES", 1, "WEEKS");

    assertTrue(request.problem().isEmpty());
    assertEquals("2028-02-29T00:00", request.startTime());
  }

  @Test
  void readsOnlyTimesOfDay() {
    assertTrue(ScheduleRequest.isTime("00:00") && ScheduleRequest.isTime("23:59"));
    for (String time : new String[] {"", "24:00", "7:30", "07:60", "07:30:00", null}) {
      assertTrue(!ScheduleRequest.isTime(time), String.valueOf(time));
    }
  }

  @Test
  void namesWhatIsMissingOrWrong() {
    assertEquals("The description is blank", problem(request(" ", "highBay", "2027-01-01", 1, "HOURS", 1, "DAYS")));
    assertEquals("The description is blank", problem(request(null, "highBay", "2027-01-01", 1, "HOURS", 1, "DAYS")));
    assertEquals("Unknown machine 'press'", problem(request("d", "press", "2027-01-01", 1, "HOURS", 1, "DAYS")));
    for (String date : new String[] {"", "2027-02-30", "2027-1-1", "27-01-01", "0000-01-01", "+12027-01-01"}) {
      assertEquals("'" + date + "' is no date", problem(request("d", "highBay", date, 1, "HOURS", 1, "DAYS")), date);
    }
    assertEquals("The duration is not positive", problem(request("d", "highBay", "2027-01-01", 0, "HOURS", 1, "DAYS")));
    assertEquals("Unknown duration unit 'DAYS'", problem(request("d", "highBay", "2027-01-01", 1, "DAYS", 1, "DAYS")));
    assertEquals("The interval is not positive", problem(request("d", "highBay", "2027-01-01", 1, "HOURS", -1, "DAYS")));
    assertEquals("Unknown interval unit 'MINUTES'",
        problem(request("d", "highBay", "2027-01-01", 1, "HOURS", 1, "MINUTES")));
  }
}
