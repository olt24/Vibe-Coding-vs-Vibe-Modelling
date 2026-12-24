/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

/**
 * A package that travels through the simulated line (SRS MOD-2). Not called {@code Package}
 * because that clashes with {@code java.lang.Package}. Created and changed by the engine only;
 * the getters are read-only.
 */
@jsweet.lang.Erased
public final class LinePackage {

  /** Marks a package that is not completed yet. */
  public static final long NOT_COMPLETED = -1L;

  private final int id;
  private final PackageColour colour;
  private final long creationMs;
  private long completionMs = NOT_COMPLETED;
  private int transfers;
  private int holder = -1;

  LinePackage(int id, PackageColour colour, long creationMs) {
    this.id = id;
    this.colour = colour;
    this.creationMs = creationMs;
  }

  /** The identifier, counted from 0 per run. */
  public int getId() {
    return id;
  }

  public PackageColour getColour() {
    return colour;
  }

  /** Simulated time of creation in ms. */
  public long getCreationMs() {
    return creationMs;
  }

  /** Simulated time of completion in ms, or {@link #NOT_COMPLETED}. */
  public long getCompletionMs() {
    return completionMs;
  }

  public boolean isCompleted() {
    return completionMs != NOT_COMPLETED;
  }

  /** The number of transfers of this package so far. */
  public int getTransfers() {
    return transfers;
  }

  /** Index of the machine holding the package, or -1 if it is in none (completed). */
  public int getHolder() {
    return holder;
  }

  void setHolder(int machine) {
    this.holder = machine;
  }

  void addTransfer() {
    transfers++;
  }

  void complete(long timeMs) {
    this.completionMs = timeMs;
    this.holder = -1;
  }
}
