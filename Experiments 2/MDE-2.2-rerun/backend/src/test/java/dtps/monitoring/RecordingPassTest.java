/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.MachineState;
import dtps.machines.LineMachine;
import dtps.machines.MachineConfiguration;
import dtps.machines.MachineType;
import dtps.mqtt.SignalEvent;
import dtps.mqtt.SignalParser;
import dtps.replay.Message;
import dtps.replay.Recording;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;

/** All of M-1 through parsing and processing: AC-1 with Table 7.1, and AC-2. */
class RecordingPassTest {

  @Test
  void onePassOfM1GivesTheExpectedMachinesAndMetrics() throws IOException {
    List<MachineConfiguration.Instance> line = new ArrayList<>(
        MachineConfiguration.load("classpath:machines.json").instances());
    line.sort(Comparator.comparingInt(i -> LineMachine.byMachineId(i.machineId()).orElseThrow().ordinal()));
    List<MonitoringProcessor.Profile> profiles = line.stream()
        .map(i -> new MonitoringProcessor.Profile(i.mqttTopic(), i.displayName(),
            MachineType.byName(i.type()).orElseThrow(), i.co2PerEvent(), i.electricityKwhPerEvent()))
        .toList();
    SignalParser parser = new SignalParser(line.stream()
        .map(MachineConfiguration.Instance::mqttTopic).collect(Collectors.toSet()));
    MonitoringProcessor processor = new MonitoringProcessor(profiles);
    Map<String, Integer> changes = new HashMap<>();
    Map<String, Integer> runningPhases = new HashMap<>();

    for (Message message : Recording.read(Path.of(System.getProperty("dtps.recording")))) {
      Optional<SignalEvent> event = parser.parse(message.topic(), message.payload(), 0);
      if (event.isPresent()) {
        processor.process(event.get(), 0).ifPresent(change -> {
          changes.merge(change.topic(), 1, Integer::sum);
          if (change.to() == MachineState.RUNNING) {
            runningPhases.merge(change.topic(), 1, Integer::sum);
          }
        });
      }
    }

    List<String> topics = line.stream().map(MachineConfiguration.Instance::mqttTopic).toList();
    assertEquals(List.of(4, 22, 4, 7, 4, 8), topics.stream().map(changes::get).toList());
    assertEquals(List.of(1, 7, 1, 2, 1, 2), topics.stream().map(runningPhases::get).toList());
    assertEquals(List.of(374L, 11_368L, 117L, 6_080L, 538L, 13_407L),
        topics.stream().map(topic -> processor.view(topic).accepted()).toList());
    assertEquals(new MonitoringProcessor.Totals(41_000.0, 109.21), processor.totals());
    for (String topic : topics) {
      assertEquals(MachineState.INITIALIZED_IDLE, processor.view(topic).state(), topic);
    }

    // Table 7.1
    assertAllFalse(processor.view(topics.get(0)).attributes(), 3, null);
    assertGripper(processor.view(topics.get(1)).attributes(), 296.47, 0, 0);
    assertAllFalse(processor.view(topics.get(2)).attributes(), 2, null);
    assertGripper(processor.view(topics.get(3)).attributes(), 124.71, 54, 124);
    assertAllFalse(processor.view(topics.get(4)).attributes(), 11, "sensOven");
    assertAllFalse(processor.view(topics.get(5)).attributes(), 4, null);

    List<HealthScore.Machine> never = topics.stream()
        .map(topic -> new HealthScore.Machine("Never", "Unknown", false)).toList();
    assertEquals(-1, HealthScore.of(never, LocalDate.of(2026, 1, 1)));
  }

  private static void assertAllFalse(Map<String, Object> attributes, int size, String onlyTrue) {
    assertEquals(size, attributes.size());
    attributes.forEach((name, value) -> assertEquals(name.equals(onlyTrue), value, name));
  }

  private static void assertGripper(Map<String, Object> attributes, double rotation, int height, int forward) {
    assertEquals(rotation, (double) attributes.get("rotation"), 0.005);
    assertEquals(height, attributes.get("height"));
    assertEquals(forward, attributes.get("forward"));
    assertEquals(8, attributes.values().stream().filter(Boolean.FALSE::equals).count());
  }
}
