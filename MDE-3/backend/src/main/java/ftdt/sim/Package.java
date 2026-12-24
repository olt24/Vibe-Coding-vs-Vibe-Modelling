package ftdt.sim;

/**
 * A package travelling through the simulated line (SRS MOD-2, MOD-8). Callers see it read-only; the
 * engine changes it.
 */
@jsweet.lang.Erased
public final class Package {

  private final int id;
  private final PackageColour colour;
  private final long creationMs;
  private long completionMs = -1;
  private int transfers;

  Package(int id, PackageColour colour, long creationMs) {
    this.id = id;
    this.colour = colour;
    this.creationMs = creationMs;
  }

  /** ID, counted from 0 per run. */
  public int id() {
    return id;
  }

  public PackageColour colour() {
    return colour;
  }

  /** Simulated time of creation in ms. */
  public long creationMs() {
    return creationMs;
  }

  /** Simulated time of completion in ms, or -1 while the package is not completed. */
  public long completionMs() {
    return completionMs;
  }

  public boolean isCompleted() {
    return completionMs >= 0;
  }

  /** Number of transfers between machines so far. */
  public int transfers() {
    return transfers;
  }

  void complete(long timeMs) {
    completionMs = timeMs;
  }

  void transferred() {
    transfers++;
  }

  @Override
  public String toString() {
    return "Package " + id + " " + colour;
  }
}
