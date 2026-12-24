/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.PriorityQueue;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * One run in real time, on a thread of its own. Every working slot has one pending event;
 * the run takes them in the order of their plant time, and of the line when two are due at
 * once. An event is due at the start of the run plus its plant time divided by the speed.
 * The time is always counted from the start, and an event that is already due happens at
 * once, so that late wake-ups of the thread do not add up.
 *
 * <p>The public methods may be called from any thread.
 */
@jsweet.lang.Erased
public final class SimulationRun {

  /** The failure reason of a stopped run (MOD-7), and the line of the stop. */
  public static final String STOPPED = "Stopped by user";

  private static final Logger LOG = Logger.getLogger(SimulationRun.class.getName());
  private static final DateTimeFormatter TIME = DateTimeFormatter.ofPattern("HH:mm:ss.SSS");
  private static final AtomicInteger THREADS = new AtomicInteger();

  private final RunConfig config;
  private final RunObserver observer;
  private final Thread thread;

  /** Guards the fields below it; the run's thread also waits on it. */
  private final Object lock = new Object();
  private final Map<SlotKey, SlotSnapshot> slots = new EnumMap<>(SlotKey.class);
  private final Map<SlotKey, ActionLog> logs = new EnumMap<>(SlotKey.class);
  private RunState state = RunState.RUNNING;
  private String failureReason = "";
  private long endedAfterSeconds;
  private boolean stopped;
  /** When plant time 0 was: set again as the thread starts, which on a busy machine is late. */
  private long startNanos = System.nanoTime();

  /** Read without the lock, so that a run that is behind sees a stop at once. */
  private volatile boolean stopRequested;

  // used by the run's thread only
  private final Map<SlotKey, SlotProcess> processes = new EnumMap<>(SlotKey.class);
  private final Map<SlotKey, Long> slotStartNanos = new EnumMap<>(SlotKey.class);
  private final PriorityQueue<SlotProcess> working = new PriorityQueue<>(
      Comparator.comparingLong(SlotProcess::nextEventAt).thenComparing(SlotProcess::slot));
  private final List<Runnable> notifications = new ArrayList<>();

  private SimulationRun(RunConfig config, RunObserver observer) {
    this.config = config;
    this.observer = observer;
    List<Workpiece> batch = Batch.of(config.redPackagesCount(), config.bluePackagesCount(),
        config.packageOrder(), config.randomSeed());
    for (SlotKey slot : config.slots()) {
      logs.put(slot, new ActionLog());
      slots.put(slot, SlotSnapshot.waiting(slot));
      processes.put(slot, new SlotProcess(slot, config, batch, line -> log(slot, line)));
    }
    thread = new Thread(this::run, "simulation-" + THREADS.incrementAndGet());
    thread.setDaemon(true);
  }

  /** Starts a run at once. */
  public static SimulationRun start(RunConfig config, RunObserver observer) {
    SimulationRun run = new SimulationRun(config, observer);
    run.thread.start();
    return run;
  }

  /**
   * Asks the run to stop; it ends within moments, whatever its speed (MOD-7).
   *
   * @return false if the run had already ended on its own, which a stop does not change
   */
  public boolean stop() {
    stopRequested = true;
    synchronized (lock) {
      lock.notifyAll();
      return stopped || state == RunState.RUNNING;
    }
  }

  /** Waits for the run to end and its observer to have heard of it. */
  public boolean awaitEnd(long timeoutMs) throws InterruptedException {
    thread.join(timeoutMs);
    return !thread.isAlive();
  }

  /** The run as it is now. */
  public RunSummary summary() {
    synchronized (lock) {
      long total = 0;
      int started = 0;
      for (SlotSnapshot slot : slots.values()) {
        if (slot.started()) {
          started++;
          total += slot.result().consumption();
        }
      }
      boolean running = state == RunState.RUNNING;
      int machines = running ? slots.size() : started;
      long duration = running ? elapsedMs(startNanos) / 1000 : endedAfterSeconds;
      return new RunSummary(state, failureReason, total, machines, machines == 0 ? 0 : total / machines,
          duration, List.copyOf(slots.values()));
    }
  }

  /** The action log of a slot of this run, its lines joined by a line feed. */
  public String logText(SlotKey slot) {
    return logs.get(slot).text();
  }

  private void run() {
    try {
      synchronized (lock) {
        startNanos = System.nanoTime();
        for (SlotKey slot : config.slots()) {
          start(processes.get(slot), 0);
          if (config.fullRun()) {
            break; // the others follow one after another
          }
        }
      }
      deliver();
      boolean ended = false;
      while (!ended) {
        waitFor(working.peek().nextEventAt());
        synchronized (lock) {
          ended = stopRequested ? stopSlots() : nextEvent();
        }
        deliver();
      }
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
      fail(e);
    } catch (RuntimeException e) {
      fail(e);
    }
    RunSummary summary = summary();
    tell(() -> observer.runEnded(summary));
  }

  /** A fault of the model itself must not leave a run RUNNING for ever. */
  private void fail(Exception e) {
    LOG.log(Level.SEVERE, "A simulation run broke down", e);
    synchronized (lock) {
      end("Simulation error");
    }
    deliver();
  }

  /** Waits until an event of this plant time is due, or a stop is asked for. */
  private void waitFor(long plantMs) throws InterruptedException {
    synchronized (lock) {
      long due = dueAt(plantMs);
      while (!stopRequested) {
        long remaining = due - System.nanoTime();
        if (remaining <= 0) {
          return;
        }
        lock.wait(remaining / 1_000_000L, (int) (remaining % 1_000_000L));
      }
    }
  }

  /** The real time of a point of plant time; only with the lock. */
  private long dueAt(long plantMs) {
    return startNanos + plantMs * 1_000_000L / config.speed();
  }

  private void start(SlotProcess process, long atPlantMs) {
    // its real duration counts from when it was due to start, as its events are timed
    slotStartNanos.put(process.slot(), dueAt(atPlantMs));
    process.start(atPlantMs);
    working.add(process);
    update(process, 0);
  }

  /** Makes the next event happen. True when it ended the run. */
  private boolean nextEvent() {
    SlotProcess process = working.poll();
    long now = process.nextEventAt();
    process.handleEvent();
    if (process.running()) {
      working.add(process);
      update(process, 0);
      return false;
    }
    long realMs = elapsedMs(slotStartNanos.get(process.slot()));
    update(process, Math.max(1, realMs / 1000));
    if (process.failureMessage() != null) {
      // events come in plant-time order, so the first failure seen is the first one (I-20)
      if (failureReason.isEmpty()) {
        failureReason = process.slot().machineName() + ": " + process.failureMessage();
      }
    }
    if (config.fullRun() && failureReason.isEmpty()) {
      SlotKey next = after(process.slot());
      if (next != null) {
        start(processes.get(next), now);
      }
    }
    if (working.isEmpty()) {
      end(failureReason);
      return true;
    }
    return false;
  }

  /** Ends every working slot where it is and fails the run (MOD-7). */
  private boolean stopSlots() {
    List<SlotProcess> running = new ArrayList<>(working);
    running.sort(Comparator.comparing(SlotProcess::slot));
    // the stop is logged once, on the last of them in line order
    running.get(running.size() - 1).logStop(STOPPED);
    for (SlotProcess process : running) {
      process.stop();
      update(process, 0);
    }
    working.clear();
    stopped = true;
    end(STOPPED);
    return true;
  }

  private void end(String reason) {
    failureReason = reason;
    state = reason.isEmpty() ? RunState.FINISHED : RunState.FAILED;
    endedAfterSeconds = Math.max(1, elapsedMs(startNanos) / 1000);
  }

  private SlotKey after(SlotKey slot) {
    int next = config.slots().indexOf(slot) + 1;
    return next < config.slots().size() ? config.slots().get(next) : null;
  }

  private static long elapsedMs(long sinceNanos) {
    return (System.nanoTime() - sinceNanos) / 1_000_000L;
  }

  private void update(SlotProcess process, long duration) {
    SlotSnapshot snapshot = new SlotSnapshot(process.slot(), process.state(), process.running(),
        process.internals(), process.result(), elapsedMs(slotStartNanos.get(process.slot())), duration);
    slots.put(process.slot(), snapshot);
    notifications.add(() -> observer.slotChanged(snapshot));
  }

  private void log(SlotKey slot, String line) {
    String stamped = LocalTime.now().format(TIME) + " " + line;
    logs.get(slot).add(stamped);
    notifications.add(() -> observer.logged(slot, stamped));
  }

  /** Tells the observer what happened, without holding the lock. */
  private void deliver() {
    notifications.forEach(this::tell);
    notifications.clear();
  }

  private void tell(Runnable call) {
    try {
      call.run();
    } catch (Throwable e) {
      LOG.log(Level.WARNING, "A run's observer failed", e);
    }
  }
}
