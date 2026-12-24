/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.TimeUnit;
import java.util.function.Predicate;

/** Keeps every call of a run in order. */
class RecordingObserver implements RunObserver {

  final List<Object> calls = Collections.synchronizedList(new ArrayList<>());
  volatile String thread;
  volatile RunSummary ended;

  /**
   * Waits until a slot report matches. Tests wait for what happened rather than for a while:
   * on a busy machine a run's thread can start late.
   */
  void await(Predicate<SlotSnapshot> wanted) throws InterruptedException {
    long deadline = System.nanoTime() + TimeUnit.SECONDS.toNanos(20);
    while (System.nanoTime() < deadline) {
      synchronized (calls) {
        if (calls.stream().anyMatch(c -> c instanceof SlotSnapshot slot && wanted.test(slot))) {
          return;
        }
      }
      Thread.sleep(5);
    }
    throw new AssertionError("never happened; heard " + calls);
  }

  @Override
  public void slotChanged(SlotSnapshot slot) {
    thread = Thread.currentThread().getName();
    calls.add(slot);
  }

  @Override
  public void logged(SlotKey slot, String line) {
    calls.add(slot.key() + ": " + line);
  }

  @Override
  public void runEnded(RunSummary summary) {
    ended = summary;
    calls.add(summary);
  }
}
