package ftdt.sim;

import ftdt.Colour;
import jsweet.lang.Erased;

import java.util.OptionalLong;

/** A package of a simulated run. Times are simulated milliseconds since the start of the run. */
@Erased
public final class Package {

  private final long id;
  private final Colour colour;
  private final long creationTime;
  private Long completionTime;
  private int transfers;

  Package(long id, Colour colour, long creationTime) {
    this.id = id;
    this.colour = colour;
    this.creationTime = creationTime;
  }

  public long id() {
    return id;
  }

  public Colour colour() {
    return colour;
  }

  public long creationTime() {
    return creationTime;
  }

  /** Empty as long as the package is not completed. */
  public OptionalLong completionTime() {
    return completionTime == null ? OptionalLong.empty() : OptionalLong.of(completionTime);
  }

  public boolean isCompleted() {
    return completionTime != null;
  }

  /** How many edges of Table 4.1 the package has moved along. */
  public int transfers() {
    return transfers;
  }

  void transferred() {
    transfers++;
  }

  void completed(long time) {
    completionTime = time;
  }
}
