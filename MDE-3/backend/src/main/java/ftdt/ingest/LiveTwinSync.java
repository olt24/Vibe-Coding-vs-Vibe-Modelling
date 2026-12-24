package ftdt.ingest;

import ftdt.ActivitySample;
import ftdt.ConveyorBeltSnapshot;
import ftdt.ConveyorBeltTwin;
import ftdt.FtdtManager;
import ftdt.HighBaySnapshot;
import ftdt.HighBayTwin;
import ftdt.MachineState;
import ftdt.MultiProcessingSnapshot;
import ftdt.MultiProcessingTwin;
import ftdt.SortingLineSnapshot;
import ftdt.SortingLineTwin;
import ftdt.VacuumGripperSnapshot;
import ftdt.VacuumGripperTwin;
import ftdt.ingest.MachineCatalog.MachineType;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Connects the in-memory {@link TwinState} to the persistent domain objects (SRS ING-8, ING-9):
 * copies changed attributes to the live twins ({@link #flush}), stores snapshots
 * ({@link #snapshotTick}) and activity samples ({@link #activityTick}), and restores the twins
 * after a restart ({@link #resume}). Plain Java on top of the generated manager, driven by
 * timers in {@code ftdt.service}. All periodic methods do nothing until {@link #resume} has
 * finished, so that no snapshot is written from an unrestored state.
 */
@jsweet.lang.Erased
public class LiveTwinSync {

  private static final Logger LOG = Logger.getLogger(LiveTwinSync.class.getName());

  /** Number of activity samples kept per machine. */
  public static final int MAX_SAMPLES = 60;

  private final TwinState state;
  private final Map<String, TwinValues> lastSnapshot = new HashMap<>();
  private volatile boolean resumed;

  private volatile long attributesWritten;
  private volatile long snapshotsWritten;
  private volatile long samplesWritten;

  public LiveTwinSync(TwinState state) {
    this.state = state;
  }

  public boolean isResumed() {
    return resumed;
  }

  /** Attributes written to live twins since the start (for the periodic log line). */
  public long attributesWritten() {
    return attributesWritten;
  }

  public long snapshotsWritten() {
    return snapshotsWritten;
  }

  public long samplesWritten() {
    return samplesWritten;
  }

  // ------------------------------------------------------------------ flush

  /**
   * Copies the changed machines to their live twins, setting only differing attributes and the
   * timestamp. Returns the number of attributes set.
   */
  public synchronized int flush() {
    if (!resumed) {
      return 0;
    }
    int written = 0;
    for (TwinValues v : state.takeChanged()) {
      try {
        written += writeToTwin(v);
      } catch (RuntimeException e) {
        // keep the change for the next flush
        synchronized (state) {
          state.markChanged(v.machineName());
        }
        throw e;
      }
    }
    attributesWritten += written;
    return written;
  }

  /** Sets the differing attributes of the machine's live twin; returns how many were set. */
  private static int writeToTwin(TwinValues v) {
    switch (v.type()) {
      case SORTING_LINE:
        for (SortingLineTwin t : FtdtManager.getSortingLineTwinList()) {
          if (v.machineName().equals(t.getMachineName())) {
            int n = 0;
            if (differs(t.getState(), v.state)) {
              t.setState(v.state);
              n++;
            }
            if (differs(t.isConveyorRunning(), v.conveyorRunning)) {
              t.setConveyorRunning(v.conveyorRunning);
              n++;
            }
            if (differs(t.getColorPresent(), v.colorPresent)) {
              t.setColorPresent(v.colorPresent);
              n++;
            }
            if (differs(t.getEjectedToBranch(), v.ejectedToBranch)) {
              t.setEjectedToBranch(v.ejectedToBranch);
              n++;
            }
            if (differs(t.getTimestamp(), v.timestamp) && v.timestamp != null) {
              t.setTimestamp(v.timestamp);
              n++;
            }
            return n;
          }
        }
        return 0;
      case VACUUM_GRIPPER:
        for (VacuumGripperTwin t : FtdtManager.getVacuumGripperTwinList()) {
          if (v.machineName().equals(t.getMachineName())) {
            int n = 0;
            if (differs(t.getState(), v.state)) {
              t.setState(v.state);
              n++;
            }
            if (differs(t.getRotation(), v.rotation)) {
              t.setRotation(v.rotation);
              n++;
            }
            if (differs(t.getHeight(), v.gripperHeight)) {
              t.setHeight(v.gripperHeight);
              n++;
            }
            if (differs(t.getForward(), v.armForward)) {
              t.setForward(v.armForward);
              n++;
            }
            if (differs(t.getTimestamp(), v.timestamp) && v.timestamp != null) {
              t.setTimestamp(v.timestamp);
              n++;
            }
            return n;
          }
        }
        return 0;
      case CONVEYOR_BELT:
        for (ConveyorBeltTwin t : FtdtManager.getConveyorBeltTwinList()) {
          if (v.machineName().equals(t.getMachineName())) {
            int n = 0;
            if (differs(t.getState(), v.state)) {
              t.setState(v.state);
              n++;
            }
            if (differs(t.isForward(), v.beltForward)) {
              t.setForward(v.beltForward);
              n++;
            }
            if (differs(t.isConveyorRunning(), v.conveyorRunning)) {
              t.setConveyorRunning(v.conveyorRunning);
              n++;
            }
            if (differs(t.getTimestamp(), v.timestamp) && v.timestamp != null) {
              t.setTimestamp(v.timestamp);
              n++;
            }
            return n;
          }
        }
        return 0;
      case MULTI_PROCESSING:
        for (MultiProcessingTwin t : FtdtManager.getMultiProcessingTwinList()) {
          if (v.machineName().equals(t.getMachineName())) {
            int n = 0;
            if (differs(t.getState(), v.state)) {
              t.setState(v.state);
              n++;
            }
            if (differs(t.getGripperPosition(), v.gripperPosition)) {
              t.setGripperPosition(v.gripperPosition);
              n++;
            }
            if (differs(t.isTurntablePosVacuum(), v.turntablePosVacuum)) {
              t.setTurntablePosVacuum(v.turntablePosVacuum);
              n++;
            }
            if (differs(t.isTurntablePosBelt(), v.turntablePosBelt)) {
              t.setTurntablePosBelt(v.turntablePosBelt);
              n++;
            }
            if (differs(t.isTurntablePosSaw(), v.turntablePosSaw)) {
              t.setTurntablePosSaw(v.turntablePosSaw);
              n++;
            }
            if (differs(t.isSensOven(), v.sensOven)) {
              t.setSensOven(v.sensOven);
              n++;
            }
            if (differs(t.isOvenLight(), v.ovenLight)) {
              t.setOvenLight(v.ovenLight);
              n++;
            }
            if (differs(t.isCompressorOn(), v.compressorOn)) {
              t.setCompressorOn(v.compressorOn);
              n++;
            }
            if (differs(t.getTimestamp(), v.timestamp) && v.timestamp != null) {
              t.setTimestamp(v.timestamp);
              n++;
            }
            return n;
          }
        }
        return 0;
      default:
        for (HighBayTwin t : FtdtManager.getHighBayTwinList()) {
          if (v.machineName().equals(t.getMachineName())) {
            int n = 0;
            if (differs(t.getState(), v.state)) {
              t.setState(v.state);
              n++;
            }
            if (differs(t.isCantileverForward(), v.cantileverForward)) {
              t.setCantileverForward(v.cantileverForward);
              n++;
            }
            if (differs(t.isCantileverBackward(), v.cantileverBackward)) {
              t.setCantileverBackward(v.cantileverBackward);
              n++;
            }
            if (differs(t.isCantileverUp(), v.cantileverUp)) {
              t.setCantileverUp(v.cantileverUp);
              n++;
            }
            if (differs(t.isCantileverDown(), v.cantileverDown)) {
              t.setCantileverDown(v.cantileverDown);
              n++;
            }
            if (differs(t.isConveyorForward(), v.conveyorForward)) {
              t.setConveyorForward(v.conveyorForward);
              n++;
            }
            if (differs(t.isConveyorBackward(), v.conveyorBackward)) {
              t.setConveyorBackward(v.conveyorBackward);
              n++;
            }
            if (differs(t.getHorizontal(), v.bayHorizontal)) {
              t.setHorizontal(v.bayHorizontal);
              n++;
            }
            if (differs(t.getHeight(), v.bayHeight)) {
              t.setHeight(v.bayHeight);
              n++;
            }
            if (differs(t.getTimestamp(), v.timestamp) && v.timestamp != null) {
              t.setTimestamp(v.timestamp);
              n++;
            }
            return n;
          }
        }
        return 0;
    }
  }

  private static boolean differs(Object current, Object value) {
    return !Objects.equals(current, value);
  }

  // -------------------------------------------------------------- snapshots

  /**
   * Stores one snapshot for every machine whose attribute values (not only the timestamp) differ
   * from its last snapshot, or from the initial values if it has none. Returns how many.
   */
  public synchronized int snapshotTick() {
    if (!resumed) {
      return 0;
    }
    int n = 0;
    LocalDateTime now = LocalDateTime.now();
    for (String name : MachineCatalog.machines()) {
      TwinValues current = state.get(name);
      TwinValues base = lastSnapshot.get(name);
      if (base == null) {
        base = state.initialValues(name);
      }
      if (current.sameAttributes(base)) {
        continue;
      }
      try {
        createSnapshot(current, now);
        TwinValues stored = current.copy();
        stored.timestamp = now;
        lastSnapshot.put(name, stored);
        n++;
      } catch (RuntimeException e) {
        LOG.log(Level.WARNING, "Writing the snapshot of " + name + " failed", e);
      }
    }
    snapshotsWritten += n;
    return n;
  }

  private static void createSnapshot(TwinValues v, LocalDateTime now) {
    String name = v.machineName();
    switch (v.type()) {
      case SORTING_LINE:
        FtdtManager.sortingLineSnapshotBuilder().machineName(name).state(v.state)
            .timestamp(now).conveyorRunning(v.conveyorRunning).colorPresent(v.colorPresent)
            .ejectedToBranch(v.ejectedToBranch).build().get();
        break;
      case VACUUM_GRIPPER:
        FtdtManager.vacuumGripperSnapshotBuilder().machineName(name).state(v.state)
            .timestamp(now).rotation(v.rotation).height(v.gripperHeight)
            .forward(v.armForward).build().get();
        break;
      case CONVEYOR_BELT:
        FtdtManager.conveyorBeltSnapshotBuilder().machineName(name).state(v.state)
            .timestamp(now).forward(v.beltForward).conveyorRunning(v.conveyorRunning)
            .build().get();
        break;
      case MULTI_PROCESSING:
        FtdtManager.multiProcessingSnapshotBuilder().machineName(name).state(v.state)
            .timestamp(now).gripperPosition(v.gripperPosition)
            .turntablePosVacuum(v.turntablePosVacuum).turntablePosBelt(v.turntablePosBelt)
            .turntablePosSaw(v.turntablePosSaw).sensOven(v.sensOven).ovenLight(v.ovenLight)
            .compressorOn(v.compressorOn).build().get();
        break;
      default:
        FtdtManager.highBaySnapshotBuilder().machineName(name).state(v.state).timestamp(now)
            .cantileverForward(v.cantileverForward).cantileverBackward(v.cantileverBackward)
            .cantileverUp(v.cantileverUp).cantileverDown(v.cantileverDown)
            .conveyorForward(v.conveyorForward).conveyorBackward(v.conveyorBackward)
            .horizontal(v.bayHorizontal).height(v.bayHeight).build().get();
        break;
    }
  }

  // ---------------------------------------------------------------- samples

  /**
   * Adds one activity sample per machine and deletes the samples of each machine beyond the
   * newest {@link #MAX_SAMPLES}. Returns the number of samples added.
   */
  public synchronized int activityTick() {
    if (!resumed) {
      return 0;
    }
    LocalDateTime now = LocalDateTime.now();
    int added = 0;
    for (String name : MachineCatalog.machines()) {
      boolean running = state.get(name).state == MachineState.RUNNING;
      FtdtManager.activitySampleBuilder().machineName(name).timestamp(now).running(running)
          .build().get();
      added++;
    }
    samplesWritten += added;
    trimSamples();
    return added;
  }

  private static void trimSamples() {
    Map<String, List<Long>> idsByMachine = new HashMap<>();
    for (ActivitySample s : FtdtManager.getActivitySampleList()) {
      idsByMachine.computeIfAbsent(s.getMachineName(), k -> new ArrayList<>()).add(s.getGemId());
    }
    for (List<Long> ids : idsByMachine.values()) {
      if (ids.size() <= MAX_SAMPLES) {
        continue;
      }
      Collections.sort(ids); // ids grow with creation: the smallest are the oldest
      for (int i = 0; i < ids.size() - MAX_SAMPLES; i++) {
        FtdtManager.deleteActivitySample(ids.get(i));
      }
    }
  }

  // ----------------------------------------------------------------- resume

  /**
   * Restores each machine's in-memory state and live twin from its latest snapshot, then opens
   * the gate for the periodic methods (also if the restore failed, which is logged).
   */
  public synchronized void resume() {
    int restored = 0;
    try {
      for (String name : MachineCatalog.machines()) {
        TwinValues snap = latestSnapshot(name, MachineCatalog.typeOf(name).get());
        if (snap == null) {
          continue;
        }
        state.restore(snap);
        writeToTwin(snap);
        lastSnapshot.put(name, snap);
        restored++;
        LOG.info("Resumed " + name + " from its snapshot of " + snap.timestamp);
      }
      LOG.info("Live twins resumed from snapshots: " + restored + " of "
          + MachineCatalog.machines().size() + " machines");
    } catch (RuntimeException e) {
      LOG.log(Level.SEVERE, "Resuming the live twins failed", e);
    } finally {
      resumed = true;
    }
  }

  /** The values of the latest snapshot of a machine (by timestamp, then id), or null. */
  private static TwinValues latestSnapshot(String name, MachineType type) {
    TwinValues best = null;
    long bestId = Long.MIN_VALUE;
    switch (type) {
      case SORTING_LINE:
        for (SortingLineSnapshot s : FtdtManager.getSortingLineSnapshotList()) {
          if (name.equals(s.getMachineName()) && newer(s.getTimestamp(), s.getGemId(), best, bestId)) {
            TwinValues v = new TwinValues(name, type);
            v.state = s.getState();
            v.timestamp = s.getTimestamp();
            v.conveyorRunning = s.isConveyorRunning();
            v.colorPresent = s.getColorPresent();
            v.ejectedToBranch = s.getEjectedToBranch();
            best = v;
            bestId = s.getGemId();
          }
        }
        return best;
      case VACUUM_GRIPPER:
        for (VacuumGripperSnapshot s : FtdtManager.getVacuumGripperSnapshotList()) {
          if (name.equals(s.getMachineName()) && newer(s.getTimestamp(), s.getGemId(), best, bestId)) {
            TwinValues v = new TwinValues(name, type);
            v.state = s.getState();
            v.timestamp = s.getTimestamp();
            v.rotation = s.getRotation();
            v.gripperHeight = s.getHeight();
            v.armForward = s.getForward();
            best = v;
            bestId = s.getGemId();
          }
        }
        return best;
      case CONVEYOR_BELT:
        for (ConveyorBeltSnapshot s : FtdtManager.getConveyorBeltSnapshotList()) {
          if (name.equals(s.getMachineName()) && newer(s.getTimestamp(), s.getGemId(), best, bestId)) {
            TwinValues v = new TwinValues(name, type);
            v.state = s.getState();
            v.timestamp = s.getTimestamp();
            v.beltForward = s.isForward();
            v.conveyorRunning = s.isConveyorRunning();
            best = v;
            bestId = s.getGemId();
          }
        }
        return best;
      case MULTI_PROCESSING:
        for (MultiProcessingSnapshot s : FtdtManager.getMultiProcessingSnapshotList()) {
          if (name.equals(s.getMachineName()) && newer(s.getTimestamp(), s.getGemId(), best, bestId)) {
            TwinValues v = new TwinValues(name, type);
            v.state = s.getState();
            v.timestamp = s.getTimestamp();
            v.gripperPosition = s.getGripperPosition();
            v.turntablePosVacuum = s.isTurntablePosVacuum();
            v.turntablePosBelt = s.isTurntablePosBelt();
            v.turntablePosSaw = s.isTurntablePosSaw();
            v.sensOven = s.isSensOven();
            v.ovenLight = s.isOvenLight();
            v.compressorOn = s.isCompressorOn();
            best = v;
            bestId = s.getGemId();
          }
        }
        return best;
      default:
        for (HighBaySnapshot s : FtdtManager.getHighBaySnapshotList()) {
          if (name.equals(s.getMachineName()) && newer(s.getTimestamp(), s.getGemId(), best, bestId)) {
            TwinValues v = new TwinValues(name, type);
            v.state = s.getState();
            v.timestamp = s.getTimestamp();
            v.cantileverForward = s.isCantileverForward();
            v.cantileverBackward = s.isCantileverBackward();
            v.cantileverUp = s.isCantileverUp();
            v.cantileverDown = s.isCantileverDown();
            v.conveyorForward = s.isConveyorForward();
            v.conveyorBackward = s.isConveyorBackward();
            v.bayHorizontal = s.getHorizontal();
            v.bayHeight = s.getHeight();
            best = v;
            bestId = s.getGemId();
          }
        }
        return best;
    }
  }

  /** Whether a candidate (timestamp, id) is newer than the best so far. */
  private static boolean newer(LocalDateTime ts, long id, TwinValues best, long bestId) {
    if (best == null) {
      return true;
    }
    int c = ts.compareTo(best.timestamp);
    return c > 0 || (c == 0 && id > bestId);
  }
}
