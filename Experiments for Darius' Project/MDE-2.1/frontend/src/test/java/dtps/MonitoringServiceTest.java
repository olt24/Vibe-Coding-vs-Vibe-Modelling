/* (c) https://github.com/MontiCore/monticore */

package dtps;

import dtps.ingestion.MessageParser;
import dtps.monitoring.MachineBindings;
import dtps.monitoring.MachineKind;
import dtps.monitoring.MonitoringService;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Queue;
import java.util.Set;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;
import static org.junit.jupiter.api.Assertions.assertNotSame;

/** Monitoring on the domain objects. Domain writes run on the test's thread. */
class MonitoringServiceTest extends DtpsMockTestSetup {

  private static final LocalDate TODAY = LocalDate.of(2026, 3, 15);
  private static final Clock CLOCK = Clock.fixed(Instant.parse("2026-03-15T12:00:00Z"), ZoneOffset.UTC);
  private static final String BELT_TOPIC = "PLC/Island 1/ConveyorBelt/ConveyorBelt01";

  private MonitoringService service;
  private MessageParser parser;

  MonitoringServiceTest() {
    super(ClientSetup.of(1));
  }

  /** Starts the backend's data and monitoring as the server does. */
  private void startBackend(DomainWriter writer) {
    Logger.getLogger(MonitoringService.class.getName()).setLevel(Level.WARNING);
    getBackend().activate();
    new DtpsServerApplication().initEntities();
    service = MonitoringService.forRegisteredMachines(writer, CLOCK);
    parser = new MessageParser(service.machineTopics());
  }

  private void startBackend() {
    startBackend(new DomainWriter(Runnable::run));
  }

  private void receive(String topic, String payload) {
    if (parser.parse(topic, payload.getBytes(StandardCharsets.UTF_8), System.nanoTime())
        instanceof MessageParser.Accepted accepted) {
      service.accept(accepted.event());
    }
  }

  private void receiveRecording() throws IOException {
    for (String line : Files.readAllLines(Path.of(System.getProperty("dtps.recording")), StandardCharsets.UTF_8)) {
      // topic,"payload with doubled quotes",qos,retain,time,delta
      int comma = line.indexOf(',');
      receive(line.substring(0, comma),
          line.substring(comma + 2, line.lastIndexOf('"')).replace("\"\"", "\""));
    }
    service.flush();
  }

  private static <M extends MonitoringMachine> M machine(Class<M> type, String displayName) {
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      if (machine.getDisplayName().equals(displayName)) {
        return assertInstanceOf(type, machine);
      }
    }
    throw new AssertionError("no machine " + displayName);
  }

  private static GlobalStats globalStats() {
    return DtpsManager.getGlobalStatsList().get(0);
  }

  /** Every attribute and value of every machine, with its state. */
  private static List<String> everything() {
    return MachineRegistry.inLineOrder().stream()
        .map(m -> m.getDisplayName() + " " + m.getState() + " " + MachineBindings.of(MachineBindings.kindOf(m))
            .stream().map(b -> b.attribute() + "=" + b.get().apply(m)).collect(Collectors.joining(",")))
        .toList();
  }

  private static List<String> trueFlags(MonitoringMachine machine) {
    return MachineBindings.of(MachineBindings.kindOf(machine)).stream()
        .filter(b -> Boolean.TRUE.equals(b.get().apply(machine))).map(MachineBindings.Binding::attribute).toList();
  }

  private static String position(MonitoringVacuumGripper gripper) {
    return String.format(Locale.ROOT, "rotation %.2f, height %d, forward %d",
        (double) gripper.getRotation(), (int) gripper.getHeight(), (int) gripper.getForward());
  }

  /** The attribute names the model declares for a class. */
  private static Set<String> modelAttributes(String className) throws IOException {
    String model = Files.readString(Path.of(System.getProperty("dtps.model")));
    Matcher body = Pattern.compile("class " + className + " extends MonitoringMachine \\{(.*?)\\n  \\}",
        Pattern.DOTALL).matcher(model);
    if (!body.find()) {
      throw new AssertionError(className + " not found in the model");
    }
    return Pattern.compile("(?m)^\\s+\\w+ (\\w+);").matcher(body.group(1)).results()
        .map(r -> r.group(1)).collect(Collectors.toSet());
  }

  @Test
  void everyAttributeOfTheModelHasABindingAndTheRegisteredInitialValue() throws IOException {
    startBackend();

    for (MonitoringMachine machine : MachineRegistry.inLineOrder()) {
      MachineKind kind = MachineBindings.kindOf(machine);
      Set<String> bound = MachineBindings.of(kind).stream()
          .map(MachineBindings.Binding::attribute).collect(Collectors.toSet());
      // not the object's class name: the generated builders are subclasses of the model classes
      String modelClass = switch (kind) {
        case SORTING_LINE -> "MonitoringSortingLine";
        case VACUUM_GRIPPER -> "MonitoringVacuumGripper";
        case CONVEYOR_BELT -> "MonitoringConveyorBelt";
        case MULTI_PROCESSING -> "MonitoringMultiProcessing";
        case HIGH_BAY -> "MonitoringHighBay";
      };
      assertEquals(modelAttributes(modelClass), bound, kind.name());
      assertEquals(kind.initialValues().keySet(), bound, kind.name());
      for (MachineBindings.Binding binding : MachineBindings.of(kind)) {
        assertEquals(kind.initialValues().get(binding.attribute()), binding.get().apply(machine),
            kind + " " + binding.attribute());
      }
    }
  }

  @Test
  void onePassOfM1GivesTable71TheTotalsAndAnUnknownHealthScore() throws IOException {
    startBackend();

    receiveRecording();

    for (MonitoringMachine machine : MachineRegistry.inLineOrder()) {
      assertEquals(MachineState.INITIALIZED_IDLE, machine.getState(), machine.getDisplayName());
      assertEquals("Never", machine.getLastMaintenance());
      assertEquals("Unknown", machine.getMaintenanceDue());
    }
    for (String allFalse : List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2",
        "HighBay #1")) {
      assertEquals(List.of(), trueFlags(machine(MonitoringMachine.class, allFalse)), allFalse);
    }
    assertEquals(List.of("sensOven"),
        trueFlags(machine(MonitoringMultiProcessing.class, "MultiProcessingwithOven #1")));
    assertEquals("rotation 296.47, height 0, forward 0",
        position(machine(MonitoringVacuumGripper.class, "VacuumGripper #1")));
    assertEquals("rotation 124.71, height 54, forward 124",
        position(machine(MonitoringVacuumGripper.class, "VacuumGripper #2")));
    assertEquals("41000.00", String.format(Locale.ROOT, "%.2f", (double) globalStats().getTotalCo2Emissions()));
    assertEquals("109.21",
        String.format(Locale.ROOT, "%.2f", (double) globalStats().getTotalEnergyConsumption()));
    assertEquals(-1, (int) globalStats().getHealthScore());
  }

  @Test
  void theThreeMessagesOfAc3GiveErrorThenRunningAndChangeNothingElse() {
    startBackend();
    List<String> before = everything();
    MonitoringConveyorBelt belt = machine(MonitoringConveyorBelt.class, "ConveyorBelt #1");

    receive(BELT_TOPIC + "/measurements/internal/isExecuting", "not json");
    assertEquals(MachineState.ERROR, belt.getState());
    receive(BELT_TOPIC + "/measurements/internal/isExecuting", "{\"value\": true}");
    assertEquals(MachineState.RUNNING, belt.getState());
    receive("PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/internal/isExecuting",
        "{\"value\": true}");
    service.flush();

    List<String> after = everything();
    for (int i = 0; i < before.size(); i++) {
      assertEquals(before.get(i).startsWith("ConveyorBelt #1")
          ? before.get(i).replace("STOPPED", "RUNNING") : before.get(i), after.get(i));
    }
    assertEquals(0.0, (double) globalStats().getTotalCo2Emissions());
  }

  @Test
  void aStateThatLastsAMomentIsStillWrittenAndInOrder() {
    Queue<Runnable> writes = new ArrayDeque<>();
    startBackend(new DomainWriter(writes::add));
    MonitoringConveyorBelt belt = machine(MonitoringConveyorBelt.class, "ConveyorBelt #1");

    receive(BELT_TOPIC + "/measurements/internal/isExecuting", "not json");
    receive(BELT_TOPIC + "/measurements/internal/isExecuting", "{\"value\": true}");
    service.flush();
    assertEquals(MachineState.STOPPED, belt.getState(), "nothing is written outside the writer");

    List<MachineState> written = new ArrayList<>();
    while (!writes.isEmpty()) {
      writes.remove().run();
      written.add(belt.getState());
    }
    // the two state writes, then the flush, which leaves the state alone
    assertEquals(List.of(MachineState.ERROR, MachineState.RUNNING, MachineState.RUNNING), written);
  }

  @Test
  void aRepeatedValueIsNotWrittenAgain() {
    startBackend();
    MonitoringConveyorBelt belt = machine(MonitoringConveyorBelt.class, "ConveyorBelt #1");
    List<String> writes = new ArrayList<>();
    belt.addObserver(new MonitoringConveyorBeltObserver() {
      @Override
      public void notifySetForward(MonitoringConveyorBelt b, Boolean old, Boolean value) {
        writes.add("forward=" + value);
      }

      @Override
      public void notifySetConveyorRunning(MonitoringConveyorBelt b, Boolean old, Boolean value) {
        writes.add("conveyorRunning=" + value);
      }
    });

    for (int i = 0; i < 3; i++) {
      receive(BELT_TOPIC + "/measurements/input/conveyorActForward", "{\"value\": true}");
      service.flush();
    }
    service.flush();

    assertEquals(List.of("forward=true", "conveyorRunning=true"), writes);
  }

  @Test
  void theHealthScoreFollowsStateChangesAndNewMaintenanceDates() {
    startBackend();
    MonitoringConveyorBelt belt = machine(MonitoringConveyorBelt.class, "ConveyorBelt #1");
    belt.setLastMaintenance(TODAY.minusDays(10).toString());
    belt.setMaintenanceDue(TODAY.plusDays(20).toString());
    assertEquals(-1, (int) globalStats().getHealthScore(), "not yet recomputed");

    service.recomputeHealthScore();
    assertEquals(67, (int) globalStats().getHealthScore());

    receive(BELT_TOPIC + "/measurements/internal/isExecuting", "not json");
    assertEquals(25, (int) globalStats().getHealthScore());
    receive(BELT_TOPIC + "/measurements/internal/isExecuting", "{\"value\": true}");
    assertEquals(67, (int) globalStats().getHealthScore());

    MonitoringHighBay bay = machine(MonitoringHighBay.class, "HighBay #1");
    bay.setLastMaintenance(TODAY.minusDays(15).toString());
    bay.setMaintenanceDue(TODAY.plusDays(15).toString());
    service.recomputeHealthScore();
    assertEquals(59, (int) globalStats().getHealthScore());
  }

  @Test
  void aClientSeesTheNewValuesAndTotals() {
    startBackend();
    getClients(0).activate();
    MonitoringConveyorBelt onClient = machine(MonitoringConveyorBelt.class, "ConveyorBelt #1");
    GlobalStats statsOnClient = globalStats();
    assertEquals(MachineState.STOPPED, onClient.getState());
    assertFalse(onClient.isForward());

    getBackend().activate();
    assertNotSame(onClient, machine(MonitoringConveyorBelt.class, "ConveyorBelt #1"));
    receive(BELT_TOPIC + "/measurements/internal/isExecuting", "{\"value\": true}");
    for (int i = 0; i < 99; i++) {
      receive(BELT_TOPIC + "/measurements/input/conveyorActForward", "{\"value\": true}");
    }
    service.flush();

    getClients(0).activate();
    assertEquals(MachineState.RUNNING, onClient.getState());
    assertEquals(true, onClient.isForward());
    assertEquals(80.0, (double) statsOnClient.getTotalCo2Emissions(), 1e-9);
    assertEquals(0.1, (double) statsOnClient.getTotalEnergyConsumption(), 1e-9);
  }
}
