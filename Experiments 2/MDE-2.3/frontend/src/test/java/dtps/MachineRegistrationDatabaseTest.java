package dtps;

import dtps.machines.MachineConfig;
import dtps.machines.MachineRegistry;
import dtps.test_infrastructure.DtpsSQLDBTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;

/** The mock setup replaces the persistence layer; this runs the registry against the H2 schema. */
class MachineRegistrationDatabaseTest extends DtpsSQLDBTestSetup {

  MachineRegistrationDatabaseTest() {
    super(ClientSetup.of(1));
  }

  @Test
  void backendAndClientListAllSubclassesThroughTheSuperclass() {
    getBackend().activate();
    MachineRegistry.registerIfAbsent(MachineConfig.load("classpath:machines.json"), new Random(1));
    List<String> onBackend = describe();
    DtpsManager.getMonitoringVacuumGripperList().get(0).setForward(42);

    getClients(0).activate();

    assertEquals(6, onBackend.size());
    assertEquals(onBackend, describe());
    assertEquals(42, DtpsManager.getMonitoringVacuumGripperList().get(0).getForward());
  }

  private static List<String> describe() {
    return MachineRegistry.inLineOrder().stream()
        .map(m -> m.getClass().getSimpleName() + " " + m.getDisplayName() + " " + m.getTemperature() + " " + m.getRpm())
        .toList();
  }
}
