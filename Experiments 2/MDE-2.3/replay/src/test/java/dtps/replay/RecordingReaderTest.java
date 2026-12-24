package dtps.replay;

import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.io.StringReader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class RecordingReaderTest {

  static final Path M1 = Path.of("..", "material", "simple_process.csv");

  @Test
  void readsAllMessagesOfM1() throws IOException {
    List<RecordedMessage> messages = RecordingReader.read(M1).messages();

    assertEquals(31_911, messages.size());
    assertEquals(118, messages.stream().filter(RecordedMessage::retain).count());
    assertTrue(messages.stream().allMatch(m -> m.qos() == 0));
  }

  @Test
  void keepsTopicAndPayloadOfM1Unchanged() throws IOException {
    Recording recording = RecordingReader.read(M1);
    RecordedMessage first = recording.messages().get(0);

    assertEquals("PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensVerticalEncoderCounter",
        first.topic());
    assertArrayEquals("{\"value\": 1770, \"timestamp\": \"2025-05-12T11:59:13.992112+00:00Z\"}"
        .getBytes(StandardCharsets.UTF_8), first.payload());
    assertTrue(first.retain());
  }

  @Test
  void takesTimingFromTheReceiveTimes() throws IOException {
    Recording recording = RecordingReader.read(M1);
    List<RecordedMessage> messages = recording.messages();

    assertEquals(0, messages.get(0).offsetNanos());
    assertEquals(40_951_251, recording.loopGapNanos()); // 0.04095125198364258 s
    assertEquals(226.288, messages.get(messages.size() - 1).offsetNanos() / 1e9, 0.001);
  }

  @Test
  void unquotesFieldsWithCommasAndDoubledQuotes() throws IOException {
    Recording recording = RecordingReader.read(new StringReader(
        "a b/c,\"{\"\"value\"\": \"\"x,y\"\"}\",1,False,10.5,0.25\r\n"
            + "a/d,,2,True,11.75,1.25\n"));

    RecordedMessage first = recording.messages().get(0);
    assertEquals("a b/c", first.topic());
    assertEquals("{\"value\": \"x,y\"}", new String(first.payload(), StandardCharsets.UTF_8));
    assertEquals(1, first.qos());
    assertFalse(first.retain());
    assertEquals(250_000_000, recording.loopGapNanos());
    RecordedMessage second = recording.messages().get(1);
    assertEquals(0, second.payload().length);
    assertEquals(1_250_000_000, second.offsetNanos());
  }

  @Test
  void namesTheLineOfAMalformedRecord() {
    String good = "t,p,0,True,1.0,0.1\n";
    for (String bad : List.of("t,p,0,True,1.0", "t,p,3,True,1.0,0.1", "t,p,0,true,1.0,0.1",
        "t,\"p,0,True,1.0,0.1", "t,p,0,True,soon,0.1", "")) {
      IOException error = assertThrows(IOException.class,
          () -> RecordingReader.read(new StringReader(good + bad + "\n")), bad);
      assertTrue(error.getMessage().startsWith("Recording line 2:"), error.getMessage());
    }
  }

  @Test
  void rejectsAnEmptyRecording() {
    assertThrows(IOException.class, () -> RecordingReader.read(new StringReader("")));
  }
}
