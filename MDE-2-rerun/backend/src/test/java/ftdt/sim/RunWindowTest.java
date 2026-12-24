package ftdt.sim;

import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

/** The newest run IDs, against real persistence. */
class RunWindowTest extends FtdtSQLDBTestSetup {

  RunWindowTest() {
    super(ClientSetup.of(0));
  }

  @Test
  void namesTheNewestRunsFirst() {
    getBackend().activate();
    assertEquals(List.of(), RunWindow.newestIds(51));
    List<Long> created = new ArrayList<>();
    for (int i = 0; i < 4; i++) {
      created.add(RunStore.createRun(RunExamples.parameters(), LocalDateTime.of(2025, 1, 1, 0, i)).getGemId());
    }

    assertEquals(List.of(created.get(3), created.get(2)), RunWindow.newestIds(2));
    assertEquals(4, RunWindow.newestIds(51).size());
    assertEquals(List.of(), RunWindow.newestIds(0));
    assertEquals(List.of(), RunWindow.newestIds(-3));
  }
}
