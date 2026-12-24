package dtps;

import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;

class GlobalStatsSynchronisationTest extends DtpsMockTestSetup {

  GlobalStatsSynchronisationTest() {
    super(ClientSetup.of(1));
  }

  @Test
  void clientSeesTheSingleInstanceCreatedByTheBackend() {
    getBackend().activate();
    GlobalStatsInitializer.createIfAbsent();
    GlobalStatsInitializer.createIfAbsent();

    assertEquals(1, DtpsManager.getGlobalStatsList().size());
    GlobalStats onBackend = DtpsManager.getGlobalStatsList().get(0);

    getClients(0).activate();

    assertEquals(1, DtpsManager.getGlobalStatsList().size());
    GlobalStats onClient = DtpsManager.getGlobalStatsList().get(0);
    assertNotSame(onBackend, onClient);
    assertEquals(onBackend.getGemId(), onClient.getGemId());
    assertEquals(-1, onClient.getHealthScore());
    assertEquals(0.0, onClient.getTotalCo2Emissions());
    assertEquals(0.0, onClient.getTotalEnergyConsumption());
  }
}
