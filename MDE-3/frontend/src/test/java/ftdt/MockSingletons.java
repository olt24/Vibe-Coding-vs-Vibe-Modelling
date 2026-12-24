package ftdt;

/**
 * Test helper in the generated package: the generated mock manager only gives a client its
 * singleton when a dummy provider is set (its optional lookup of a singleton otherwise answers
 * "empty"), and the field is protected. Enable it for a test and always disable it afterwards,
 * because the field is static.
 */
public final class MockSingletons {

  private MockSingletons() {
  }

  public static void enable() {
    FtdtMock.dummyProvider = new FtdtDummyProvider();
  }

  public static void disable() {
    FtdtMock.dummyProvider = null;
  }

  /**
   * Loads the SimulationService singleton into the active client and switches the provider off
   * again before returning. A page or component that starts afterwards finds the singleton in
   * the client manager and does not need the provider, which would otherwise also make the mock
   * invent twins, runs and other objects while the page loads its lists.
   */
  public static void loadSimulationServiceForClient() {
    enable();
    try {
      FtdtManager.getSimulationService();
    } finally {
      disable();
    }
  }

  /** Loads the OptimizationService singleton into the active client, like the method above. */
  public static void loadOptimizationServiceForClient() {
    enable();
    try {
      FtdtManager.getOptimizationService();
    } finally {
      disable();
    }
  }
}
