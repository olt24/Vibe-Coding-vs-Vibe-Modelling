package ftdt.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import org.junit.jupiter.api.Test;

class ReplayFileTest {

  @Test
  void recordingM1() throws IOException {
    List<ReplayMessage> rows = ReplayFile.read(RecordingPath.find());
    assertEquals(31911, rows.size());
    ReplayMessage first = rows.get(0);
    assertEquals("PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/"
        + "vacuumSensVerticalEncoderCounter", first.topic());
    assertTrue(first.payload().startsWith("{\"value\": 1770,"), first.payload());
    assertTrue(first.payload().endsWith("}"));
    assertFalse(first.payload().contains("\"\""), "quotes must be undoubled");
    assertTrue(first.payload().contains("\"timestamp\": \"2025-05-12T11:59:13.992112"));
  }

  @Test
  void retainFlagsAndDelaySum() throws IOException {
    List<ReplayMessage> rows = ReplayFile.read(RecordingPath.find());
    long retained = rows.stream().filter(ReplayMessage::retain).count();
    assertEquals(118, retained);
    double sum = 0;
    for (ReplayMessage m : rows) {
      sum += m.delaySeconds();
    }
    assertEquals(226.3, sum, 0.1);
  }

  @Test
  void everyPayloadIsAJsonObjectText() throws IOException {
    for (ReplayMessage m : ReplayFile.read(RecordingPath.find())) {
      assertTrue(m.payload().startsWith("{") && m.payload().endsWith("}"), m.payload());
    }
  }

  @Test
  void payloadWithCommasAndDoubledQuotes() {
    String line = "a/b/c/d/e/f/g,\"{\"\"value\"\": \"\"x,y\"\", \"\"n\"\": 1}\",0,True,"
        + "1747051334.0,0.25";
    List<ReplayMessage> rows = ReplayFile.parse(Collections.singletonList(line));
    assertEquals(1, rows.size());
    assertEquals("a/b/c/d/e/f/g", rows.get(0).topic());
    assertEquals("{\"value\": \"x,y\", \"n\": 1}", rows.get(0).payload());
    assertTrue(rows.get(0).retain());
    assertEquals(0.25, rows.get(0).delaySeconds(), 1e-12);
  }

  @Test
  void blankLinesAreSkipped() {
    List<ReplayMessage> rows = ReplayFile.parse(Arrays.asList(
        "t,\"{}\",0,False,1.0,0.5", "", "   ", "t2,\"{}\",0,True,2.0,1.5"));
    assertEquals(2, rows.size());
    assertFalse(rows.get(0).retain());
  }

  @Test
  void malformedLinesAreReportedWithLineNumber() {
    IllegalArgumentException e = assertThrows(IllegalArgumentException.class,
        () -> ReplayFile.parse(Arrays.asList("t,\"{}\",0,False,1.0,0.5", "only,three,fields")));
    assertTrue(e.getMessage().startsWith("Line 2"), e.getMessage());
    assertThrows(IllegalArgumentException.class,
        () -> ReplayFile.parse(Collections.singletonList("t,\"{}\",0,False,1.0,abc")));
    assertThrows(IllegalArgumentException.class,
        () -> ReplayFile.parse(Collections.singletonList("t,\"{}\",0,False,1.0,-1")));
  }
}
