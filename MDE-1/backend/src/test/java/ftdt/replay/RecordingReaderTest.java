/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

class RecordingReaderTest {

  /** Finds material/simple_process.csv by walking up from the working directory. */
  static Path findRecording() {
    Path dir = Paths.get("").toAbsolutePath();
    while (dir != null) {
      Path candidate = dir.resolve("material").resolve("simple_process.csv");
      if (Files.isRegularFile(candidate)) {
        return candidate;
      }
      dir = dir.getParent();
    }
    throw new AssertionError("material/simple_process.csv not found above "
        + Paths.get("").toAbsolutePath());
  }

  private static List<RecordedMessage> parse(String... lines) throws RecordingException {
    return RecordingReader.parse(Arrays.asList(lines), "test.csv");
  }

  @Test
  void quotedPayloadWithDoubledQuotesIsResolved() throws Exception {
    List<RecordedMessage> m = parse(
        "PLC/Island 1/A/B/c/d/e,\"{\"\"value\"\": 1770, \"\"timestamp\"\": \"\"x\"\"}\",0,True,1.5,0.25");

    assertEquals(1, m.size());
    assertEquals("PLC/Island 1/A/B/c/d/e", m.get(0).getTopic());
    assertEquals("{\"value\": 1770, \"timestamp\": \"x\"}", m.get(0).getPayload());
    assertTrue(m.get(0).isRetained());
    assertEquals(250_000_000L, m.get(0).getGapNanos());
  }

  @Test
  void commaInsideQuotedPayloadDoesNotSplitTheField() throws Exception {
    List<RecordedMessage> m = parse("t/a/b/c/d/e/f,\"{\"\"a\"\": 1, \"\"b\"\": 2}\",0,False,1.0,0.5");

    assertEquals("{\"a\": 1, \"b\": 2}", m.get(0).getPayload());
    assertFalse(m.get(0).isRetained());
  }

  @Test
  void recordedQosIsNotValidatedOrUsed() throws Exception {
    List<RecordedMessage> m = parse("t,\"{}\",2,False,1.0,0.0", "t,\"{}\",garbage,True,1.0,0.0");

    assertEquals(2, m.size());
  }

  @Test
  void gapIsConvertedToNanosecondsWithRounding() throws Exception {
    List<RecordedMessage> m = parse(
        "t,\"{}\",0,True,1.0,0.04095125198364258", "t,\"{}\",0,True,1.0,0.0002524852752685547",
        "t,\"{}\",0,True,1.0,14.077");

    assertEquals(40_951_252L, m.get(0).getGapNanos());
    assertEquals(252_485L, m.get(1).getGapNanos());
    assertEquals(14_077_000_000L, m.get(2).getGapNanos());
  }

  @Test
  void blankLinesAreSkippedButLineNumbersStayCorrect() {
    RecordingException e = assertThrows(RecordingException.class,
        () -> parse("t,\"{}\",0,True,1.0,0.0", "", "   ", "a,b,c"));

    assertTrue(e.getMessage().contains("line 4"), e.getMessage());
  }

  @Test
  void malformedLineSevenIsReportedWithFileAndNumber() {
    RecordingException e = assertThrows(RecordingException.class, () -> parse(
        "t,\"{}\",0,True,1.0,0.0", "t,\"{}\",0,True,1.0,0.0", "t,\"{}\",0,True,1.0,0.0",
        "t,\"{}\",0,True,1.0,0.0", "t,\"{}\",0,True,1.0,0.0", "t,\"{}\",0,True,1.0,0.0",
        "t,\"{}\",0,True"));

    assertTrue(e.getMessage().contains("test.csv"), e.getMessage());
    assertTrue(e.getMessage().contains("line 7"), e.getMessage());
    assertTrue(e.getMessage().contains("6 fields"), e.getMessage());
  }

  @Test
  void unreadableRetainFlagAndGapAreReported() {
    RecordingException flag = assertThrows(RecordingException.class,
        () -> parse("t,\"{}\",0,maybe,1.0,0.0"));
    RecordingException gap = assertThrows(RecordingException.class,
        () -> parse("t,\"{}\",0,True,1.0,soon"));
    RecordingException negative = assertThrows(RecordingException.class,
        () -> parse("t,\"{}\",0,True,1.0,-1"));
    RecordingException emptyTopic = assertThrows(RecordingException.class,
        () -> parse(",\"{}\",0,True,1.0,0.0"));

    assertTrue(flag.getMessage().contains("retain"), flag.getMessage());
    assertTrue(gap.getMessage().contains("gap"), gap.getMessage());
    assertTrue(negative.getMessage().contains("gap"), negative.getMessage());
    assertTrue(emptyTopic.getMessage().contains("topic"), emptyTopic.getMessage());
  }

  @Test
  void missingFileIsReportedWithItsPath() {
    Path missing = Paths.get("no", "such", "recording.csv");

    RecordingException e = assertThrows(RecordingException.class,
        () -> RecordingReader.read(missing));

    assertTrue(e.getMessage().contains("recording.csv"), e.getMessage());
  }

  @Test
  void recordingM1HasAllMessagesInOrder() throws Exception {
    List<RecordedMessage> m = RecordingReader.read(findRecording());

    assertEquals(31_911, m.size());
    assertEquals("PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/"
        + "vacuumSensVerticalEncoderCounter", m.get(0).getTopic());
    assertTrue(m.get(0).getPayload().startsWith("{\"value\": 1770,"), m.get(0).getPayload());
    assertEquals("PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/"
        + "vacuumSensRotEncoderCounter", m.get(1).getTopic());
    assertTrue(m.get(1).getPayload().startsWith("{\"value\": 2690,"), m.get(1).getPayload());
  }

  @Test
  void recordingM1HasExactly118RetainedMessagesAndAPassOfAbout226Seconds() throws Exception {
    List<RecordedMessage> m = RecordingReader.read(findRecording());

    int retained = 0;
    long gapsWithoutFirst = 0;
    for (int i = 0; i < m.size(); i++) {
      if (m.get(i).isRetained()) {
        retained++;
      }
      if (i > 0) {
        gapsWithoutFirst += m.get(i).getGapNanos();
      }
    }
    assertEquals(118, retained);
    assertEquals(226.29, gapsWithoutFirst / 1e9, 0.01);
  }
}
