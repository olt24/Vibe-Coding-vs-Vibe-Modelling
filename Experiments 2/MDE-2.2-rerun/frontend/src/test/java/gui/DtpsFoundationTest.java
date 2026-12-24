/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DtpsManager;
import dtps.DtpsServerApplication;
import dtps.GlobalStats;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.monitoring.MonitoringOverview;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;

class DtpsFoundationTest extends DtpsMockTestSetup {

  DtpsFoundationTest() {
    super(ClientSetup.of(1));
  }

  @Test
  void backendHoldsExactlyOneGlobalStatsWithInitialValues() {
    getBackend().activate();
    GlobalStats first = DtpsServerApplication.createInitialGlobalStats();
    GlobalStats second = DtpsServerApplication.createInitialGlobalStats();

    assertEquals(1, DtpsManager.getGlobalStatsList().size());
    assertEquals(first.getGemId(), second.getGemId());
    assertEquals(-1, first.getHealthScore());
    assertEquals(0.0, first.getTotalCo2Emissions());
    assertEquals(0.0, first.getTotalEnergyConsumption());
  }

  @Test
  void repeatedInitialisationKeepsExistingValues() {
    getBackend().activate();
    DtpsServerApplication.createInitialGlobalStats().setHealthScore(80);

    assertEquals(80, DtpsServerApplication.createInitialGlobalStats().getHealthScore());
  }

  @Test
  void clientReadsTheSameInstance() {
    getBackend().activate();
    GlobalStats backend = DtpsServerApplication.createInitialGlobalStats();
    long id = backend.getGemId();

    getClients(0).activate();
    assertEquals(1, DtpsManager.getGlobalStatsList().size());
    GlobalStats client = DtpsManager.getGlobalStatsList().get(0);

    assertNotSame(backend, client);
    assertEquals(id, client.getGemId());
    assertEquals(-1, client.getHealthScore());
    assertEquals(0.0, client.getTotalCo2Emissions());
    assertEquals(0.0, client.getTotalEnergyConsumption());
  }

  @Test
  void startViewInitialises() {
    getClients(0).activate();

    assertDoesNotThrow(() -> new MonitoringOverview().init());
  }
}
