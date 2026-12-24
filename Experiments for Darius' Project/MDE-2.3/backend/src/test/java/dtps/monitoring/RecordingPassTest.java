package dtps.monitoring;

import dtps.MachineState;
import dtps.ingest.IngestionPipeline;
import dtps.machines.MachineConfig;
import dtps.machines.MachineLine;
import dtps.replay.RecordedMessage;
import dtps.replay.RecordingReader;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.stream.Stream;

import static org.junit.jupiter.api.Assertions.assertEquals;

/** AC-1 and AC-2: one pass of M-1 through parsing and processing. */
class RecordingPassTest {

  private static MonitoringModel model;
  private static final List<MonitoringModel.StateChange> CHANGES = new ArrayList<>();
  /** Topics of the six machines in line order. */
  private static List<String> line;

  @BeforeAll
  static void processOnePass() throws IOException {
    MachineConfig config = MachineConfig.load("classpath:machines.json");
    List<MonitoringModel.MachineDefinition> definitions = new ArrayList<>(config.types().stream()
        .flatMap(type -> type.instances().stream().map(instance -> new MonitoringModel.MachineDefinition(
            config.baseTopic() + instance, type.type(),
            MachineConfig.displayName(type.type(), MachineLine.machineId(instance)),
            type.co2PerEvent(), type.electricityKwhPerEvent())))
        .toList());
    int[] positions = MachineLine.linePositions(
        definitions.stream().map(d -> MachineLine.machineId(d.topic())).toList());
    MonitoringModel.MachineDefinition[] ordered = new MonitoringModel.MachineDefinition[definitions.size()];
    for (int i = 0; i < positions.length; i++) {
      ordered[positions[i]] = definitions.get(i);
    }
    line = Arrays.stream(ordered).map(MonitoringModel.MachineDefinition::topic).toList();
    model = new MonitoringModel(Arrays.asList(ordered));

    IngestionPipeline pipeline = new IngestionPipeline(
        Stream.of(ordered).map(MonitoringModel.MachineDefinition::topic).collect(Collectors.toSet()),
        event -> model.apply(event, event.arrivalNanos()).ifPresent(CHANGES::add));
    for (RecordedMessage message : RecordingReader.read(Path.of("..", "material", "simple_process.csv")).messages()) {
      pipeline.handle(message.topic(), message.payload(), 0);
    }
  }

  @Test
  void machinesEndAsInTable71() {
    List<MonitoringModel.MachineView> machines = model.machines();
    assertEquals(line, machines.stream().map(MonitoringModel.MachineView::topic).toList());
    machines.forEach(m -> assertEquals(MachineState.INITIALIZED_IDLE, m.state(), m.topic()));

    assertEquals(Map.of("conveyorRunning", false, "compressorRunning", false, "actRedEjector", false),
        machines.get(0).attributes());
    assertGripper(machines.get(1), 296.47, 0, 0);
    assertEquals(Map.of("forward", false, "conveyorRunning", false), machines.get(2).attributes());
    assertGripper(machines.get(3), 124.71, 54, 124);
    Map<String, Object> oven = machines.get(4).attributes();
    assertEquals(11, oven.size());
    assertEquals(List.of("sensOven"), oven.entrySet().stream()
        .filter(e -> Boolean.TRUE.equals(e.getValue())).map(Map.Entry::getKey).toList());
    assertEquals(4, machines.get(5).attributes().size());
    assertEquals(0, machines.get(5).attributes().values().stream().filter(Boolean.TRUE::equals).count());
  }

  @Test
  void statesChangeAndRunAsOften() {
    assertEquals(List.of(4L, 22L, 4L, 7L, 4L, 8L),
        line.stream().map(topic -> CHANGES.stream().filter(c -> c.topic().equals(topic)).count()).toList());
    assertEquals(List.of(1L, 7L, 1L, 2L, 1L, 2L),
        line.stream().map(topic -> CHANGES.stream()
            .filter(c -> c.topic().equals(topic) && c.to() == MachineState.RUNNING).count()).toList());
  }

  @Test
  void countsAndTotalsAreAsExpectedAndTheHealthScoreIsUnknown() {
    assertEquals(List.of(374L, 11_368L, 117L, 6_080L, 538L, 13_407L),
        model.machines().stream().map(MonitoringModel.MachineView::accepted).toList());
    assertEquals(41_000.00, model.totals().co2Grams(), 0.005);
    assertEquals(109.21, model.totals().energyKwh(), 0.005);
    assertEquals(-1, HealthScore.of(
        line.stream().map(topic -> new HealthScore.Maintenance("Never", "Unknown", false)).toList(),
        LocalDate.now()));
  }

  private static void assertGripper(MonitoringModel.MachineView gripper, double rotation, int height, int forward) {
    assertEquals(rotation, (Double) gripper.attributes().get("rotation"), 0.005);
    assertEquals(height, gripper.attributes().get("height"));
    assertEquals(forward, gripper.attributes().get("forward"));
    assertEquals(11, gripper.attributes().size());
    assertEquals(0, gripper.attributes().values().stream().filter(Boolean.TRUE::equals).count());
  }
}
