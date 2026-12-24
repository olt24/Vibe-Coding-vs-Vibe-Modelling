package ftdt;

import ftdt.ingest.MachineCatalog;
import ftdt.ingest.MachineCatalog.MachineType;
import ftdt.opt.OptimizationStore;
import ftdt.sim.PackageMirror;
import ftdt.sim.TwinMirror;
import jakarta.annotation.PostConstruct;
import org.springframework.boot.SpringApplication;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.logging.Logger;

/**
 * The FT-DT server. The Spring configuration is inherited from the generated base class, which
 * scans {@code ftdt.service} for hand-written beans.
 */
public class FtdtServerApplication extends FtdtServerApplicationTOP {

  private static final Logger LOG = Logger.getLogger(FtdtServerApplication.class.getName());

  public static void main(String[] args) {
    SpringApplication.run(FtdtServerApplication.class, args);
  }

  @PostConstruct
  @Override
  public void init() throws IOException {
    super.init();
    initEntities();
  }

  /** Creates the entities that must exist after every start. */
  protected void initEntities() {
    initLiveTwins();
    // packages of a run do not outlive the backend that simulated it
    PackageMirror.deleteAll();
    TwinMirror.initialise();
    // nobody looks at suggestions of before; the index of the runs is filled again
    OptimizationStore.deleteAll();
    OptimizationStore.loadIndex();
    // clients can only read the singleton once it exists
    FtdtManager.getSimulationService();
  }

  /**
   * Ensures exactly one live twin per machine, creating missing ones in process order. The oldest
   * matching twin of a machine is kept unchanged; every other twin is deleted.
   */
  private void initLiveTwins() {
    List<MachineData> surplus = new ArrayList<>();
    surplus.addAll(FtdtManager.getSortingLineTwinList());
    surplus.addAll(FtdtManager.getVacuumGripperTwinList());
    surplus.addAll(FtdtManager.getConveyorBeltTwinList());
    surplus.addAll(FtdtManager.getMultiProcessingTwinList());
    surplus.addAll(FtdtManager.getHighBayTwinList());

    for (String machineName : MachineCatalog.machineNames()) {
      MachineType type = MachineCatalog.typeOf(machineName).orElseThrow();
      MachineData kept = null;
      for (MachineData twin : surplus) {
        if (machineName.equals(twin.getMachineName()) && typeOfTwin(twin) == type
            && (kept == null || twin.getGemId() < kept.getGemId())) {
          kept = twin;
        }
      }
      if (kept == null) {
        createTwin(machineName, type);
        LOG.info("Created live twin " + machineName);
      } else {
        surplus.remove(kept);
      }
    }

    for (MachineData twin : surplus) {
      LOG.warning("Deleting surplus live twin " + twin.getMachineName() + " with ID " + twin.getGemId());
      deleteTwin(twin);
    }
  }

  private static MachineType typeOfTwin(MachineData twin) {
    if (twin instanceof SortingLineTwin) {
      return MachineType.SortingLine;
    }
    if (twin instanceof VacuumGripperTwin) {
      return MachineType.VacuumGripper;
    }
    if (twin instanceof ConveyorBeltTwin) {
      return MachineType.ConveyorBelt;
    }
    if (twin instanceof MultiProcessingTwin) {
      return MachineType.MultiProcessing;
    }
    if (twin instanceof HighBayTwin) {
      return MachineType.HighBay;
    }
    throw new IllegalArgumentException("Not a live twin: " + twin.getClass().getName());
  }

  /** The initial values of Table 3.1 are the defaults of the domain model. */
  private static void createTwin(String machineName, MachineType type) {
    LocalDateTime now = LocalDateTime.now();
    switch (type) {
      case SortingLine ->
          FtdtManager.sortingLineTwinBuilder().machineName(machineName).timestamp(now).build().orElseThrow();
      case VacuumGripper ->
          FtdtManager.vacuumGripperTwinBuilder().machineName(machineName).timestamp(now).build().orElseThrow();
      case ConveyorBelt ->
          FtdtManager.conveyorBeltTwinBuilder().machineName(machineName).timestamp(now).build().orElseThrow();
      case MultiProcessing ->
          FtdtManager.multiProcessingTwinBuilder().machineName(machineName).timestamp(now).build().orElseThrow();
      case HighBay ->
          FtdtManager.highBayTwinBuilder().machineName(machineName).timestamp(now).build().orElseThrow();
    }
  }

  private static void deleteTwin(MachineData twin) {
    switch (typeOfTwin(twin)) {
      case SortingLine -> FtdtManager.deleteSortingLineTwin(twin.getGemId());
      case VacuumGripper -> FtdtManager.deleteVacuumGripperTwin(twin.getGemId());
      case ConveyorBelt -> FtdtManager.deleteConveyorBeltTwin(twin.getGemId());
      case MultiProcessing -> FtdtManager.deleteMultiProcessingTwin(twin.getGemId());
      case HighBay -> FtdtManager.deleteHighBayTwin(twin.getGemId());
    }
  }
}
