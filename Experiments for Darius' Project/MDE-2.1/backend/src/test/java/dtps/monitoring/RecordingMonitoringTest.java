/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.MachineConfig;
import dtps.MachineState;
import dtps.ingestion.MessageParser;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;

/** One pass of the whole recording M-1 through parser and processor (AC-1, AC-2). */
class RecordingMonitoringTest {

  private static final List<String> LINE_ORDER = List.of("SortingLine01", "VacuumGripper01", "ConveyorBelt01",
      "VacuumGripper02", "MultiProcessing01", "HighBay01");
  private static final Map<String, MachineKind> KINDS = Map.of(
      "SortingLine", MachineKind.SORTING_LINE, "VacuumGripper", MachineKind.VACUUM_GRIPPER,
      "ConveyorBelt", MachineKind.CONVEYOR_BELT, "MultiProcessingwithOven", MachineKind.MULTI_PROCESSING,
      "HighBay", MachineKind.HIGH_BAY);

  private static final Map<String, String> topics = new LinkedHashMap<>();
  private static final Map<String, Integer> stateChanges = new HashMap<>();
  private static final Map<String, Integer> runningPhases = new HashMap<>();
  private static MonitoringProcessor processor;

  @BeforeAll
  static void processOnePass() throws IOException {
    Map<String, MachineConfig.Instance> byId = MachineConfig.load("classpath:machines.json").instances()
        .stream().collect(Collectors.toMap(MachineConfig.Instance::machineId, i -> i));
    List<MachineSnapshot> machines = new ArrayList<>();
    for (String id : LINE_ORDER) {
      MachineConfig.Instance i = byId.get(id);
      topics.put(id, i.mqttTopic());
      machines.add(new MachineSnapshot(KINDS.get(i.type()), i.mqttTopic(), i.displayName(),
          i.co2PerEvent(), i.electricityKwhPerEvent()));
    }
    processor = new MonitoringProcessor(machines, System::nanoTime);
    var parser = new MessageParser(machines.stream().map(MachineSnapshot::mqttTopic).collect(Collectors.toSet()));

    for (String line : Files.readAllLines(Path.of(System.getProperty("dtps.recording")), StandardCharsets.UTF_8)) {
      // topic,"payload with doubled quotes",qos,retain,time,delta
      int comma = line.indexOf(',');
      String payload = line.substring(comma + 2, line.lastIndexOf('"')).replace("\"\"", "\"");
      if (parser.parse(line.substring(0, comma), payload.getBytes(StandardCharsets.UTF_8), System.nanoTime())
          instanceof MessageParser.Accepted accepted) {
        processor.process(accepted.event()).ifPresent(change -> {
          stateChanges.merge(change.mqttTopic(), 1, Integer::sum);
          if (change.to() == MachineState.RUNNING) {
            runningPhases.merge(change.mqttTopic(), 1, Integer::sum);
          }
        });
      }
    }
  }

  private static MachineSnapshot machine(String id) {
    return processor.machine(topics.get(id));
  }

  private static <T> List<T> inLineOrder(java.util.function.Function<String, T> value) {
    return LINE_ORDER.stream().map(value).toList();
  }

  private static List<String> trueFlags(MachineSnapshot machine) {
    return machine.values().entrySet().stream()
        .filter(e -> Boolean.TRUE.equals(e.getValue())).map(Map.Entry::getKey).toList();
  }

  private static String position(MachineSnapshot gripper) {
    return String.format(Locale.ROOT, "rotation %.2f, height %d, forward %d",
        (double) gripper.value("rotation"), (int) gripper.value("height"), (int) gripper.value("forward"));
  }

  @Test
  void theMachinesEndAsInTable71() {
    LINE_ORDER.forEach(id -> assertEquals(MachineState.INITIALIZED_IDLE, machine(id).state(), id));
    assertEquals(List.of(), trueFlags(machine("SortingLine01")));
    assertEquals(List.of(), trueFlags(machine("VacuumGripper01")));
    assertEquals("rotation 296.47, height 0, forward 0", position(machine("VacuumGripper01")));
    assertEquals(List.of(), trueFlags(machine("ConveyorBelt01")));
    assertEquals(List.of(), trueFlags(machine("VacuumGripper02")));
    assertEquals("rotation 124.71, height 54, forward 124", position(machine("VacuumGripper02")));
    assertEquals(List.of("sensOven"), trueFlags(machine("MultiProcessing01")));
    assertEquals(11, machine("MultiProcessing01").values().size());
    assertEquals(List.of(), trueFlags(machine("HighBay01")));
  }

  @Test
  void theStatesChangeAsOftenAsStatedInAc1() {
    assertEquals(List.of(4, 22, 4, 7, 4, 8), inLineOrder(id -> stateChanges.get(topics.get(id))));
    assertEquals(List.of(1, 7, 1, 2, 1, 2), inLineOrder(id -> runningPhases.get(topics.get(id))));
  }

  @Test
  void countsAndTotalsAreThoseOfAc2() {
    assertEquals(List.of(374L, 11_368L, 117L, 6_080L, 538L, 13_407L),
        inLineOrder(id -> machine(id).acceptedMessages()));
    assertEquals("41000.00", String.format(Locale.ROOT, "%.2f", processor.values().co2Grams()));
    assertEquals("109.21", String.format(Locale.ROOT, "%.2f", processor.values().electricityKwh()));
  }

  @Test
  void theHealthScoreStaysUnknownWithoutMaintenanceDates() {
    var maintenance = inLineOrder(id -> new HealthScore.Maintenance("Never", "Unknown", false));

    assertEquals(-1, HealthScore.of(maintenance, LocalDate.now()));
  }
}
