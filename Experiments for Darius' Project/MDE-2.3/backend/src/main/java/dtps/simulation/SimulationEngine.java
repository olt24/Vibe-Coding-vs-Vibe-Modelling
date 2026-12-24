package dtps.simulation;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.Clock;
import java.time.Duration;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.PriorityQueue;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

/**
 * Executes one run of the line model (SRS chapter 4) on its own thread. The slots advance on a virtual
 * plant clock: an event of plant time t happens once real time has reached the start plus t divided by the
 * speed. Events that are due follow each other without sleeping, in the order of their plant time and,
 * for equal times, in line order.
 */
public final class SimulationEngine {

  private static final Logger LOG = LoggerFactory.getLogger(SimulationEngine.class);

  private static final class Slot {
    private final SlotRun run;
    private final long startNanos;
    private SlotResult result;

    private Slot(SlotRun run, long startNanos) {
      this.run = run;
      this.startNanos = startNanos;
      this.result = run.result(0);
    }
  }

  private final RunParameters parameters;
  private final SimulationObserver observer;
  private final Clock clock;

  private final CountDownLatch stopSignal = new CountDownLatch(1);
  private final CountDownLatch endSignal = new CountDownLatch(1);

  private final List<Slot> started = new ArrayList<>();
  private final PriorityQueue<Slot> running = new PriorityQueue<>(
      Comparator.<Slot>comparingLong(slot -> slot.run.dueMs()).thenComparing(slot -> slot.run.type()));

  private volatile long startNanos;
  private volatile RunResult result;
  private String failureReason = "";
  private boolean launched;

  public SimulationEngine(RunParameters parameters, SimulationObserver observer) {
    this(parameters, observer, Clock.systemDefaultZone());
  }

  /** @param clock the clock of the timestamps in the action logs */
  public SimulationEngine(RunParameters parameters, SimulationObserver observer, Clock clock) {
    this.parameters = parameters;
    this.observer = observer;
    this.clock = clock;
    this.result = new RunResult(RunStatus.RUNNING, "", 0, parameters.slots().size(), 0, 0);
  }

  /** Starts the run; it can be started once. */
  public synchronized void start() {
    if (launched) {
      throw new IllegalStateException("The run has been started already");
    }
    launched = true;
    startNanos = System.nanoTime();
    Thread thread = new Thread(this::execute, "simulation-run");
    thread.setDaemon(true);
    thread.start();
  }

  /** Asks the run to stop (MOD-7); without effect on a run that has ended. */
  public void stop() {
    stopSignal.countDown();
  }

  /** @return whether the run has ended within the time given */
  public boolean awaitEnd(Duration timeout) throws InterruptedException {
    return endSignal.await(timeout.toNanos(), TimeUnit.NANOSECONDS);
  }

  /** The results of the run as they are now. */
  public RunResult result() {
    RunResult now = result;
    if (now.status() != RunStatus.RUNNING || startNanos == 0) {
      return now;
    }
    return new RunResult(now.status(), now.failureReason(), now.totalConsumption(), now.countMachines(),
        now.avgConsumption(), (System.nanoTime() - startNanos) / 1_000_000_000L);
  }

  private void execute() {
    try {
      simulate();
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
      end("Interrupted");
    } catch (RuntimeException | Error e) {
      // no run may stay RUNNING because its thread has died
      LOG.error("A simulation run failed unexpectedly", e);
      end("Internal error");
    } finally {
      endSignal.countDown();
    }
  }

  private void simulate() throws InterruptedException {
    if (parameters.fullRun()) {
      startSlot(parameters.slots().get(0), 0);
    } else {
      for (SlotType type : parameters.slots()) {
        startSlot(type, 0);
      }
    }
    while (!running.isEmpty()) {
      if (stopSignal.getCount() == 0) {
        stopSlots();
        break;
      }
      long due = startNanos + running.peek().run.dueMs() * 1_000_000L / parameters.speed();
      long wait = due - System.nanoTime();
      if (wait > 0) {
        stopSignal.await(wait, TimeUnit.NANOSECONDS);
        continue;
      }
      Slot slot = running.poll();
      slot.run.fire();
      measure(slot);
      observer.resultChanged(slot.run.type(), slot.result);
      settle(slot);
    }
    end(failureReason);
  }

  private void startSlot(SlotType type, long plantMs) {
    Slot slot = new Slot(new SlotRun(type, parameters, observer, clock), System.nanoTime());
    started.add(slot);
    observer.slotStarted(type, slot.result);
    slot.run.begin(plantMs);
    measure(slot);
    settle(slot);
  }

  /** Queues a slot that still runs; ends one that does not, and in a full run starts the next. */
  private void settle(Slot slot) {
    if (slot.run.running()) {
      running.add(slot);
      return;
    }
    observer.slotEnded(slot.run.type(), slot.result);
    boolean failed = !slot.run.failureReason().isEmpty();
    if (failed && failureReason.isEmpty()) {
      // slots end in the order of the plant clock, so this is the first failure (interpretation I-20)
      failureReason = slot.run.failureReason();
    }
    if (parameters.fullRun() && !failed && started.size() < parameters.slots().size()) {
      startSlot(parameters.slots().get(started.size()), slot.run.dueMs());
    }
  }

  private void stopSlots() {
    List<Slot> stopped = new ArrayList<>(running);
    stopped.sort(Comparator.comparing(slot -> slot.run.type()));
    running.clear();
    for (int i = 0; i < stopped.size(); i++) {
      Slot slot = stopped.get(i);
      slot.run.stop(i == stopped.size() - 1);
      measure(slot);
      observer.resultChanged(slot.run.type(), slot.result);
      observer.slotEnded(slot.run.type(), slot.result);
    }
    failureReason = SlotRun.STOP_LINE;
  }

  private void measure(Slot slot) {
    slot.result = slot.run.result((System.nanoTime() - slot.startNanos) / 1_000_000L);
    long total = totalConsumption();
    int machines = parameters.slots().size();
    result = new RunResult(RunStatus.RUNNING, "", total, machines, total / machines, 0);
  }

  private long totalConsumption() {
    long total = 0;
    for (Slot slot : started) {
      total += slot.result.consumption();
    }
    return total;
  }

  private void end(String reason) {
    if (result.status() != RunStatus.RUNNING) {
      return;
    }
    long total = totalConsumption();
    int machines = started.size();
    long seconds = Math.max(1, (System.nanoTime() - startNanos) / 1_000_000_000L);
    result = new RunResult(reason.isEmpty() ? RunStatus.FINISHED : RunStatus.FAILED, reason, total, machines,
        machines == 0 ? 0 : total / machines, seconds);
    observer.runEnded(result);
  }
}
