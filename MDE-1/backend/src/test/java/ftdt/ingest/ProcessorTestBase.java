/* (c) https://github.com/MontiCore/monticore */

package ftdt.ingest;

import java.time.LocalDateTime;
import org.junit.jupiter.api.BeforeEach;

/** Shared helpers for the message processor tests. */
abstract class ProcessorTestBase {

  static final LocalDateTime T1 = LocalDateTime.of(2026, 5, 12, 12, 0, 0);
  static final LocalDateTime T2 = LocalDateTime.of(2026, 5, 12, 12, 0, 5);

  TwinState state;
  MessageProcessor processor;

  @BeforeEach
  void setUp() {
    state = new TwinState();
    processor = new MessageProcessor(state);
  }

  static String topic(String machine, String signal) {
    String folder = machine.replaceAll("[0-9]+$", "");
    return "PLC/Island 1/" + folder + "/" + machine + "/measurements/input/" + signal;
  }

  static String value(Object v) {
    if (v instanceof String) {
      return "{\"value\": \"" + v + "\", \"timestamp\": \"2025-05-12T11:59:13.992112+00:00Z\"}";
    }
    return "{\"value\": " + v + ", \"timestamp\": \"2025-05-12T11:59:13.992112+00:00Z\"}";
  }

  void send(String machine, String signal, Object v, LocalDateTime at) {
    processor.process(topic(machine, signal), value(v), at);
  }

  void assertNothingChanged() {
    org.junit.jupiter.api.Assertions.assertTrue(state.drainChanged().isEmpty());
  }
}
