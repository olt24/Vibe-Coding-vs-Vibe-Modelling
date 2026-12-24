package ftdt.opt;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The in-memory index of the stored runs. */
class RunIndexTest {

  private static RunVector vector(double g) {
    return RunVector.fromProcessOrder(0, 2, 30, 20, g,
        Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  @Test
  void aPutRunIsIndexedWithItsVectorAndT() {
    RunIndex index = new RunIndex();
    index.put(7, vector(2.5), 0, 0.0);
    assertEquals(1, index.size());
    RunIndex.Entry e = index.snapshot().get(0);
    assertEquals(7, e.runId);
    assertEquals(2.5, e.vector[0], 0.0);
    assertEquals(2.5, e.tHours, 1e-12);
    assertEquals(0, e.generatedPackages);
  }

  @Test
  void anUpdateSetsTheResultsAndKeepsTheVector() {
    RunIndex index = new RunIndex();
    index.put(7, vector(2.5), 0, 0.0);
    assertTrue(index.update(7, 86, 731.1));
    RunIndex.Entry e = index.snapshot().get(0);
    assertEquals(86, e.generatedPackages);
    assertEquals(731.1, e.totalEnergy, 0.0);
    assertEquals(2.5, e.vector[0], 0.0);
    assertEquals(1, index.size());
  }

  @Test
  void anUpdateOfAnUnknownRunChangesNothing() {
    RunIndex index = new RunIndex();
    assertFalse(index.update(9, 1, 1.0));
    assertEquals(0, index.size());
  }

  @Test
  void aSecondPutWithTheSameIdReplacesTheEntry() {
    RunIndex index = new RunIndex();
    index.put(7, vector(2.5), 1, 1.0);
    index.put(7, vector(3.5), 2, 2.0);
    assertEquals(1, index.size());
    assertEquals(3.5, index.snapshot().get(0).vector[0], 0.0);
  }

  @Test
  void theSnapshotIsACopy() {
    RunIndex index = new RunIndex();
    index.put(1, vector(1.0), 0, 0.0);
    List<RunIndex.Entry> snapshot = index.snapshot();
    index.put(2, vector(2.0), 0, 0.0);
    assertEquals(1, snapshot.size());
    assertNotSame(snapshot, index.snapshot());
  }

  @Test
  void clearEmptiesTheIndexAndTheInstanceIsShared() {
    assertSame(RunIndex.instance(), RunIndex.instance());
    RunIndex index = new RunIndex();
    index.put(1, vector(1.0), 0, 0.0);
    index.clear();
    assertEquals(0, index.size());
  }
}
