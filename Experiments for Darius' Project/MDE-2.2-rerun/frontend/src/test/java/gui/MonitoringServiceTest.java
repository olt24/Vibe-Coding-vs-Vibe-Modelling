/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.DtpsServerApplication;
import dtps.GlobalStats;
import dtps.MachineState;
import dtps.MonitoringConveyorBelt;
import dtps.MonitoringHighBay;
import dtps.MonitoringMachine;
import dtps.MonitoringMultiProcessing;
import dtps.MonitoringSortingLine;
import dtps.MonitoringVacuumGripper;
import dtps.machines.MachineConfiguration;
import dtps.machines.MachineRegistry;
import dtps.monitoring.MonitoringService;
import dtps.mqtt.SignalParser;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Random;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MonitoringServiceTest extends DtpsMockTestSetup {

  private static final LocalDate TODAY = LocalDate.of(2026, 3, 15);
  private static final String BELT = "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/";
  private static final String GRIPPER = "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/";

  private MonitoringService service;
  private SignalParser parser;

  MonitoringServiceTest() {
    super(ClientSetup.of(1));
  }

  private void start() {
    getBackend().activate();
    DtpsServerApplication.createInitialGlobalStats();
    MachineRegistry.register(MachineConfiguration.load("classpath:machines.json"), new Random(7));
    Set<String> topics = new HashSet<>();
    for (MonitoringMachine machine : MachineRegistry.inLineOrder()) {
      topics.add(machine.getMqttTopic());
    }
    parser = new SignalParser(topics);
    service = new MonitoringService(DomainWriter.immediate(),
        Clock.fixed(TODAY.atStartOfDay(ZoneOffset.UTC).toInstant(), ZoneOffset.UTC), () -> 0);
  }

  private void publish(String topic, String payload) {
    parser.parse(topic, payload.getBytes(StandardCharsets.UTF_8), System.nanoTime()).ifPresent(service::accept);
  }

  private static MonitoringMachine machine(String scheduleKey) {
    return MachineRegistry.byScheduleKey(scheduleKey).orElseThrow();
  }

  private static GlobalStats stats() {
    return DtpsManager.getGlobalStatsList().get(0);
  }

  @Test
  void writesTheStateAtOnceAndTheRestWhenFlushedAndOnlyIfItDiffers() {
    start();

    publish(GRIPPER + "isExecuting", "{\"value\": true}");
    publish(GRIPPER + "vacuumSensRotEncoderCounter", "{\"value\": 2690}");
    publish(GRIPPER + "vacuumActValve", "{\"value\": true}");

    MonitoringVacuumGripper gripper = (MonitoringVacuumGripper) machine("vacuumGripper1");
    assertEquals(MachineState.RUNNING, gripper.getState());
    assertEquals(0.0, gripper.getRotation());
    assertEquals(2, service.flush());
    assertEquals(343.53, gripper.getRotation(), 0.005);
    assertTrue(gripper.isValve());
    assertEquals(0, service.flush());

    publish(GRIPPER + "vacuumActValve", "{\"value\": false}");
    publish(GRIPPER + "vacuumActValve", "{\"value\": true}");
    assertEquals(0, service.flush(), "the value is back to what the domain holds");
  }

  @Test
  void writesEveryAttributeOfEveryKindOfMachine() {
    start();
    String island = "PLC/Island 1/";
    List<String> flags = new ArrayList<>();
    for (String signal : List.of("sortingLineActMotorConveyor", "sortingLineActCompressorOn",
        "sortingLineActRedEjector")) {
      flags.add(island + "SortingLine/SortingLine01/measurements/output/" + signal);
    }
    for (String signal : List.of("vacuumActVerticalUp", "vacuumActVerticalDown", "vacuumActRotRight",
        "vacuumActRotLeft", "vacuumActArmOut", "vacuumActArmIn", "vacuumActCompressorOn", "vacuumActValve")) {
      flags.add(island + "VacuumGripper/VacuumGripper02/measurements/output/" + signal);
    }
    for (String signal : List.of("multiProcessingActOvenInward", "multiProcessingSensOven",
        "multiProcessingOvenLight", "multiProcessingActGripperToOven", "multiProcessingSensTurntablePosVacuum",
        "multiProcessingActRotClockwise", "multiProcessingSensTurntablePosSaw", "multiProcessingActSaw",
        "multiProcessingActConveyorForward", "multiProcessingCompressor", "isExecuting")) {
      flags.add(island + "MultiProcessing/MultiProcessing01/measurements/output/" + signal);
    }
    for (String signal : List.of("highbayActDown", "highbayActUp", "highbayActCantileverForward",
        "highbayActCantileverBackward")) {
      flags.add(island + "HighBay/HighBay01/measurements/output/" + signal);
    }
    flags.add(BELT + "conveyorActForward");
    for (String topic : flags) {
      publish(topic, "{\"value\": true}");
    }
    publish(island + "VacuumGripper/VacuumGripper02/measurements/input/vacuumSensVerticalEncoderCounter",
        "{\"value\": 810}");
    publish(island + "VacuumGripper/VacuumGripper02/measurements/input/vacuumSensArmEncoderCounter",
        "{\"value\": 1853}");

    service.flush();

    MonitoringSortingLine sorting = (MonitoringSortingLine) machine("sortingLine");
    assertTrue(sorting.isConveyorRunning() && sorting.isCompressorRunning() && sorting.isActRedEjector());
    MonitoringVacuumGripper gripper = (MonitoringVacuumGripper) machine("vacuumGripper2");
    assertTrue(gripper.isActVerticalUp() && gripper.isActVerticalDown() && gripper.isActRotRight()
        && gripper.isActRotLeft() && gripper.isActArmOut() && gripper.isActArmIn()
        && gripper.isCompressorOn() && gripper.isValve());
    assertEquals(54, gripper.getHeight());
    assertEquals(124, gripper.getForward());
    MonitoringMultiProcessing processing = (MonitoringMultiProcessing) machine("multiProcessing");
    assertTrue(processing.isConveyorRunning() && processing.isActOvenInward() && processing.isSensOven()
        && processing.isOvenLight() && processing.isActGripperToOven() && processing.isSensTurntablePosVacuum()
        && processing.isActRotClockwise() && processing.isSensTurntablePosSaw() && processing.isActSaw()
        && processing.isConveyorForward() && processing.isCompressor());
    MonitoringHighBay highBay = (MonitoringHighBay) machine("highBay");
    assertTrue(highBay.isActDown() && highBay.isActUp() && highBay.isActCantileverForward()
        && highBay.isActCantileverBackward());
    MonitoringConveyorBelt belt = (MonitoringConveyorBelt) machine("conveyorBelt");
    assertTrue(belt.isForward() && belt.isConveyorRunning());
  }

  @Test
  void aClientReadsProcessedValuesAndTotals() {
    start();
    for (int i = 0; i < 100; i++) {
      publish(BELT + "conveyorActForward", "{\"value\": true}");
    }
    publish(BELT + "isExecuting", "{\"value\": true}");
    service.flush();

    getClients(0).activate();

    List<MonitoringMachine> belts = new ArrayList<>();
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      if (machine instanceof MonitoringConveyorBelt) {
        belts.add(machine);
      }
    }
    MonitoringConveyorBelt belt = (MonitoringConveyorBelt) belts.get(0);
    assertEquals(MachineState.RUNNING, belt.getState());
    assertTrue(belt.isForward() && belt.isConveyorRunning());
    assertEquals(80.0, stats().getTotalCo2Emissions(), 1e-9);
    assertEquals(0.1, stats().getTotalEnergyConsumption(), 1e-9);
    assertEquals(-1, stats().getHealthScore());
  }

  @Test
  void ac3ChangesOnlyTheBelt() {
    start();
    List<String> before = describeAll();

    publish(BELT + "isExecuting", "not json");
    assertEquals(MachineState.ERROR, machine("conveyorBelt").getState());
    publish(BELT + "isExecuting", "{\"value\": true}");
    assertEquals(MachineState.RUNNING, machine("conveyorBelt").getState());
    List<String> afterBelt = describeAll();
    publish("PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/internal/isExecuting", "{\"value\": true}");
    service.flush();

    assertEquals(afterBelt, describeAll());
    before.set(2, afterBelt.get(2));
    assertEquals(before, afterBelt);
  }

  private static List<String> describeAll() {
    List<String> machines = new ArrayList<>();
    for (MonitoringMachine machine : MachineRegistry.inLineOrder()) {
      machines.add(machine.getDisplayName() + " " + machine.getState());
    }
    return machines;
  }

  @Test
  void recomputesTheHealthScoreAfterChangedDatesAndOnStateChanges() {
    start();
    machine("conveyorBelt").setLastMaintenance(TODAY.minusDays(10).toString());
    machine("conveyorBelt").setMaintenanceDue(TODAY.plusDays(20).toString());
    assertEquals(-1, stats().getHealthScore());

    service.recomputeHealthScore();
    assertEquals(67, stats().getHealthScore());

    publish(BELT + "isExecuting", "not json");
    assertEquals(25, stats().getHealthScore());
    publish(BELT + "isExecuting", "{\"value\": false}");
    assertEquals(67, stats().getHealthScore());
  }
}
