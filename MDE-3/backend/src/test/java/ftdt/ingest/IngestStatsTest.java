package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

class IngestStatsTest {

  @Test
  void startsAtZero() {
    IngestStats s = new IngestStats();
    assertEquals(0, s.processed());
    assertEquals(0, s.ignored());
    assertEquals(0, s.total());
    assertEquals("Ingest counts: processed=0 ignored=0 total=0", s.line());
  }

  @Test
  void countsByOutcome() {
    IngestStats s = new IngestStats();
    s.record(Outcome.APPLIED);
    s.record(Outcome.APPLIED);
    s.record(Outcome.IGNORED);
    s.record(Outcome.FAILED);
    assertEquals(2, s.processed());
    assertEquals(2, s.ignored());
    assertEquals(4, s.total());
    assertEquals("Ingest counts: processed=2 ignored=2 total=4", s.line());
  }

  @Test
  void countsFromSeveralThreadsWithoutLoss() throws Exception {
    final IngestStats s = new IngestStats();
    List<Thread> threads = new ArrayList<>();
    for (int t = 0; t < 8; t++) {
      Thread th = new Thread(() -> {
        for (int i = 0; i < 10_000; i++) {
          s.record(i % 4 == 0 ? Outcome.IGNORED : Outcome.APPLIED);
          // a reading is always consistent
          String line = s.line();
          if (line.isEmpty()) {
            throw new IllegalStateException();
          }
        }
      });
      threads.add(th);
      th.start();
    }
    for (Thread th : threads) {
      th.join();
    }
    assertEquals(80_000, s.total());
    assertEquals(20_000, s.ignored());
    assertEquals(60_000, s.processed());
    assertEquals(s.total(), s.processed() + s.ignored());
  }
}
