package dtps;

/** Creates the single {@link GlobalStats} instance of a running backend. */
public final class GlobalStatsInitializer {

  public static final int UNKNOWN_HEALTH_SCORE = -1;

  private GlobalStatsInitializer() {
  }

  /** Creates the instance with unknown health score and zero totals, unless one exists already. */
  public static void createIfAbsent() {
    if (!DtpsManager.getGlobalStatsList().isEmpty()) {
      return;
    }
    DtpsManager.globalStatsBuilder()
        .healthScore(UNKNOWN_HEALTH_SCORE)
        .totalCo2Emissions(0.0)
        .totalEnergyConsumption(0.0)
        .build()
        .orElseThrow(() -> new IllegalStateException("GlobalStats could not be created"));
  }
}
