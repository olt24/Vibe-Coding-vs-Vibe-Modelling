package ftdt.ingest;

import ftdt.FtdtManager;
import ftdt.ingest.MachineCatalog.MachineType;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.logging.Logger;

/**
 * Makes sure exactly one live twin per machine exists (SRS Table 1.2), idempotently.
 * Existing twins are kept, missing ones are created with the Table 3.1 initial values
 * (model defaults), duplicates by machine name and twins of unknown machines are deleted.
 */
@jsweet.lang.Erased
public final class LiveTwinInitializer {

  private static final Logger LOG = Logger.getLogger(LiveTwinInitializer.class.getName());

  /** Result counts of one initialisation run. */
  public static final class Result {
    public final int created;
    public final int deleted;

    Result(int created, int deleted) {
      this.created = created;
      this.deleted = deleted;
    }
  }

  private LiveTwinInitializer() {
  }

  /** Ensures one live twin per machine; returns how many twins were created and deleted. */
  public static Result ensureTwins() {
    int created = 0;
    int deleted = 0;
    Set<String> present = new HashSet<>();

    // Twins that exist: keep the first per machine name (lowest id), drop the rest.
    deleted += cleanup(MachineType.SORTING_LINE, present);
    deleted += cleanup(MachineType.VACUUM_GRIPPER, present);
    deleted += cleanup(MachineType.CONVEYOR_BELT, present);
    deleted += cleanup(MachineType.MULTI_PROCESSING, present);
    deleted += cleanup(MachineType.HIGH_BAY, present);

    // Missing twins, in process order.
    LocalDateTime now = LocalDateTime.now();
    for (String machine : MachineCatalog.machines()) {
      if (present.contains(machine)) {
        continue;
      }
      create(MachineCatalog.typeOf(machine).get(), machine, now);
      created++;
    }
    LOG.info("Live twins initialised: " + created + " created, " + deleted + " deleted, "
        + MachineCatalog.machines().size() + " expected");
    return new Result(created, deleted);
  }

  /** Lists (id, machineName) of all twins of one type. */
  private static List<Object[]> existing(MachineType type) {
    List<Object[]> out = new ArrayList<>();
    switch (type) {
      case SORTING_LINE:
        for (ftdt.SortingLineTwin t : FtdtManager.getSortingLineTwinList()) {
          out.add(new Object[] {t.getGemId(), t.getMachineName()});
        }
        break;
      case VACUUM_GRIPPER:
        for (ftdt.VacuumGripperTwin t : FtdtManager.getVacuumGripperTwinList()) {
          out.add(new Object[] {t.getGemId(), t.getMachineName()});
        }
        break;
      case CONVEYOR_BELT:
        for (ftdt.ConveyorBeltTwin t : FtdtManager.getConveyorBeltTwinList()) {
          out.add(new Object[] {t.getGemId(), t.getMachineName()});
        }
        break;
      case MULTI_PROCESSING:
        for (ftdt.MultiProcessingTwin t : FtdtManager.getMultiProcessingTwinList()) {
          out.add(new Object[] {t.getGemId(), t.getMachineName()});
        }
        break;
      default:
        for (ftdt.HighBayTwin t : FtdtManager.getHighBayTwinList()) {
          out.add(new Object[] {t.getGemId(), t.getMachineName()});
        }
        break;
    }
    out.sort((a, b) -> Long.compare((Long) a[0], (Long) b[0]));
    return out;
  }

  private static int cleanup(MachineType type, Set<String> present) {
    int deleted = 0;
    for (Object[] row : existing(type)) {
      long id = (Long) row[0];
      String name = (String) row[1];
      boolean valid = name != null && MachineCatalog.typeOf(name).isPresent()
          && MachineCatalog.typeOf(name).get() == type;
      if (valid && present.add(name)) {
        continue;
      }
      delete(type, id);
      deleted++;
    }
    return deleted;
  }

  private static void delete(MachineType type, long id) {
    switch (type) {
      case SORTING_LINE:
        FtdtManager.deleteSortingLineTwin(id);
        break;
      case VACUUM_GRIPPER:
        FtdtManager.deleteVacuumGripperTwin(id);
        break;
      case CONVEYOR_BELT:
        FtdtManager.deleteConveyorBeltTwin(id);
        break;
      case MULTI_PROCESSING:
        FtdtManager.deleteMultiProcessingTwin(id);
        break;
      default:
        FtdtManager.deleteHighBayTwin(id);
        break;
    }
  }

  private static void create(MachineType type, String machine, LocalDateTime now) {
    switch (type) {
      case SORTING_LINE:
        FtdtManager.sortingLineTwinBuilder().machineName(machine).timestamp(now).build().get();
        break;
      case VACUUM_GRIPPER:
        FtdtManager.vacuumGripperTwinBuilder().machineName(machine).timestamp(now).build().get();
        break;
      case CONVEYOR_BELT:
        FtdtManager.conveyorBeltTwinBuilder().machineName(machine).timestamp(now).build().get();
        break;
      case MULTI_PROCESSING:
        FtdtManager.multiProcessingTwinBuilder().machineName(machine).timestamp(now).build().get();
        break;
      default:
        FtdtManager.highBayTwinBuilder().machineName(machine).timestamp(now).build().get();
        break;
    }
  }
}
