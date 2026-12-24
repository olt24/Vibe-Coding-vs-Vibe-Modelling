package ftdt.service;

import ftdt.FileDatabaseBackend;
import ftdt.FtdtManager;
import ftdt.HighBayTwin;
import ftdt.MachineData;
import ftdt.ingest.MachineCatalog;
import ftdt.ingest.MessageProcessor;
import ftdt.ingest.TwinState;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.CleanupMode;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.context.ConfigurableApplicationContext;

import java.nio.file.Path;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import static ftdt.service.Mosquitto.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * The whole backend, with its real scheduler, started twice on one H2 file: twin updates within
 * 300 ms, snapshots about a second apart and values resumed after the restart.
 */
class LiveTwinSyncApplicationTest {

  @TempDir(cleanup = CleanupMode.ON_SUCCESS)
  Path directory;

  private FileDatabaseBackend backend;
  private ConfigurableApplicationContext context;

  @BeforeEach
  void configure() {
    backend = new FileDatabaseBackend(directory);
  }

  @AfterEach
  void restore() {
    backend.close();
  }

  private void startBackend() {
    context = backend.start();
  }

  private void stopBackend() {
    backend.stop();
  }

  private void send(String machine, String signal, Object value) {
    assertEquals(MessageProcessor.Result.ACCEPTED, context.getBean(MessageProcessor.class).process(
        "PLC/Island 1/Type/" + machine + "/measurements/output/" + signal,
        "{\"value\": " + value + "}", LocalDateTime.now()));
  }

  private static HighBayTwin highBay() {
    return FtdtManager.getHighBayTwinList().iterator().next();
  }

  private static List<MachineData> snapshotsOf(String machine) {
    MachineCatalog.MachineType type = MachineCatalog.typeOf(machine).orElseThrow();
    return TwinMapping.snapshotIds(type).stream()
        .sorted()
        .map(id -> TwinMapping.snapshot(type, id))
        .filter(s -> s.getMachineName().equals(machine))
        .collect(Collectors.toList());
  }

  private static MachineData liveTwin(String machine) {
    return TwinMapping.liveTwins(MachineCatalog.typeOf(machine).orElseThrow()).stream()
        .filter(t -> t.getMachineName().equals(machine))
        .findFirst()
        .orElseThrow();
  }

  @Test
  void updatesTwinsPromptlyStoresSnapshotsAndResumesThemAfterARestart() throws Exception {
    startBackend();

    // a message reaches the live twin within 300 ms
    for (int count = 100; count < 105; count++) {
      long expected = count;
      long begin = System.nanoTime();
      send("HighBay01", "highbaySensHorizontalEncoderCounter", count);
      await(Duration.ofSeconds(2), "the twin update", () -> highBay().getHorizontal() == expected);
      long millis = (System.nanoTime() - begin) / 1_000_000;
      assertTrue(millis <= 300, "the twin was updated after " + millis + " ms");
      Thread.sleep(130);
    }

    // continuous changes give one snapshot per second
    for (String machine : MachineCatalog.machineNames()) {
      send(machine, "isExecuting", true);
    }
    int value = 1000;
    long end = System.nanoTime() + Duration.ofMillis(3500).toNanos();
    while (System.nanoTime() < end) {
      send("HighBay01", "highbaySensHorizontalEncoderCounter", ++value);
      Thread.sleep(5);
    }
    Thread.sleep(1500);

    List<MachineData> bay = snapshotsOf("HighBay01");
    assertTrue(bay.size() >= 4 && bay.size() <= 7, "snapshots: " + bay.size());
    for (int i = 1; i < bay.size(); i++) {
      long gap = Duration.between(bay.get(i - 1).getTimestamp(), bay.get(i).getTimestamp()).toMillis();
      assertTrue(gap >= 900, "snapshots " + gap + " ms apart");
    }
    assertEquals(value, ((ftdt.HighBaySnapshot) bay.get(bay.size() - 1)).getHorizontal());
    assertEquals(1, snapshotsOf("SortingLine01").size());
    int bayCount = bay.size();

    // a twin that differs from its latest snapshot when the backend stops
    highBay().setHorizontal(999_999L);
    stopBackend();
    startBackend();

    TwinState state = context.getBean(TwinState.class);
    for (String machine : MachineCatalog.machineNames()) {
      List<MachineData> snapshots = snapshotsOf(machine);
      MachineData latest = snapshots.get(snapshots.size() - 1);
      MachineData twin = liveTwin(machine);
      assertTrue(TwinMapping.valuesOf(twin).sameAttributes(TwinMapping.valuesOf(latest)), machine);
      assertEquals(latest.getTimestamp(), twin.getTimestamp(), machine);
      assertTrue(state.values(machine).sameAttributes(TwinMapping.valuesOf(latest)), machine);
    }
    assertEquals(value, highBay().getHorizontal());

    Thread.sleep(2200);
    assertEquals(bayCount, snapshotsOf("HighBay01").size());
    for (String machine : MachineCatalog.machineNames()) {
      long samples = FtdtManager.getActivitySampleList().stream()
          .filter(s -> s.getMachineName().equals(machine))
          .count();
      assertTrue(samples >= 5 && samples <= 60, machine + " has " + samples + " samples");
    }
  }
}
