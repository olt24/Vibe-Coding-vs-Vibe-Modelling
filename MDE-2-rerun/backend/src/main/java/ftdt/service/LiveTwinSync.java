package ftdt.service;

import ftdt.ActivitySample;
import ftdt.FtdtManager;
import ftdt.MachineData;
import ftdt.MachineState;
import ftdt.ingest.MachineCatalog;
import ftdt.ingest.MachineCatalog.MachineType;
import ftdt.ingest.MachineValues;
import ftdt.ingest.TwinState;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Deque;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.TimeUnit;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Carries the received values into the database: the live twins follow the in-memory state, changed
 * machines get snapshots, and recent activity is sampled (ING-8, MON-1). At start-up the state and
 * the twins resume from the latest snapshots, and only then are messages received. Simulation runs
 * never come this way, so they cannot touch a live twin (ING-9).
 */
@Component
public class LiveTwinSync {

  private static final Logger LOG = Logger.getLogger(LiveTwinSync.class.getName());

  static final int SAMPLES_KEPT = 60;
  /** A delayed scheduler catches up with runs in quick succession; those are skipped. */
  private static final long MIN_SECOND_TICK_NANOS = TimeUnit.MILLISECONDS.toNanos(900);

  private final TwinState state;
  private final Runnable startIngestion;

  private final Map<String, Long> twinIds = new HashMap<>();
  /** What the latest snapshot of each machine holds. */
  private final Map<String, MachineValues> lastSnapshots = new HashMap<>();
  /*
   * The stored activity samples of each machine, oldest first. The objects are kept, not just their
   * IDs: the manager only holds them softly, and its delete fails for one it has let go.
   */
  private final Map<String, Deque<ActivitySample>> samples = new HashMap<>();

  private volatile boolean ready;
  private long snapshotsStored;
  private Long lastSnapshotTick;
  private Long lastSampleTick;

  @Autowired
  public LiveTwinSync(TwinState state, MqttSubscriber subscriber) {
    this(state, subscriber::start);
  }

  LiveTwinSync(TwinState state, Runnable startIngestion) {
    this.state = state;
    this.startIngestion = startIngestion;
    TwinState initial = new TwinState();
    for (String machineName : MachineCatalog.machineNames()) {
      lastSnapshots.put(machineName, initial.values(machineName));
      samples.put(machineName, new ArrayDeque<>());
    }
  }

  /** Resumes the stored values, then lets messages in and the periodic work begin. */
  @EventListener(ApplicationReadyEvent.class)
  public void start() {
    try {
      resume();
    } catch (Exception e) {
      LOG.log(Level.SEVERE, "Could not resume the live twins from the snapshots", e);
    }
    ready = true;
    startIngestion.run();
  }

  /** Sets the in-memory state and the live twins to the latest snapshots. */
  synchronized void resume() {
    long begin = System.nanoTime();
    Map<String, MachineData> latest = latestSnapshots();
    for (String machineName : MachineCatalog.machineNames()) {
      MachineData snapshot = latest.get(machineName);
      if (snapshot != null) {
        MachineValues values = TwinMapping.valuesOf(snapshot);
        state.resume(values);
        lastSnapshots.put(machineName, values);
        TwinMapping.apply(values, twin(machineName));
      }
    }
    loadSamples();
    LOG.info("Resumed " + latest.size() + " of " + MachineCatalog.machineNames().size()
        + " machines from their snapshots in " + TimeUnit.NANOSECONDS.toMillis(System.nanoTime() - begin) + " ms");
  }

  /**
   * The newest snapshot of every machine that has one. IDs rise with creation, so snapshots are
   * loaded from the highest ID downwards only until each machine of a type is found.
   */
  private Map<String, MachineData> latestSnapshots() {
    Map<String, MachineData> latest = new HashMap<>();
    for (MachineType type : MachineType.values()) {
      Set<String> wanted = new HashSet<>();
      for (String machineName : MachineCatalog.machineNames()) {
        if (MachineCatalog.typeOf(machineName).orElseThrow() == type) {
          wanted.add(machineName);
        }
      }
      List<Long> ids = TwinMapping.snapshotIds(type);
      ids.sort(Comparator.reverseOrder());
      for (Long id : ids) {
        if (wanted.isEmpty()) {
          break;
        }
        MachineData snapshot = TwinMapping.snapshot(type, id);
        if (wanted.remove(snapshot.getMachineName())) {
          latest.put(snapshot.getMachineName(), snapshot);
        }
      }
    }
    return latest;
  }

  private MachineData twin(String machineName) {
    MachineType type = MachineCatalog.typeOf(machineName).orElseThrow();
    Long id = twinIds.get(machineName);
    if (id != null) {
      return TwinMapping.liveTwin(type, id);
    }
    for (MachineData twin : TwinMapping.liveTwins(type)) {
      if (machineName.equals(twin.getMachineName())) {
        twinIds.put(machineName, twin.getGemId());
        return twin;
      }
    }
    throw new IllegalStateException("There is no live twin for " + machineName);
  }

  /** Brings the live twins of all changed machines up to date. */
  synchronized void flush() {
    for (String machineName : MachineCatalog.machineNames()) {
      state.takeChanged(machineName).ifPresent(values -> {
        try {
          TwinMapping.apply(values, twin(machineName));
        } catch (Exception e) {
          state.markChanged(machineName);
          LOG.log(Level.WARNING, "Could not update the live twin " + machineName, e);
        }
      });
    }
  }

  /**
   * Stores a snapshot for every machine whose values, apart from the timestamp, differ from its
   * latest snapshot. Called once per second, so a machine gets at most one per second.
   */
  synchronized void writeSnapshots() {
    for (String machineName : MachineCatalog.machineNames()) {
      MachineValues values = state.values(machineName);
      if (values.sameAttributes(lastSnapshots.get(machineName))) {
        continue;
      }
      try {
        TwinMapping.createSnapshot(values, LocalDateTime.now());
        lastSnapshots.put(machineName, values);
        snapshotsStored++;
      } catch (Exception e) {
        LOG.log(Level.WARNING, "Could not store a snapshot of " + machineName, e);
      }
    }
  }

  /** Records for every machine whether it is running and drops all but its newest samples. */
  synchronized void sampleActivity() {
    LocalDateTime now = TwinMapping.stored(LocalDateTime.now());
    for (String machineName : MachineCatalog.machineNames()) {
      try {
        ActivitySample sample = FtdtManager.activitySampleBuilder()
            .machineName(machineName)
            .timestamp(now)
            .running(state.values(machineName).getState() == MachineState.RUNNING)
            .build()
            .orElseThrow();
        samples.get(machineName).addLast(sample);
        dropOldSamples(machineName);
      } catch (Exception e) {
        LOG.log(Level.WARNING, "Could not sample the activity of " + machineName, e);
      }
    }
  }

  private void loadSamples() {
    List<ActivitySample> stored = new ArrayList<>(FtdtManager.getActivitySampleList());
    stored.sort(Comparator.comparingLong(ActivitySample::getGemId));
    samples.values().forEach(Deque::clear);
    for (ActivitySample sample : stored) {
      // those of a simulation run are looked after by the run
      if (sample.isSimulated()) {
        continue;
      }
      Deque<ActivitySample> own = samples.get(sample.getMachineName());
      if (own != null) {
        own.addLast(sample);
      }
    }
    MachineCatalog.machineNames().forEach(this::dropOldSamples);
  }

  private void dropOldSamples(String machineName) {
    Deque<ActivitySample> own = samples.get(machineName);
    while (own.size() > SAMPLES_KEPT) {
      FtdtManager.deleteActivitySample(own.peekFirst().getGemId());
      own.removeFirst();
    }
  }

  synchronized long snapshotsStored() {
    return snapshotsStored;
  }

  @Scheduled(fixedRate = 200)
  public void flushTick() {
    guarded("update the live twins", this::flush);
  }

  @Scheduled(fixedRate = 1000)
  public void snapshotTick() {
    long now = System.nanoTime();
    if (lastSnapshotTick == null || now - lastSnapshotTick >= MIN_SECOND_TICK_NANOS) {
      lastSnapshotTick = now;
      guarded("store snapshots", this::writeSnapshots);
    }
  }

  @Scheduled(fixedRate = 1000)
  public void sampleTick() {
    long now = System.nanoTime();
    if (lastSampleTick == null || now - lastSampleTick >= MIN_SECOND_TICK_NANOS) {
      lastSampleTick = now;
      guarded("sample the activity", this::sampleActivity);
    }
  }

  @Scheduled(fixedRate = 10_000, initialDelay = 10_000)
  public void logTick() {
    guarded("log the snapshot count",
        () -> LOG.info("Snapshots stored since start: " + snapshotsStored()));
  }

  /** Runs periodic work once resuming is over; whatever fails is logged and tried again next time. */
  void guarded(String what, Runnable work) {
    if (!ready) {
      return;
    }
    try {
      work.run();
    } catch (Exception e) {
      LOG.log(Level.WARNING, "Could not " + what, e);
    }
  }
}
