package ftdt.sim;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class SimConstantsTest {

  @Test
  void constantsHaveTheValuesOfTable13() {
    assertEquals(24.0, SimConstants.IDLE_ENERGY_USAGE);
    assertEquals(120.0, SimConstants.ACTIVE_ENERGY_USAGE);
    assertEquals(60.0, SimConstants.RESTART_ENERGY_USAGE);
    assertEquals(20, SimConstants.HEAT_THRESHOLD);
    assertEquals(180_000L, SimConstants.COOLING_INTERVAL_MS);
    assertEquals(30_000L, SimConstants.OVERHEAT_TIMEOUT);
    assertEquals(5_000L, SimConstants.RESTART_TIME);
    assertEquals(100, SimConstants.MAX_PACKETS);
    assertEquals(5, SimConstants.K);
    assertEquals(1000, SimConstants.PREDICTION_RANDOM_SAMPLES);
  }
}
