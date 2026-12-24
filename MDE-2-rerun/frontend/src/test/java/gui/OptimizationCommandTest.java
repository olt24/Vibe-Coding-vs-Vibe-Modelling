package gui;

import ftdt.FtdtManager;
import ftdt.OptimizationService;
import ftdt.sim.RunParameters;
import ftdt.sim.RunStore;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.Collections;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/* A client asks the backend for suggestions and discards them again. */
class OptimizationCommandTest extends FtdtMockTestSetup {

  OptimizationCommandTest() {
    super(ClientSetup.of(1));
  }

  @Test
  void aClientRequestsAndDiscardsSuggestions() {
    getBackend().activate();
    long run = RunStore.createRun(new RunParameters(0, 2, 30, 2, 1.0, Collections.nCopies(6, 1.0)),
        LocalDateTime.of(2025, 5, 2, 9, 5, 3)).getGemId();

    getClients(0).activate();
    long request = OptimizationService.executeRequestSuggestions(run, true, false, false, false, false, false, false)
        .get();

    getBackend().activate();
    assertTrue(request > 0);
    assertEquals(1, FtdtManager.getOptimizationRequestList().size());
    assertEquals(3, FtdtManager.getOptimizationRequestSure(request).getSuggestionsList().size());

    getClients(0).activate();
    OptimizationService.executeDiscardRequest(request);

    getBackend().activate();
    assertTrue(FtdtManager.getOptimizationRequestList().isEmpty());
    assertTrue(FtdtManager.getSuggestionList().isEmpty());
  }
}
