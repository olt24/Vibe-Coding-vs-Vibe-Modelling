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

  /** Numbered from 1, all red then all blue; shuffled with the seed only for a random order. */
  public static List<Workpiece> create(int red, int blue, PackageOrder order, long seed) {
    List<Workpiece> batch = new ArrayList<>();
    for (int i = 0; i < red + blue; i++) {
      batch.add(new Workpiece(i + 1, i < red ? PackageColour.RED : PackageColour.BLUE));
    }
    if (order == PackageOrder.RANDOM) {
      Collections.shuffle(batch, new Random(seed));
    }
    return Collections.unmodifiableList(batch);
  }
}
