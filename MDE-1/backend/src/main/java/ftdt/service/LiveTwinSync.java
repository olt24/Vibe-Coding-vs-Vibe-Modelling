/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import ftdt.ActivitySample;
import ftdt.FtdtManager;
import ftdt.MachineData;
import ftdt.MachineState;
import ftdt.ingest.MachineCatalog;
import ftdt.ingest.MachineRecord;
import ftdt.ingest.TwinState;
import java.time.LocalDateTime;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.core.annotation.Order;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/**
 * Keeps the stored live twins, the snapshots and the activity samples in step with the machine
 * values held in memory (SRS ING-8, ING-9, DAT-1, PER-2).
 *
 * <ul>
 *   <li>every 200 ms the machines that changed in memory are copied into their live twins, only
 *       attributes that differ are written;
 *   <li>every second a snapshot is stored for each machine whose attributes (not its timestamp)
 *       differ from its last snapshot, at most one per machine per second;
 *   <li>every second one activity sample per machine is stored, the newest 60 are kept;
 *   <li>at start-up each machine is resumed from its latest snapshot before the subscriber starts.
 * </ul>
 *
 * Nothing is written before the resume has finished. Every scheduled body catches and logs all
 * exceptions, so one failure never stops the next run.
 */
@Component
@jsweet.lang.Erased
public class LiveTwinSync {

  static final int SAMPLE_LIMIT = 60;

  /** Upper bound of snapshots loaded per machine type while looking for the latest ones. */
  static final int MAX_SNAPSHOT_SCAN = 5_000;

  private static final Logger LOG = Logger.getLogger(LiveTwinSync.class.getName());

  private final MessageIngest ingest;

  /** Set last by the resume; guards every scheduled task. */
  private volatile boolean resumed;

  // Written by the resume before the flag is set, afterwards used by the scheduler thread only.
  private final Map<String, MachineData> twins = new HashMap<>();
  private final Map<String, MachineRecord> baselines = new HashMap<>();
  // The samples themselves, not only their ids: the generated manager keeps loaded objects in a
  // soft-reference cache and throws when an object that is no longer cached is deleted by id.
  private final Map<String, ArrayDeque<ActivitySample>> samples = new LinkedHashMap<>();
  private final Set<String> retryTwins = new HashSet<>();

  private final Object lock = new Object();
  private long twinUpdates;
  private long snapshotsWritten;
  private long samplesWritten;

  @Autowired
  public LiveTwinSync(MessageIngest ingest) {
    this.ingest = ingest;
  }

  public boolean isResumed() {
    return resumed;
  }

  // --- resume -----------------------------------------------------------------------------

  /** Resumes twins and in-memory state from the latest snapshots, then switches the sync on. */
  @EventListener(ApplicationReadyEvent.class)
  @Order(0)
  public void resume() {
    try {
      resumeFromSnapshots();
      resumed = true;
      LOG.info("Live twin sync resumed; twins, snapshots and samples are now kept up to date");
    } catch (RuntimeException e) {
      LOG.log(Level.SEVERE, "Resuming the live twins failed; the synchronisation stays off", e);
    }
  }

  private void resumeFromSnapshots() {
    twins.clear();
    baselines.clear();
    samples.clear();
    retryTwins.clear();
    TwinState state = ingest.getState();
    int resumedMachines = 0;
    for (TwinMapper mapper : TwinMappers.all()) {
      for (MachineData twin : mapper.twins()) {
        twins.put(twin.getMachineName(), twin);
      }
      Map<String, MachineRecord> latest = latestSnapshots(mapper);
      for (String name : MachineCatalog.machineNamesOf(mapper.type())) {
        MachineData twin = twins.get(name);
        if (twin == null) {
          throw new IllegalStateException("No live twin for " + name);
        }
        MachineRecord snapshot = latest.get(name);
        if (snapshot != null) {
          state.restore(name, snapshot);
          mapper.applyToTwin(snapshot, twin);
          baselines.put(name, snapshot);
          resumedMachines++;
        } else {
          baselines.put(name, state.get(name));
        }
      }
    }
    loadSamples();
    LOG.info("Resumed " + resumedMachines + " of " + twins.size() + " machines from snapshots");
  }

  /**
   * The latest snapshot of every machine of the type: ids have no defined order, so the highest
   * ids are loaded first (ids only grow) until all machines are found or the scan limit is hit.
   */
  private Map<String, MachineRecord> latestSnapshots(TwinMapper mapper) {
    Map<String, MachineRecord> latest = new HashMap<>();
    Set<String> missing = new HashSet<>(MachineCatalog.machineNamesOf(mapper.type()));
    List<Long> ids = mapper.snapshotIds();
    Collections.sort(ids, Collections.reverseOrder());
    int loaded = 0;
    for (Long id : ids) {
      if (missing.isEmpty() || loaded >= MAX_SNAPSHOT_SCAN) {
        break;
      }
      MachineData snapshot = mapper.loadSnapshot(id);
      loaded++;
      if (missing.remove(snapshot.getMachineName())) {
        latest.put(snapshot.getMachineName(), mapper.toRecord(snapshot));
      }
    }
    if (!missing.isEmpty() && loaded >= MAX_SNAPSHOT_SCAN) {
      LOG.warning("Stopped looking for snapshots of " + missing + " after " + loaded);
    }
    return latest;
  }

  /** Loads the stored samples once and trims every machine to the newest 60. */
  private void loadSamples() {
    Map<String, List<ActivitySample>> byMachine = new HashMap<>();
    for (Long id : new ArrayList<>(FtdtManager.getActivitySampleList().getIDs())) {
      ActivitySample sample = FtdtManager.getActivitySampleSure(id);
      byMachine.computeIfAbsent(sample.getMachineName(), k -> new ArrayList<>()).add(sample);
    }
    for (String name : MachineCatalog.machineNames()) {
      List<ActivitySample> list = byMachine.containsKey(name)
          ? byMachine.get(name) : new ArrayList<ActivitySample>();
      Collections.sort(list, (a, b) -> Long.compare(a.getGemId(), b.getGemId()));
      while (list.size() > SAMPLE_LIMIT) {
        FtdtManager.deleteActivitySample(list.get(0).getGemId());
        list.remove(0);
      }
      samples.put(name, new ArrayDeque<>(list));
    }
  }

  // --- the scheduled tasks ------------------------------------------------------------------

  /** Copies the machines that changed in memory into their live twins. */
  @Scheduled(fixedRate = 200)
  public void flushTwins() {
    if (!resumed) {
      return;
    }
    try {
      Map<String, MachineRecord> due = new LinkedHashMap<>();
      for (MachineRecord record : ingest.getState().drainChanged()) {
        due.put(record.getMachineName(), record);
      }
      for (String name : new ArrayList<>(retryTwins)) {
        if (!due.containsKey(name)) {
          due.put(name, ingest.getState().get(name));
        }
      }
      retryTwins.clear();
      for (MachineRecord record : due.values()) {
        try {
          writeTwin(record);
        } catch (RuntimeException e) {
          retryTwins.add(record.getMachineName());
          LOG.log(Level.WARNING, "Updating the live twin of " + record.getMachineName()
              + " failed; it is tried again", e);
        }
      }
    } catch (RuntimeException e) {
      LOG.log(Level.WARNING, "Updating the live twins failed", e);
    }
  }

  /** Updates one live twin; separate so that tests can make it fail. */
  void writeTwin(MachineRecord record) {
    MachineData twin = twins.get(record.getMachineName());
    if (twin == null) {
      throw new IllegalStateException("No live twin for " + record.getMachineName());
    }
    int calls = TwinMappers.of(record.getType()).applyToTwin(record, twin);
    synchronized (lock) {
      twinUpdates += calls;
    }
  }

  /** Stores a snapshot for every machine that differs from its last snapshot. */
  @Scheduled(fixedRate = 1000)
  public void writeSnapshots() {
    if (!resumed) {
      return;
    }
    try {
      LocalDateTime now = LocalDateTime.now();
      for (String name : MachineCatalog.machineNames()) {
        try {
          MachineRecord current = ingest.getState().get(name);
          MachineRecord baseline = baselines.get(name);
          if (baseline == null || !current.sameAttributesAs(baseline)) {
            TwinMappers.of(current.getType()).newSnapshot(current, now);
            baselines.put(name, current);
            synchronized (lock) {
              snapshotsWritten++;
            }
          }
        } catch (RuntimeException e) {
          LOG.log(Level.WARNING, "Storing the snapshot of " + name + " failed", e);
        }
      }
    } catch (RuntimeException e) {
      LOG.log(Level.WARNING, "Storing snapshots failed", e);
    }
  }

  /** Stores one activity sample per machine and keeps the newest 60. */
  @Scheduled(fixedRate = 1000)
  public void recordActivity() {
    if (!resumed) {
      return;
    }
    try {
      LocalDateTime now = LocalDateTime.now();
      for (String name : MachineCatalog.machineNames()) {
        try {
          boolean running = ingest.getState().get(name).getState() == MachineState.RUNNING;
          ActivitySample sample = FtdtManager.activitySampleBuilder().machineName(name)
              .timestamp(now).running(running).build().get();
          ArrayDeque<ActivitySample> kept = samples.computeIfAbsent(name, k -> new ArrayDeque<>());
          kept.addLast(sample);
          synchronized (lock) {
            samplesWritten++;
          }
          // delete first, then forget: a failed delete is tried again on the next run
          while (kept.size() > SAMPLE_LIMIT) {
            FtdtManager.deleteActivitySample(kept.peekFirst().getGemId());
            kept.pollFirst();
          }
        } catch (RuntimeException e) {
          LOG.log(Level.WARNING, "Storing the activity sample of " + name + " failed", e);
        }
      }
    } catch (RuntimeException e) {
      LOG.log(Level.WARNING, "Storing activity samples failed", e);
    }
  }

  /** One line with the number of twin updates, snapshots and samples written so far. */
  String statsLine() {
    synchronized (lock) {
      return "Live twin sync: twinUpdates=" + twinUpdates + " snapshots=" + snapshotsWritten
          + " samples=" + samplesWritten;
    }
  }

  /** Logs {@link #statsLine()} every 10 seconds; a failure is logged and does not stop it. */
  @Scheduled(fixedRate = 10_000)
  public void logStatistics() {
    try {
      LOG.info(statsLine());
    } catch (RuntimeException e) {
      LOG.log(Level.WARNING, "Could not produce the live twin sync statistics line", e);
    }
  }
}
