package ftdt.sim;

import jsweet.lang.Erased;

import java.util.Random;

/**
 * The one random generator of the model and of the optimization (SIM-11). Its seed can be fixed with
 * the system property or environment variable {@value #SEED_SETTING}.
 */
@Erased
public final class SharedRandom {

  public static final String SEED_SETTING = "FTDT_RANDOM_SEED";

  private static SharedRandom shared;

  private final Random random;

  public SharedRandom(long seed) {
    this.random = new Random(seed);
  }

  private SharedRandom() {
    this.random = new Random();
  }

  /** The generator of the application. */
  public static synchronized SharedRandom shared() {
    if (shared == null) {
      shared = configured();
    }
    return shared;
  }

  /** A new generator as configured: with the fixed seed, or with a random one. */
  public static SharedRandom configured() {
    String seed = System.getProperty(SEED_SETTING, System.getenv(SEED_SETTING));
    if (seed == null || seed.isBlank()) {
      return new SharedRandom();
    }
    try {
      return new SharedRandom(Long.parseLong(seed.trim()));
    } catch (NumberFormatException e) {
      throw new IllegalStateException(SEED_SETTING + " must be a whole number, not " + seed, e);
    }
  }

  public synchronized int nextInt(int bound) {
    return random.nextInt(bound);
  }

  public synchronized double nextDouble() {
    return random.nextDouble();
  }
}
