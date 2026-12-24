/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import dtps.MachineConfig;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

/** Passes the whole recording M-1 through the parser. */
class RecordingIngestionTest {

  /** Topic and payload of a line of the recording: {@code topic,"payload with doubled quotes",...} */
  private static String[] topicAndPayload(String line) {
    int comma = line.indexOf(',');
    int end = line.lastIndexOf('"');
    return new String[] {
        line.substring(0, comma), line.substring(comma + 2, end).replace("\"\"", "\"")};
  }

  @Test
  void acceptsTheCountsOfEveryMachineAndIgnoresOnlyForeignTraffic() throws IOException {
    var parser = new MessageParser(MachineConfig.load("classpath:machines.json").instances().stream()
        .map(MachineConfig.Instance::mqttTopic).collect(Collectors.toSet()));
    Map<String, Integer> accepted = new TreeMap<>();
    Map<String, Integer> ignored = new TreeMap<>();
    List<String> rejected = new ArrayList<>();

    for (String line : Files.readAllLines(Path.of(System.getProperty("dtps.recording")), StandardCharsets.UTF_8)) {
      String[] message = topicAndPayload(line);
      var result = parser.parse(message[0], message[1].getBytes(StandardCharsets.UTF_8), 0);
      if (result instanceof MessageParser.Accepted event) {
        assertNull(event.problem(), line);
        accepted.merge(MachineConfig.machineIdOf(event.event().machineTopic()), 1, Integer::sum);
      } else if (result instanceof MessageParser.Ignored foreign) {
        ignored.merge(foreign.reason(), 1, Integer::sum);
      } else {
        rejected.add(line);
      }
    }

    assertEquals(List.of(374, 11_368, 117, 6_080, 538, 13_407),
        List.of("SortingLine01", "VacuumGripper01", "ConveyorBelt01", "VacuumGripper02", "MultiProcessing01",
            "HighBay01").stream().map(accepted::get).toList());
    assertEquals(6, accepted.size());
    assertEquals(Map.of("island-level event", 17, "unregistered machine", 10), ignored);
    assertEquals(List.of(), rejected);
  }
}
