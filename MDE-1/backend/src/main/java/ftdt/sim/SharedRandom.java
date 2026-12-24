/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import java.util.Random;

/**
 * The one generator of the model (SRS SIM-11). Its seed can be fixed with the configuration value
 * {@code FTDT_RANDOM_SEED}, read from the environment variable first and then from the system
 * property; if neither is set (or the value is not a number) a random seed is used.
 */
@jsweet.lang.Erased
public final class SharedRandom {

  /** Name of the configuration value that fixes the seed. */
  public static final String SEED_NAME = "FTDT_RANDOM_SEED";

  private final Random random;
  private final long seed;

  /** A generator with an explicit seed. */
  public SharedRandom(long seed) {
    this.seed = seed;
    this.random = new Random(seed);
  }

  /** A generator seeded from {@code FTDT_RANDOM_SEED}, or randomly if it is not set. */
  public static SharedRandom fromConfiguration() {
    return new SharedRandom(configuredSeed(System.getenv(SEED_NAME),
        System.getProperty(SEED_NAME)));
  }

  /** The seed to use for the given environment value and property value; testable on its own. */
  static long configuredSeed(String environmentValue, String propertyValue) {
    Long fixed = parse(environmentValue);
    if (fixed == null) {
      fixed = parse(propertyValue);
    }
    return fixed != null ? fixed : new Random().nextLong();
  }

  private static Long parse(String text) {
    if (text == null || text.trim().isEmpty()) {
      return null;
    }
    try {
      return Long.parseLong(text.trim());
    } catch (NumberFormatException e) {
      return null;
    }
  }

  /** The seed in use, for logging and reproduction. */
  public long getSeed() {
    return seed;
  }

  /** A colour drawn uniformly from RED, BLUE and WHITE. */
  public PackageColour nextColour() {
    return PackageColour.values()[random.nextInt(PackageColour.values().length)];
  }

  /** A uniformly drawn integer in [0, bound). */
  public int nextInt(int bound) {
    return random.nextInt(bound);
  }

  /** A uniformly drawn double in [0, 1). */
  public double nextDouble() {
    return random.nextDouble();
  }
}
