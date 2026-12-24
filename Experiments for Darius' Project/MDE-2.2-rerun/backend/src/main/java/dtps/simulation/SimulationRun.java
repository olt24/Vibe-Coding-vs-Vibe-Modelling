/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.machines.LineMachine;

import java.time.Duration;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.PriorityQueue;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.Consumer;
import java.util.function.Supplier;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * One run of the line (SRS chapter 4), on its own thread with a virtual plant clock: the pending
 * events of the running slots complete in the order of their plant time, ties in line order, each no
 * earlier than start + plant time / speed. Overdue events complete without waiting, and results
 * never depend on the speed.
 */
@jsweet.lang.Erased
public final class SimulationRun {

  private static final Logger LOG = Logger.getLogger(SimulationRun.class.getName());
  private static final String STOPPED = "Stopped by user";
  private static final AtomicInteger THREADS = new AtomicInteger();

  private final RunSettings settings;
  private final RunObserver observer;
  private final List<SlotRun> slots = new ArrayList<>();
  /** The running slots by their pending event; used by the thread of the run only. */
  private final PriorityQueue<SlotRun> pending = new PriorityQueue<>(
      Comparator.comparingLong(SlotRun::due).thenComparing(SlotRun::slot));
  /** Notifications collected while the state is locked and delivered after it is released. */
  private final List<Consumer<RunObserver>> outbox = new ArrayList<>();
  /** Guards the state of the run and its slots. Never held while the observer is called. */
  private final Object lock = new Object();
  private final CountDownLatch stopRequest = new CountDownLatch(1);
  private final CountDownLatch end = new CountDownLatch(1);

  private RunState state = RunState.RUNNING;
  private String failureReason = "";
  private boolean started;
  private long startNanos;
  private long endNanos;

  public SimulationRun(RunSettings settings, RunObserver observer) {
    this(settings, observer, LocalTime::now);
  }

  /** @param clock the wall clock of the log time stamps */
  public SimulationRun(RunSettings settings, RunObserver observer, Supplier<LocalTime> clock) {
    this.settings = settings;
    this.observer = observer;
    List<Workpiece> batch = Batch.create(settings.redPackagesCount(), settings.bluePackagesCount(),
        settings.packageOrder(), settings.randomSeed());
    for (LineMachine machine : settings.slots()) {
      slots.add(new SlotRun(machine, settings, batch, clock, outbox::add));
    }
  }

  /** Starts the run; may be called once. */
  public void start() {
    synchronized (lock) {
      if (started) {
        throw new IllegalStateException("the run has been started before");
      }
      started = true;
      startNanos = System.nanoTime();
    }
    Thread thread = new Thread(this::run, "dtps-run-" + THREADS.incrementAndGet());
    thread.setDaemon(true);
    thread.start();
  }

  /** Asks the run to stop and returns at once; has no effect on a run that has ended. */
  public void stop() {
    stopRequest.countDown();
  }

  /** Waits for the end of the run and the delivery of its last notification. */
  public boolean awaitEnd(Duration timeout) throws InterruptedException {
    return end.await(timeout.toNanos(), TimeUnit.NANOSECONDS);
  }

  public RunSnapshot snapshot() {
    synchronized (lock) {
      List<SlotSnapshot> snapshots = new ArrayList<>();
      int total = 0;
      int startedSlots = 0;
      for (SlotRun slot : slots) {
        snapshots.add(slot.snapshot());
        total += slot.consumption();
        if (slot.started()) {
          startedSlots++;
        }
      }
      boolean running = state == RunState.RUNNING;
      long now = running ? System.nanoTime() : endNanos;
      int seconds = started ? (int) ((now - startNanos) / 1_000_000_000L) : 0;
      int machines = running ? slots.size() : startedSlots;
      return new RunSnapshot(state, failureReason, running ? seconds : Math.max(1, seconds), total,
          total / Math.max(1, machines), machines, List.copyOf(snapshots));
    }
  }

  /** The log of a slot of this run. */
  public ActionLog log(LineMachine machine) {
    for (SlotRun slot : slots) {
      if (slot.slot() == machine) {
        return slot.log();
      }
    }
    throw new IllegalArgumentException("the run has no slot " + machine);
  }

  private void run() {
    try {
      synchronized (lock) {
        // a full run begins with its first slot, a partial run with all of them
        for (SlotRun slot : settings.fullSimulation() ? slots.subList(0, 1) : slots) {
          startSlot(slot, 0);
        }
      }
      deliver();
      while (!pending.isEmpty()) {
        if (stopRequestedBeforeNextEvent()) {
          synchronized (lock) {
            stopSlots();
          }
        } else {
          synchronized (lock) {
            completeNextEvent();
          }
        }
        deliver();
      }
      RunSnapshot last = snapshot();
      outbox.add(target -> target.runEnded(last));
      deliver();
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
    } catch (RuntimeException e) {
      LOG.log(Level.SEVERE, "A run failed unexpectedly", e);
      abort();
    } finally {
      end.countDown();
    }
  }

  /** Ends a run that cannot go on, without running any of its model code. */
  private void abort() {
    synchronized (lock) {
      pending.clear();
      slots.forEach(SlotRun::abort);
      endRun(RunState.FAILED, "Internal error");
    }
    outbox.clear();
    RunSnapshot last = snapshot();
    outbox.add(target -> target.runEnded(last));
    deliver();
  }

  /** Waits until the next event is due, or less if a stop is requested. */
  private boolean stopRequestedBeforeNextEvent() throws InterruptedException {
    double dueNanos = pending.peek().due() * 1_000_000.0 / settings.speedModifier();
    long wait = (long) dueNanos - (System.nanoTime() - startNanos);
    // returns at once for an overdue event, still seeing a stop request
    return stopRequest.await(Math.max(0, wait), TimeUnit.NANOSECONDS);
  }

  private void completeNextEvent() {
    SlotRun slot = pending.poll();
    long plantTime = slot.due();
    slot.completeEvent();
    if (slot.running()) {
      pending.add(slot);
      return;
    }
    boolean failed = !slot.failureReason().isEmpty();
    if (failed && failureReason.isEmpty()) {
      // events complete in plant-time order, so this is the earliest failure (I-20)
      failureReason = slot.failureReason();
    }
    if (settings.fullSimulation() && !failed) {
      int next = slots.indexOf(slot) + 1;
      if (next < slots.size()) {
        startSlot(slots.get(next), plantTime);
      }
    }
    if (pending.isEmpty()) {
      endRun(failureReason.isEmpty() ? RunState.FINISHED : RunState.FAILED, failureReason);
    }
  }

  private void startSlot(SlotRun slot, long plantTime) {
    slot.start(plantTime);
    pending.add(slot);
  }

  private void stopSlots() {
    List<SlotRun> running = new ArrayList<>(pending);
    running.sort(Comparator.comparing(SlotRun::slot));
    pending.clear();
    for (SlotRun slot : running) {
      // the stop is logged once, on the last slot still running
      slot.stop(slot == running.get(running.size() - 1));
    }
    endRun(RunState.FAILED, STOPPED);
  }

  private void endRun(RunState result, String reason) {
    endNanos = System.nanoTime();
    failureReason = reason;
    state = result;
  }

  private void deliver() {
    for (Consumer<RunObserver> notification : outbox) {
      try {
        notification.accept(observer);
      } catch (RuntimeException e) {
        LOG.log(Level.WARNING, "A run observer failed", e);
      }
    }
    outbox.clear();
  }
}
