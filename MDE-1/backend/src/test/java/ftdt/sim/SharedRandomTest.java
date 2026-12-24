package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The seeded generator of the model (SRS SIM-11). */
class SharedRandomTest {

  private static List<PackageColour> draw(SharedRandom random, int count) {
    List<PackageColour> list = new ArrayList<>();
    for (int i = 0; i < count; i++) {
      list.add(random.nextColour());
    }
    return list;
  }

  @Test
  void theSameSeedGivesTheSameColours() {
    assertEquals(draw(new SharedRandom(42), 200), draw(new SharedRandom(42), 200));
  }

  @Test
  void differentSeedsGiveDifferentColours() {
    assertNotEquals(draw(new SharedRandom(1), 200), draw(new SharedRandom(2), 200));
  }

  @Test
  void coloursAreDrawnUniformly() {
    int[] counts = new int[3];
    SharedRandom random = new SharedRandom(7);
    int n = 30_000;
    for (int i = 0; i < n; i++) {
      counts[random.nextColour().ordinal()]++;
    }
    for (int count : counts) {
      assertTrue(Math.abs(count - n / 3.0) < n * 0.02, "count " + count);
    }
  }

  @Test
  void theEnvironmentValueWinsOverTheProperty() {
    assertEquals(11L, SharedRandom.configuredSeed("11", "22"));
    assertEquals(22L, SharedRandom.configuredSeed(null, "22"));
    assertEquals(22L, SharedRandom.configuredSeed("", " 22 "));
  }

  @Test
  void anUnusableValueFallsBackToARandomSeed() {
    // two random seeds almost surely differ; a fixed value never does
    long a = SharedRandom.configuredSeed("abc", null);
    long b = SharedRandom.configuredSeed(null, "");
    assertNotEquals(a, b);
  }

  @Test
  void theConfiguredGeneratorReportsItsSeed() {
    System.setProperty(SharedRandom.SEED_NAME, "123");
    try {
      if (System.getenv(SharedRandom.SEED_NAME) == null) {
        assertEquals(123L, SharedRandom.fromConfiguration().getSeed());
      }
    } finally {
      System.clearProperty(SharedRandom.SEED_NAME);
    }
  }
}
