package ftdt.sim;

import java.util.Random;
import java.util.logging.Logger;

/**
 * The random source of the model (SRS SIM-11). The seed comes from the environment variable or
 * system property FTDT_RANDOM_SEED; when it is unset or not a number the seed is random.
 */
@jsweet.lang.Erased
public final class SharedRandom {

  public static final String SEED_NAME = "FTDT_RANDOM_SEED";

  private static final Logger LOG = Logger.getLogger(SharedRandom.class.getName());

  private final Random random;

  public SharedRandom(long seed) {
    this.random = new Random(seed);
  }

  private SharedRandom() {
    this.random = new Random();
  }

  /** A new source seeded from FTDT_RANDOM_SEED, so a fixed seed repeats the same sequence. */
  public static SharedRandom fromEnvironment() {
    String text = System.getenv(SEED_NAME);
    if (text == null || text.trim().isEmpty()) {
      text = System.getProperty(SEED_NAME);
    }
    return fromSeedText(text);
  }

  /** Seeded from the text if it is a number, otherwise random. */
  public static SharedRandom fromSeedText(String text) {
    if (text != null) {
      try {
        return new SharedRandom(Long.parseLong(text.trim()));
      } catch (NumberFormatException e) {
        LOG.warning(SEED_NAME + " is not a number (\"" + text + "\"), using a random seed");
      }
    }
    return new SharedRandom();
  }

  /** Uniform in 0 (inclusive) to bound (exclusive). */
  public int nextInt(int bound) {
    return random.nextInt(bound);
  }

  public double nextDouble() {
    return random.nextDouble();
  }

  /** One of RED, BLUE, WHITE with equal probability. */
  public PackageColour nextColour() {
    PackageColour[] all = PackageColour.values();
    return all[random.nextInt(all.length)];
  }
}
