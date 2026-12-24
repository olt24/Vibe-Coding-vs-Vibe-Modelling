package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The filter of the run list window: newest:N. */
class RunWindowTest {

  @Test
  void theFilterNamesTheCountOfTheNewestRuns() {
    assertEquals(50, RunWindow.newestCount("newest:50"));
    assertEquals(0, RunWindow.newestCount("newest:0"));
    assertEquals(7, RunWindow.newestCount("newest: 7 "));
    assertEquals("newest:100", RunWindow.newestFilter(100));
  }

  @Test
  void otherFiltersAreLeftToTheGeneratedManager() {
    assertEquals(-1, RunWindow.newestCount(null));
    assertEquals(-1, RunWindow.newestCount(""));
    assertEquals(-1, RunWindow.newestCount("name = 'x'"));
    assertEquals(-1, RunWindow.newestCount("newest:abc"));
    assertEquals(-1, RunWindow.newestCount("newest:-3"));
  }

  @Test
  void theNewestIdsAreTheHighestInDescendingOrder() {
    List<Long> ids = new ArrayList<>(Arrays.asList(5L, 100L, 7L, 42L, 3L));
    assertEquals(Arrays.asList(100L, 42L), RunWindow.newestIds(ids, 2));
    assertEquals(5, RunWindow.newestIds(ids, 50).size());
    assertEquals(0, RunWindow.newestIds(ids, 0).size());
    assertEquals(5L, ids.get(0), "the given list is not changed");
  }
}
