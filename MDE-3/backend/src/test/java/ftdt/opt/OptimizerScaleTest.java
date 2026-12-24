package ftdt.opt;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.sim.SharedRandom;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

/** PER-4: with 20,000 runs in the index a suggestion is computed within 10 seconds. */
class OptimizerScaleTest {

  private static final int RUNS = 20_000;

  @Test
  void suggestWith20000IndexedRunsTakesUnderTenSeconds() {
    SharedRandom fill = new SharedRandom(1);
    RunIndex index = new RunIndex();
    for (int i = 0; i < RUNS; i++) {
      List<Double> m = new ArrayList<>();
      for (int j = 0; j < 6; j++) {
        m.add(Math.round((0.5 + fill.nextDouble() * 1.5) * 10.0) / 10.0);
      }
      double g = Math.round((1.0 + fill.nextDouble() * 4.0) * 10.0) / 10.0;
      index.put(i + 1, RunVector.fromProcessOrder(0, 2, 30, 20, g, m), fill.nextInt(120),
          fill.nextDouble() * 800.0);
    }
    assertEquals(RUNS, index.size());
    RunVector base = RunVector.fromProcessOrder(0, 2, 30, 20, 1.5,
        java.util.Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));

    long start = System.nanoTime();
    List<Pick> picks = new Optimizer(new SharedRandom(5)).suggest(base, index, false,
        new boolean[6]);
    long ms = (System.nanoTime() - start) / 1_000_000;

    assertEquals(3, picks.size());
    System.out.println("PER-4: suggest with " + RUNS + " indexed runs took " + ms + " ms");
    assertTrue(ms < 10_000, "suggest took " + ms + " ms");
  }
}
