package dtps.runs;

import dtps.SimMachine;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.simulation.ActionLog;
import dtps.simulation.ProcessState;
import dtps.simulation.RunResult;
import dtps.simulation.RunStatus;
import dtps.simulation.SimulationEngine;
import dtps.simulation.SimulationObserver;
import dtps.simulation.SlotInternals;
import dtps.simulation.SlotResult;
import dtps.simulation.SlotType;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;
import java.util.function.Consumer;

/**
 * Brings the progress of one run into its domain objects. The thread of the run only fills a picture in
 * memory and so never waits for domain writes; {@link #publish(long)} copies that picture on the domain
 * writer (PLAN.md "Publishing run progress").
 */
final class RunPublisher implements SimulationObserver {

  /** Pause between two writes of the action log of a running slot; PER-5 allows 5 s. */
  static final long LOG_PAUSE_NANOS = TimeUnit.SECONDS.toNanos(1);

  /** What is known about one slot. */
  private static final class Slot {
    private final SlotType type;
    private final SimMachine target;
    private ProcessState state = ProcessState.INIT;
    private boolean running;
    private SlotInternals internals;
    private SlotResult result;
    private ActionLog log;
    private long logLines;
    private long logLinesWritten;
    private boolean logUrgent;
    // so that the first lines are due at once, whatever the origin of System.nanoTime()
    private long logWrittenNanos = System.nanoTime() - LOG_PAUSE_NANOS;

    private Slot(SlotType type, SimMachine target) {
      this.type = type;
      this.target = target;
    }
  }

  /** A copy of the picture of one slot, taken for one write. */
  private record Copy(Slot slot, ProcessState state, boolean running, SlotInternals internals, SlotResult result,
                      String log, long logLines) {
  }

  private final Simulation simulation;
  private final List<Slot> slots = new ArrayList<>();
  private final Consumer<RunPublisher> publishSoon;

  private SimulationEngine engine;
  private RunResult end;
  private boolean complete;

  /**
   * @param slotTypes   the types of the run's slots, in the order of {@code simulation.getSlotsList()}
   * @param publishSoon asks for a publish on the domain writer without waiting for the next regular one
   */
  RunPublisher(Simulation simulation, List<SlotType> slotTypes, Consumer<RunPublisher> publishSoon) {
    this.simulation = simulation;
    this.publishSoon = publishSoon;
    for (int i = 0; i < slotTypes.size(); i++) {
      slots.add(new Slot(slotTypes.get(i), simulation.getSlots(i)));
    }
  }

  void attach(SimulationEngine engine) {
    this.engine = engine;
  }

  SimulationEngine engine() {
    return engine;
  }

  /** Whether the final picture of the ended run has been written. */
  boolean complete() {
    return complete;
  }

  @Override
  public void slotStarted(SlotType type, SlotResult result) {
    synchronized (this) {
      Slot slot = slot(type);
      slot.running = true;
      slot.result = result;
      slot.logUrgent = true;
    }
    publishSoon.accept(this);
  }

  @Override
  public synchronized void stateEntered(SlotType type, ProcessState state, SlotInternals internals) {
    Slot slot = slot(type);
    slot.state = state;
    slot.internals = internals;
  }

  @Override
  public synchronized void logged(SlotType type, String line, ActionLog log) {
    Slot slot = slot(type);
    slot.log = log;
    slot.logLines++;
  }

  @Override
  public synchronized void resultChanged(SlotType type, SlotResult result) {
    slot(type).result = result;
  }

  @Override
  public void slotEnded(SlotType type, SlotResult result) {
    synchronized (this) {
      Slot slot = slot(type);
      slot.running = false;
      slot.result = result;
      slot.logUrgent = true;
    }
    publishSoon.accept(this);
  }

  @Override
  public void runEnded(RunResult result) {
    synchronized (this) {
      end = result;
    }
    publishSoon.accept(this);
  }

  /**
   * Writes what differs from the domain objects: the slots first and the state of the run last, so that
   * whoever sees an ended run sees its final slots. Runs on the domain writer.
   *
   * @param nowNanos the time of this write, as of {@link System#nanoTime()}
   */
  void publish(long nowNanos) {
    if (complete) {
      return;
    }
    List<Copy> copies = new ArrayList<>();
    RunResult ended;
    synchronized (this) {
      ended = end;
      for (Slot slot : slots) {
        boolean logDue = slot.logLines > slot.logLinesWritten
            && (slot.logUrgent || ended != null || nowNanos - slot.logWrittenNanos >= LOG_PAUSE_NANOS);
        String text = null;
        if (logDue) {
          text = slot.log.text();
          slot.logWrittenNanos = nowNanos;
        }
        slot.logUrgent = false;
        copies.add(new Copy(slot, slot.state, slot.running, slot.internals, slot.result, text, slot.logLines));
      }
    }
    copies.forEach(RunPublisher::write);
    if (ended != null) {
      writeTotals(ended);
      if (!simulation.getFailureReason().equals(ended.failureReason())) {
        simulation.setFailureReason(ended.failureReason());
      }
      simulation.setState(ended.status() == RunStatus.FINISHED ? SimulationState.FINISHED : SimulationState.FAILED);
      complete = true;
    } else {
      RunResult now = engine.result();
      // an end that has not been reported yet is written once its slots are known
      if (now.status() == RunStatus.RUNNING) {
        writeTotals(now);
      }
    }
  }

  private static void write(Copy copy) {
    SimMachine target = copy.slot().target;
    if (copy.result() != null) {
      if (!target.getResultGem().isPresent()) {
        target.setResult(RunObjects.createResult(copy.slot().type.machineName(), copy.result()));
      } else {
        RunObjects.writeResult(target.getResult(), copy.result());
      }
    }
    if (copy.internals() != null) {
      RunObjects.writeInternals(target, copy.internals());
    }
    if (copy.log() != null) {
      RunObjects.writeLog(target, copy.log());
      // only now, so that a failed write is tried again
      copy.slot().logLinesWritten = copy.logLines();
    }
    RunObjects.writeState(target, copy.state(), copy.running());
  }

  private void writeTotals(RunResult result) {
    if (simulation.getTotalConsumption() != result.totalConsumption()) {
      simulation.setTotalConsumption(result.totalConsumption());
    }
    if (simulation.getAvgConsumption() != result.avgConsumption()) {
      simulation.setAvgConsumption(result.avgConsumption());
    }
    if (simulation.getCountMachines() != result.countMachines()) {
      simulation.setCountMachines(result.countMachines());
    }
    // changes once a second
    if (simulation.getDuration() != result.durationSec()) {
      simulation.setDuration(result.durationSec());
    }
  }

  private Slot slot(SlotType type) {
    for (Slot slot : slots) {
      if (slot.type == type) {
        return slot;
      }
    }
    throw new IllegalStateException("The run has no slot " + type.slotKey());
  }
}
