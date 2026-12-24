package dtps.ingest;

import dtps.machines.MachineConfig;
import dtps.machines.MachineLine;
import dtps.replay.RecordedMessage;
import dtps.replay.RecordingReader;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

class IngestionPipelineTest {

  private static final String BELT = "PLC/Island 1/ConveyorBelt/ConveyorBelt01";

  @Test
  void handlesEventsInArrivalOrderAndSurvivesAFailingHandler() throws InterruptedException {
    BlockingQueue<String> handled = new LinkedBlockingQueue<>();
    IngestionPipeline pipeline = new IngestionPipeline(Set.of(BELT), event -> {
      if (event.signal().equals("fails")) {
        throw new IllegalStateException("expected by the test");
      }
      handled.add(event.signal());
    });
    for (String signal : List.of("first", "fails", "second")) {
      pipeline.enqueue(BELT + "/measurements/input/" + signal, bytes("{\"value\": 1}"));
    }
    pipeline.enqueue("PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/input/x", bytes("{\"value\": 1}"));
    pipeline.enqueue(BELT + "/measurements/input/conveyorActForward", bytes("broken"));
    pipeline.enqueue(BELT + "/measurements/input/third", bytes("{\"value\": 1}"));
    assertEquals(6, pipeline.queueLength());

    pipeline.start();
    try {
      List<String> order = new ArrayList<>();
      for (int i = 0; i < 3; i++) {
        String signal = handled.poll(5, TimeUnit.SECONDS);
        assertNotNull(signal);
        order.add(signal);
      }
      assertEquals(List.of("first", "second", "third"), order);
      assertEquals(0, pipeline.queueLength());
    } finally {
      pipeline.stop();
    }
  }

  @Test
  void acceptsEveryMessageOfTheSixMachinesInM1() throws IOException {
    MachineConfig config = MachineConfig.load("classpath:machines.json");
    Set<String> machines = config.types().stream()
        .flatMap(type -> type.instances().stream())
        .map(instance -> config.baseTopic() + instance)
        .collect(Collectors.toSet());
    Map<String, Integer> accepted = new HashMap<>();
    IngestionPipeline pipeline = new IngestionPipeline(machines,
        event -> accepted.merge(MachineLine.machineId(event.machineTopic()), 1, Integer::sum));

    for (RecordedMessage message : RecordingReader.read(Path.of("..", "material", "simple_process.csv")).messages()) {
      pipeline.handle(message.topic(), message.payload(), 0);
    }

    assertEquals(Map.of("SortingLine01", 374, "VacuumGripper01", 11_368, "ConveyorBelt01", 117,
        "VacuumGripper02", 6_080, "MultiProcessing01", 538, "HighBay01", 13_407), accepted);
  }

  private static byte[] bytes(String text) {
    return text.getBytes(StandardCharsets.UTF_8);
  }
}
