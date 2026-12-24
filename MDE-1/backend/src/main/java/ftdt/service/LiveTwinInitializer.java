/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import ftdt.FtdtManager;
import ftdt.MachineData;
import ftdt.MachineState;
import ftdt.ingest.MachineCatalog;
import ftdt.ingest.MachineType;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.function.Consumer;
import java.util.function.LongConsumer;
import java.util.logging.Logger;

/**
 * Makes sure that exactly one live twin exists per machine of SRS Table 1.2. Idempotent: existing
 * twins are kept, missing ones are created with the Table 3.1 initial values, duplicates and
 * twins that do not belong to the machine type are deleted.
 */
@jsweet.lang.Erased
public final class LiveTwinInitializer {

  private static final Logger LOG = Logger.getLogger(LiveTwinInitializer.class.getName());

  private LiveTwinInitializer() {
  }

  /** Reconciles the live twins of all five machine types. */
  public static void initialize() {
    reconcile(MachineType.SORTING_LINE,
        new ArrayList<MachineData>(FtdtManager.getSortingLineTwinList()),
        FtdtManager::deleteSortingLineTwin,
        name -> FtdtManager.sortingLineTwinBuilder().machineName(name)
            .state(MachineState.IDLE).timestamp(LocalDateTime.now()).build().get());
    reconcile(MachineType.VACUUM_GRIPPER,
        new ArrayList<MachineData>(FtdtManager.getVacuumGripperTwinList()),
        FtdtManager::deleteVacuumGripperTwin,
        name -> FtdtManager.vacuumGripperTwinBuilder().machineName(name)
            .state(MachineState.IDLE).timestamp(LocalDateTime.now()).build().get());
    reconcile(MachineType.CONVEYOR_BELT,
        new ArrayList<MachineData>(FtdtManager.getConveyorBeltTwinList()),
        FtdtManager::deleteConveyorBeltTwin,
        name -> FtdtManager.conveyorBeltTwinBuilder().machineName(name)
            .state(MachineState.IDLE).timestamp(LocalDateTime.now()).build().get());
    reconcile(MachineType.MULTI_PROCESSING,
        new ArrayList<MachineData>(FtdtManager.getMultiProcessingTwinList()),
        FtdtManager::deleteMultiProcessingTwin,
        name -> FtdtManager.multiProcessingTwinBuilder().machineName(name)
            .state(MachineState.IDLE).timestamp(LocalDateTime.now()).build().get());
    reconcile(MachineType.HIGH_BAY,
        new ArrayList<MachineData>(FtdtManager.getHighBayTwinList()),
        FtdtManager::deleteHighBayTwin,
        name -> FtdtManager.highBayTwinBuilder().machineName(name)
            .state(MachineState.IDLE).timestamp(LocalDateTime.now()).build().get());
  }

  private static void reconcile(MachineType type, List<MachineData> existing,
      LongConsumer deleter, Consumer<String> creator) {
    List<String> wanted = MachineCatalog.machineNamesOf(type);
    Set<String> kept = new HashSet<>();
    for (MachineData twin : existing) {
      String name = twin.getMachineName();
      if (!wanted.contains(name) || !kept.add(name)) {
        LOG.warning("Deleting surplus live twin " + name + " (id " + twin.getGemId() + ")");
        deleter.accept(twin.getGemId());
      }
    }
    for (String name : wanted) {
      if (!kept.contains(name)) {
        creator.accept(name);
        LOG.info("Created live twin " + name);
      }
    }
  }
}
