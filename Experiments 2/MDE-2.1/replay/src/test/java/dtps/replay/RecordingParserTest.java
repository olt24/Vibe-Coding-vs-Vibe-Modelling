package dtps.replay;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.stream.Collectors;
import java.util.stream.Stream;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class RecordingParserTest {

  private static byte[] bytes(String text) {
    return text.getBytes(StandardCharsets.UTF_8);
  }

  @Test
  void keepsTopicPayloadQosAndRetainFlag() {
    String line = """
        PLC/Island 1/A/A01/measurements/in/x,"{""value"": 1, ""timestamp"": ""2025-05-12T11:59:13.992112+00:00Z""}",0,True,1747051334.0426989,0.5
        """;

    RecordedMessage message = RecordingParser.parse(line).messages().get(0);

    assertEquals("PLC/Island 1/A/A01/measurements/in/x", message.topic());
    assertArrayEquals(
        bytes("{\"value\": 1, \"timestamp\": \"2025-05-12T11:59:13.992112+00:00Z\"}"), message.payload());
    assertEquals(0, message.qos());
    assertTrue(message.retain());
  }

  @Test
  void keepsCommasQuotesSpacesAndNonAsciiCharactersInPayloads() {
    String line = "t,\" {\"\"a\"\":\"\"x,y\"\"} ü € \",2,False,10,0\n";

    RecordedMessage message = RecordingParser.parse(line).messages().get(0);

    assertArrayEquals(bytes(" {\"a\":\"x,y\"} ü € "), message.payload());
    assertEquals(2, message.qos());
  }

  @Test
  void computesOffsetsFromTheFirstLineAndTakesTheRepeatDelayFromIt() {
    Recording recording = RecordingParser.parse(
        "a,{},0,False,1747051334.0426989,0.5\n"
            + "b,{},0,False,1747051334.0429513,0.0002524\n"
            + "c,{},0,False,1747051336.0426989,1.9997476\n");

    assertEquals(0, recording.messages().get(0).offsetNanos());
    assertEquals(252_400, recording.messages().get(1).offsetNanos());
    assertEquals(2_000_000_000L, recording.spanNanos());
    assertEquals(500_000_000L, recording.repeatDelayNanos());
  }

  @Test
  void acceptsCarriageReturnLineEndsAndAMissingFinalNewline() {
    Recording recording = RecordingParser.parse("a,{},0,False,1,0\r\nb,{},0,True,2,1");

    assertEquals(2, recording.messages().size());
    assertArrayEquals(bytes("{}"), recording.messages().get(1).payload());
  }

  static Stream<Arguments> invalidLines() {
    return Stream.of(
        Arguments.of("a,{},0,False,1", "expected 6 fields"),
        Arguments.of("a,{},0,False,1,0,0", "expected 6 fields"),
        Arguments.of("", "expected 6 fields"),
        Arguments.of("a,\"{},0,False,1,0", "unterminated"),
        Arguments.of("a,\"{}\"x,0,False,1,0", "after a closing quote"),
        Arguments.of(",{},0,False,1,0", "invalid topic"),
        Arguments.of("a/#,{},0,False,1,0", "invalid topic"),
        Arguments.of("a,{},3,False,1,0", "QoS"),
        Arguments.of("a,{},0,false,1,0", "retain flag"),
        Arguments.of("a,{},0,False,x,0", "receive time"),
        Arguments.of("a,{},0,False,1,x", "seconds since"),
        Arguments.of("a,{},0,False,1,-1", "negative"));
  }

  @ParameterizedTest
  @MethodSource("invalidLines")
  void rejectsAnInvalidLineAndNamesIt(String line, String problem) {
    var error = assertThrows(IllegalArgumentException.class, () -> RecordingParser.parse(line + "\n\n"));

    assertTrue(error.getMessage().startsWith("line 1: "), error.getMessage());
    assertTrue(error.getMessage().contains(problem), error.getMessage());
  }

  @Test
  void rejectsDecreasingReceiveTimes() {
    var error = assertThrows(IllegalArgumentException.class,
        () -> RecordingParser.parse("a,{},0,False,2,0\nb,{},0,False,1,0\n"));

    assertTrue(error.getMessage().startsWith("line 2: "), error.getMessage());
  }

  @Test
  void rejectsAnEmptyRecording() {
    assertThrows(IllegalArgumentException.class, () -> RecordingParser.parse(""));
  }

  @Test
  void rejectsBytesThatAreNotUtf8(@TempDir Path directory) throws IOException {
    Path file = directory.resolve("recording.csv");
    Files.write(file, new byte[] {'a', ',', (byte) 0xFF, ',', '0', ',', 'T', 'r', 'u', 'e', ',', '1', ',', '0'});

    assertThrows(IOException.class, () -> RecordingParser.parse(file));
  }

  @Test
  void parsesTheRecordingM1() throws IOException {
    Recording recording = RecordingParser.parse(Path.of(System.getProperty("dtps.recording")));

    assertEquals(31_911, recording.messages().size());
    assertEquals(118, recording.messages().stream().filter(RecordedMessage::retain).count());
    assertEquals(118, recording.messages().stream()
        .filter(RecordedMessage::retain).map(RecordedMessage::topic).collect(Collectors.toSet()).size());
    assertTrue(recording.messages().stream().allMatch(m -> m.qos() == 0));
    assertTrue(recording.messages().stream().allMatch(m -> m.topic().startsWith("PLC/Island 1/")));
    assertEquals(226.288, recording.spanNanos() / 1e9, 0.001);
    assertEquals(0.040951, recording.repeatDelayNanos() / 1e9, 0.000001);
  }
}
