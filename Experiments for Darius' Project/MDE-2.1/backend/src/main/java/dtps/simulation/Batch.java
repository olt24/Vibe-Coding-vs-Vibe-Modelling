/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;

/** The workpieces of a run (MOD-1). */
@jsweet.lang.Erased
public final class Batch {

  private Batch() {
  }

  /**
   * The workpieces in the order they are processed: numbered from 1, the red ones first and
   * then the blue ones; for {@code RANDOM} then shuffled with the seed, each keeping its
   * number. The list cannot be changed, so every slot can work on it.
   */
  public static List<Workpiece> of(int red, int blue, PackageOrder order, long seed) {
    List<Workpiece> batch = new ArrayList<>(red + blue);
    for (int number = 1; number <= red + blue; number++) {
      batch.add(new Workpiece(number, number <= red ? Colour.RED : Colour.BLUE));
    }
    if (order == PackageOrder.RANDOM) {
      Collections.shuffle(batch, new Random(seed));
    }
    return Collections.unmodifiableList(batch);
  }
}
