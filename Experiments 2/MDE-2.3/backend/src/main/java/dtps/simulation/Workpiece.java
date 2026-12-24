package dtps.simulation;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;

/** A red or blue item processed by a run. */
public record Workpiece(int number, Colour colour) {

  public enum Colour {
    RED, BLUE
  }

  /**
   * The batch of MOD-1: workpieces numbered from 1, first the red and then the blue ones, shuffled with
   * the seed when the order is random.
   */
  public static List<Workpiece> batch(int red, int blue, BatchOrder order, long seed) {
    List<Workpiece> batch = new ArrayList<>(red + blue);
    for (int number = 1; number <= red + blue; number++) {
      batch.add(new Workpiece(number, number <= red ? Colour.RED : Colour.BLUE));
    }
    if (order == BatchOrder.RANDOM) {
      Collections.shuffle(batch, new Random(seed));
    }
    return Collections.unmodifiableList(batch);
  }
}
