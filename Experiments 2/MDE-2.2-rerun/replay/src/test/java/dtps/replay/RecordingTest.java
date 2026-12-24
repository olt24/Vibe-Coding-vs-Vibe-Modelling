package dtps.replay;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class RecordingTest {

  private static final String LINE =
      "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensRotEncoderCounter,"
          + "\"{\"\"value\"\": 2690, \"\"timestamp\"\": \"\"2025-05-12T11:59:13.992289+00:00Z\"\"}\","
          + "0,True,1747051334.0429513,0.0002524852752685547";

  @Test
  void keepsTopicAndRestoresQuotedPayload() {
    Message message = Recording.parseLine(LINE);

    assertEquals("PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensRotEncoderCounter",
        message.topic());
    assertArrayEquals(
        "{\"value\": 2690, \"timestamp\": \"2025-05-12T11:59:13.992289+00:00Z\"}".getBytes(StandardCharsets.UTF_8),
        message.payload());
    assertEquals(0, message.qos());
    assertTrue(message.retain());
    assertEquals(1747051334.0429513, message.receiveTime());
    assertEquals(0.0002524852752685547, message.sincePrevious());
  }

  @Test
  void readsRetainFalse() {
    assertFalse(Recording.parseLine("a/b,{},1,False,1.0,0.0").retain());
  }

  @Test
  void rejectsMalformedLines() {
    for (String line : List.of(
        "a/b,{},0,False,1.0",
        "a/b,{},0,False,1.0,0.0,extra",
        "a/b,\"{},0,False,1.0,0.0",
        "a/b,{},3,False,1.0,0.0",
        "a/b,{},0,false,1.0,0.0",
        "a/b,{},0,False,yesterday,0.0",
        ",{},0,False,1.0,0.0")) {
      assertThrows(IllegalArgumentException.class, () -> Recording.parseLine(line), line);
    }
  }

  @Test
  void namesTheMalformedLine(@TempDir Path directory) throws IOException {
    Path file = Files.writeString(directory.resolve("bad.csv"), "a/b,{},0,False,1.0,0.0\na/b,{}\n");

    IllegalArgumentException error = assertThrows(IllegalArgumentException.class, () -> Recording.read(file));

    assertTrue(error.getMessage().contains("line 2"), error.getMessage());
  }

  @Test
  void parsesAllOfM1() throws IOException {
    List<Message> messages = Recording.read(Path.of(System.getProperty("dtps.recording")));

    assertEquals(31_911, messages.size());
    assertEquals(118, messages.stream().filter(Message::retain).count());
    assertTrue(messages.stream().allMatch(m -> m.qos() == 0));
    assertEquals(226.288,
        messages.get(messages.size() - 1).receiveTime() - messages.get(0).receiveTime(), 0.001);
  }
}
