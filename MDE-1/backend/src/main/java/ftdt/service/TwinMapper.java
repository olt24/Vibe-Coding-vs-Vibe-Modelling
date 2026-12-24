/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import ftdt.MachineData;
import ftdt.ingest.MachineRecord;
import ftdt.ingest.MachineType;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Connects the in-memory {@link MachineRecord} of one machine type with the stored live twins and
 * snapshots of that type. One implementation per machine type keeps the five types uniform for
 * the synchronisation.
 */
@jsweet.lang.Erased
public interface TwinMapper {

  /** The machine type this mapper handles. */
  MachineType type();

  /** All stored live twins of this type. */
  List<MachineData> twins();

  /**
   * Sets those attributes of the twin whose value differs from the record, plus {@code state} and
   * {@code timestamp} if they differ, and returns the number of setters that were called.
   */
  int applyToTwin(MachineRecord record, MachineData twin);

  /** Stores a new snapshot with all attributes of the record and the given timestamp. */
  MachineData newSnapshot(MachineRecord record, LocalDateTime timestamp);

  /** The ids of all stored snapshots of this type, in no particular order. */
  List<Long> snapshotIds();

  /** Loads one stored snapshot. */
  MachineData loadSnapshot(long gemId);

  /** The values of a stored twin or snapshot as a record. */
  MachineRecord toRecord(MachineData twinOrSnapshot);
}
