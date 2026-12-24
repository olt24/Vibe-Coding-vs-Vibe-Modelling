package ftdt.replay;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class RecordingReaderTest {

  /** Recording M-1, relative to the backend project directory. */
  static final Path RECORDING = Path.of("..", "material", "simple_process.csv");

  @TempDir
  Path directory;

  @Test
  void resolvesAQuotedPayloadWithDoubledQuotes() {
    RecordedMessage message = RecordingReader.parse(
        "a/b,\"{\"\"value\"\": 2690, \"\"t\"\": \"\"x\"\"}\",0,True,1747051334.0429513,0.00025");

    assertEquals("a/b", message.topic());
    assertEquals("{\"value\": 2690, \"t\": \"x\"}", message.payload());
    assertEquals(0, message.qos());
    assertTrue(message.retain());
    assertEquals(1747051334.0429513, message.receiveTime());
    assertEquals(250_000L, message.gapNanos());
  }

  @Test
  void rejectsMalformedLines() {
    String[] lines = {
        "", "a,b,0,True,1", "a,b,0,True,1,2,3", "a,\"b,0,True,1,2", "a,\"b\"c,0,True,1,2",
        ",b,0,True,1,2", "a,b,3,True,1,2", "a,b,x,True,1,2", "a,b,0,yes,1,2", "a,b,0,True,1,-1",
        "a,b,0,True,1,NaN"
    };
    for (String line : lines) {
      assertThrows(IllegalArgumentException.class, () -> RecordingReader.parse(line), line);
    }
  }

  @Test
  void namesTheMalformedLineOfAFile() throws IOException {
    Path file = Files.write(directory.resolve("bad.csv"),
        List.of("a,b,0,False,1,2", "broken"), StandardCharsets.UTF_8);

    IllegalArgumentException error =
        assertThrows(IllegalArgumentException.class, () -> RecordingReader.read(file));

    assertTrue(error.getMessage().startsWith("Line 2 "), error.getMessage());
    Path empty = Files.createFile(directory.resolve("empty.csv"));
    assertThrows(IllegalArgumentException.class, () -> RecordingReader.read(empty));
  }

  @Test
  void readsTheRecording() throws IOException {
    List<RecordedMessage> messages = RecordingReader.read(RECORDING);

    assertEquals(31_911, messages.size());
    RecordedMessage first = messages.get(0);
    assertEquals("PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/"
        + "vacuumSensVerticalEncoderCounter", first.topic());
    assertEquals("{\"value\": 1770, \"timestamp\": \"2025-05-12T11:59:13.992112+00:00Z\"}", first.payload());
    assertTrue(first.retain());
    assertFalse(messages.get(1000).retain());
    assertEquals(118, messages.stream().filter(RecordedMessage::retain).count());
  }
}
