package ftdt.opt;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.FtdtManagerImpl;
import ftdt.Suggestion;
import ftdt.commands.DiscardRequest;
import ftdt.commands.RequestSuggestions;
import ftdt.service.OptimizationStartup;
import ftdt.sim.RunParameters;
import ftdt.sim.RunStore;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import java.time.LocalDateTime;
import java.util.Arrays;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * Requests and suggestions against a real SQL database (in-memory H2): they are stored, read back
 * after a restart of the manager, and deleted bottom-up without leaving rows behind.
 */
class OptimizationDbTest extends FtdtSQLDBTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 3, 1, 12, 0, 0);

  OptimizationDbTest() {
    super(ClientSetup.of(0));
  }

  private static long storeRun() {
    return RunStore.createRun(new RunParameters(0, 2, 30, 20, 2.3,
        Arrays.asList(0.7, 1.2, 1.4, 1.6, 1.8, 2.0)), START);
  }

  @Test
  void aRequestWithItsSuggestionsSurvivesARestartAndIsDiscardedCompletely() {
    getBackend().activate();
    RunIndex.instance().clear();
    long run = storeRun();
    assertTrue(new RequestSuggestions(run, true, false, false, false, false, false, false)
        .doAction().isSuccessful());
    long requestId = FtdtManager.getOptimizationRequestList().get(0).getGemId();

    FtdtManagerImpl.init();
    assertEquals(1, FtdtManager.getOptimizationRequestList().size());
    assertEquals(3, FtdtManager.getOptimizationRequestSure(requestId).getSuggestionsList().size());
    assertEquals(3, FtdtManager.getSuggestionList().size());

    assertTrue(new DiscardRequest(requestId).doAction().isSuccessful());
    FtdtManagerImpl.init();
    assertEquals(0, FtdtManager.getOptimizationRequestList().size());
    assertEquals(0, FtdtManager.getSuggestionList().size());
    assertFalse(FtdtManager.optimizationRequestOpt(requestId).isPresent());
  }

  @Test
  void theStartUpDeletesLeftoverRequestsFromTheDatabase() {
    getBackend().activate();
    RunIndex.instance().clear();
    long run = storeRun();
    assertTrue(new RequestSuggestions(run, false, false, false, false, false, false, false)
        .doAction().isSuccessful());
    assertTrue(new RequestSuggestions(run, true, true, true, true, true, true, true)
        .doAction().isSuccessful());
    FtdtManagerImpl.init();
    new OptimizationStartup().onApplicationReady();
    assertEquals(0, FtdtManager.getOptimizationRequestList().size());
    for (Suggestion s : FtdtManager.getSuggestionList()) {
      throw new AssertionError("a suggestion is left: " + s.getGemId());
    }
    assertEquals(1, RunIndex.instance().size(), "the run index was loaded from the database");
  }
}
