package ftdt;

import ftdt.sim.RunIdSource;
import jsweet.lang.Erased;

import java.util.List;
import java.util.Optional;

/**
 * The persistence of the mock test setups. The generated lookup of the singleton by ID answers
 * "not found", so that no client of a test could read it; this answers it as the real manager does.
 */
@Erased
public class FtdtMock extends FtdtMockTOP implements RunIdSource {

  @Override
  protected Optional<SimulationService> _doSimulationServiceOpt(long gemId) {
    // the ID of a singleton does not matter
    return Optional.of(_doGetSimulationService());
  }

  @Override
  public List<Long> allRunIds() {
    return _doGetSimulationRunList().getIDs();
  }
}
