package ftdt;

import java.util.ArrayList;
import java.util.List;

/** What a backend short of memory does to the objects its manager holds. */
public final class ShortOfMemory {

  private ShortOfMemory() {
  }

  /** Empties everything that is only softly held; the JVM does so before it runs out of memory. */
  public static void emptySoftReferences() {
    List<long[]> hog = new ArrayList<>();
    try {
      while (true) {
        hog.add(new long[4_000_000]);
      }
    } catch (OutOfMemoryError expected) {
      hog.clear();
    }
  }
}
