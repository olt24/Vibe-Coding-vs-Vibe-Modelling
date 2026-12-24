/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class ReplayMainTest {

  @TempDir
  Path tempDir;

  /** Records what happens to it; optionally fails in chosen ways. */
  static final class RecordingSink implements MessageSink {
    final List<String> events = new ArrayList<>();
    final List<String> topics = new ArrayList<>();
    final List<Boolean> retained = new ArrayList<>();
    RuntimeException publishFailure;
    boolean interruptOnConnect;

    @Override
    public void publish(RecordedMessage message) {
      if (publishFailure != null) {
        throw publishFailure;
      }
      events.add("publish");
      topics.add(message.getTopic());
      retained.add(message.isRetained());
    }

    @Override
    public void awaitConnected() throws InterruptedException {
      events.add("connect");
      if (interruptOnConnect) {
        throw new InterruptedException("test");
      }
    }

    @Override
    public void close() {
      events.add("close");
    }
  }

  private static Function<String, String> env(String... keysAndValues) {
    Map<String, String> map = new HashMap<>();
    for (int i = 0; i < keysAndValues.length; i += 2) {
      map.put(keysAndValues[i], keysAndValues[i + 1]);
    }
    return map::get;
  }

  private static Function<String, MessageSink> neverCreated() {
    return url -> {
      throw new AssertionError("no sink must be created");
    };
  }

  private Path recording(String... lines) throws Exception {
    Path file = tempDir.resolve("rec.csv");
    Files.write(file, List.of(lines), StandardCharsets.UTF_8);
    return file;
  }

  @Test
  void disabledReplayExitsWithZeroBeforeAnyFileOrNetworkAccess() {
    int code = ReplayMain.run(
        env("REPLAY_ENABLED", "false", "REPLAY_FILE", "does/not/exist.csv"), neverCreated(),
        new ReplayPlayerTest.FakeClock());

    assertEquals(0, code);
  }

  @Test
  void invalidConfigurationExitsWithOne() {
    int code = ReplayMain.run(env("REPLAY_REPETITIONS", "many"), neverCreated(),
        new ReplayPlayerTest.FakeClock());

    assertEquals(1, code);
  }

  @Test
  void missingRecordingExitsWithOneWithoutConnecting() {
    int code = ReplayMain.run(env("REPLAY_FILE", tempDir.resolve("missing.csv").toString()),
        neverCreated(), new ReplayPlayerTest.FakeClock());

    assertEquals(1, code);
  }

  @Test
  void malformedRecordingExitsWithOneBeforePublishing() throws Exception {
    Path file = recording("t,\"{}\",0,True,1.0,0.0", "t,\"{}\",0,True");

    int code = ReplayMain.run(env("REPLAY_FILE", file.toString()), neverCreated(),
        new ReplayPlayerTest.FakeClock());

    assertEquals(1, code);
  }

  @Test
  void invalidBrokerUrlExitsWithOne() throws Exception {
    Path file = recording("t,\"{}\",0,True,1.0,0.0");

    int code = ReplayMain.run(env("REPLAY_FILE", file.toString()), url -> {
      throw new IllegalArgumentException("bad url " + url);
    }, new ReplayPlayerTest.FakeClock());

    assertEquals(1, code);
  }

  @Test
  void normalRunConnectsFirstPublishesEveryPassAndClosesTheSink() throws Exception {
    Path file = recording("a/b,\"{}\",0,True,1.0,0.5", "c/d,\"{}\",0,False,1.0,0.25",
        "e/f,\"{}\",2,False,1.0,0.0");
    RecordingSink sink = new RecordingSink();
    List<String> urls = new ArrayList<>();

    int code = ReplayMain.run(
        env("REPLAY_FILE", file.toString(), "REPLAY_REPETITIONS", "2",
            "MQTT_BROKER_URL", "tcp://broker:1883"),
        url -> {
          urls.add(url);
          return sink;
        }, new ReplayPlayerTest.FakeClock());

    assertEquals(0, code);
    assertEquals(List.of("tcp://broker:1883"), urls);
    assertEquals("connect", sink.events.get(0));
    assertEquals("close", sink.events.get(sink.events.size() - 1));
    assertEquals(List.of("a/b", "c/d", "e/f", "a/b", "c/d", "e/f"), sink.topics);
    assertEquals(List.of(true, false, false, true, false, false), sink.retained);
  }

  @Test
  void unexpectedErrorExitsWithOneAndStillClosesTheSink() throws Exception {
    Path file = recording("a/b,\"{}\",0,True,1.0,0.0");
    RecordingSink sink = new RecordingSink();
    sink.publishFailure = new IllegalStateException("boom");

    int code = ReplayMain.run(env("REPLAY_FILE", file.toString()), url -> sink,
        new ReplayPlayerTest.FakeClock());

    assertEquals(1, code);
    assertEquals("close", sink.events.get(sink.events.size() - 1));
  }

  @Test
  void interruptionExitsWithOneThirty() throws Exception {
    Path file = recording("a/b,\"{}\",0,True,1.0,0.0");
    RecordingSink sink = new RecordingSink();
    sink.interruptOnConnect = true;

    int code = ReplayMain.run(env("REPLAY_FILE", file.toString()), url -> sink,
        new ReplayPlayerTest.FakeClock());

    assertEquals(130, code);
    assertTrue(Thread.interrupted(), "the interrupt flag must be restored");
    assertFalse(sink.events.contains("publish"));
    assertTrue(sink.events.contains("close"));
  }
}
