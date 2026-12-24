package ftdt.service;

import ftdt.ConveyorBeltData;
import ftdt.ConveyorBeltTwin;
import ftdt.FtdtManager;
import ftdt.HighBayData;
import ftdt.HighBayTwin;
import ftdt.MachineData;
import ftdt.MultiProcessingData;
import ftdt.MultiProcessingTwin;
import ftdt.SortingLineData;
import ftdt.SortingLineTwin;
import ftdt.VacuumGripperData;
import ftdt.VacuumGripperTwin;
import ftdt.ingest.MachineCatalog.MachineType;
import ftdt.ingest.MachineValues;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

/** Moves values between the in-memory state and the domain objects of twins and snapshots. */
final class TwinMapping {

  private TwinMapping() {
  }

  /** Cuts a time to the precision the database keeps. */
  static LocalDateTime stored(LocalDateTime time) {
    return time == null ? null : time.truncatedTo(ChronoUnit.MICROS);
  }

  static List<MachineData> liveTwins(MachineType type) {
    List<MachineData> twins = new ArrayList<>();
    switch (type) {
      case SortingLine -> twins.addAll(FtdtManager.getSortingLineTwinList());
      case VacuumGripper -> twins.addAll(FtdtManager.getVacuumGripperTwinList());
      case ConveyorBelt -> twins.addAll(FtdtManager.getConveyorBeltTwinList());
      case MultiProcessing -> twins.addAll(FtdtManager.getMultiProcessingTwinList());
      case HighBay -> twins.addAll(FtdtManager.getHighBayTwinList());
    }
    return twins;
  }

  static MachineData liveTwin(MachineType type, long id) {
    return switch (type) {
      case SortingLine -> FtdtManager.getSortingLineTwinSure(id);
      case VacuumGripper -> FtdtManager.getVacuumGripperTwinSure(id);
      case ConveyorBelt -> FtdtManager.getConveyorBeltTwinSure(id);
      case MultiProcessing -> FtdtManager.getMultiProcessingTwinSure(id);
      case HighBay -> FtdtManager.getHighBayTwinSure(id);
    };
  }

  /** The IDs of all snapshots of a type, without loading the snapshots. */
  static List<Long> snapshotIds(MachineType type) {
    return new ArrayList<>(switch (type) {
      case SortingLine -> FtdtManager.getSortingLineSnapshotList().getIDs();
      case VacuumGripper -> FtdtManager.getVacuumGripperSnapshotList().getIDs();
      case ConveyorBelt -> FtdtManager.getConveyorBeltSnapshotList().getIDs();
      case MultiProcessing -> FtdtManager.getMultiProcessingSnapshotList().getIDs();
      case HighBay -> FtdtManager.getHighBaySnapshotList().getIDs();
    });
  }

  static MachineData snapshot(MachineType type, long id) {
    return switch (type) {
      case SortingLine -> FtdtManager.getSortingLineSnapshotSure(id);
      case VacuumGripper -> FtdtManager.getVacuumGripperSnapshotSure(id);
      case ConveyorBelt -> FtdtManager.getConveyorBeltSnapshotSure(id);
      case MultiProcessing -> FtdtManager.getMultiProcessingSnapshotSure(id);
      case HighBay -> FtdtManager.getHighBaySnapshotSure(id);
    };
  }

  static MachineValues valuesOf(MachineData data) {
    if (data instanceof SortingLineData d) {
      return MachineValues.SortingLine.of(d.getMachineName(), d.getState(), d.getTimestamp(),
          d.isConveyorRunning(), d.getColorPresent(), d.getEjectedToBranch());
    }
    if (data instanceof VacuumGripperData d) {
      return MachineValues.VacuumGripper.of(d.getMachineName(), d.getState(), d.getTimestamp(),
          d.getRotation(), d.getHeight(), d.getForward());
    }
    if (data instanceof ConveyorBeltData d) {
      return MachineValues.ConveyorBelt.of(d.getMachineName(), d.getState(), d.getTimestamp(),
          d.isForward(), d.isConveyorRunning());
    }
    if (data instanceof MultiProcessingData d) {
      return MachineValues.MultiProcessing.of(d.getMachineName(), d.getState(), d.getTimestamp(),
          d.getGripperPosition(), d.isTurntablePosVacuum(), d.isTurntablePosBelt(), d.isTurntablePosSaw(),
          d.isSensOven(), d.isOvenLight(), d.isCompressorOn());
    }
    if (data instanceof HighBayData d) {
      return MachineValues.HighBay.of(d.getMachineName(), d.getState(), d.getTimestamp(),
          d.isCantileverForward(), d.isCantileverBackward(), d.isCantileverUp(), d.isCantileverDown(),
          d.isConveyorForward(), d.isConveyorBackward(), d.getHorizontal(), d.getHeight());
    }
    throw new IllegalArgumentException("Unknown machine data: " + data.getClass().getName());
  }

  /**
   * Sets those attributes of a twin that differ from the values, and only those: every setter
   * writes to the database and to the open UIs.
   */
  static void apply(MachineValues values, MachineData twin) {
    if (values instanceof MachineValues.SortingLine v) {
      applySortingLine(v, (SortingLineTwin) twin);
    } else if (values instanceof MachineValues.VacuumGripper v) {
      applyVacuumGripper(v, (VacuumGripperTwin) twin);
    } else if (values instanceof MachineValues.ConveyorBelt v) {
      applyConveyorBelt(v, (ConveyorBeltTwin) twin);
    } else if (values instanceof MachineValues.MultiProcessing v) {
      applyMultiProcessing(v, (MultiProcessingTwin) twin);
    } else if (values instanceof MachineValues.HighBay v) {
      applyHighBay(v, (HighBayTwin) twin);
    }
    if (values.getState() != twin.getState()) {
      twin.setState(values.getState());
    }
    LocalDateTime timestamp = stored(values.getTimestamp());
    if (timestamp != null && !Objects.equals(timestamp, twin.getTimestamp())) {
      twin.setTimestamp(timestamp);
    }
  }

  private static void applySortingLine(MachineValues.SortingLine v, SortingLineTwin twin) {
    if (v.isConveyorRunning() != twin.isConveyorRunning()) {
      twin.setConveyorRunning(v.isConveyorRunning());
    }
    if (v.getColorPresent() != twin.getColorPresent()) {
      twin.setColorPresent(v.getColorPresent());
    }
    if (v.getEjectedToBranch() != twin.getEjectedToBranch()) {
      twin.setEjectedToBranch(v.getEjectedToBranch());
    }
  }

  private static void applyVacuumGripper(MachineValues.VacuumGripper v, VacuumGripperTwin twin) {
    if (Double.compare(v.getRotation(), twin.getRotation()) != 0) {
      twin.setRotation(v.getRotation());
    }
    if (v.getHeight() != twin.getHeight()) {
      twin.setHeight(v.getHeight());
    }
    if (v.getForward() != twin.getForward()) {
      twin.setForward(v.getForward());
    }
  }

  private static void applyConveyorBelt(MachineValues.ConveyorBelt v, ConveyorBeltTwin twin) {
    if (v.isForward() != twin.isForward()) {
      twin.setForward(v.isForward());
    }
    if (v.isConveyorRunning() != twin.isConveyorRunning()) {
      twin.setConveyorRunning(v.isConveyorRunning());
    }
  }

  private static void applyMultiProcessing(MachineValues.MultiProcessing v, MultiProcessingTwin twin) {
    if (v.getGripperPosition() != twin.getGripperPosition()) {
      twin.setGripperPosition(v.getGripperPosition());
    }
    if (v.isTurntablePosVacuum() != twin.isTurntablePosVacuum()) {
      twin.setTurntablePosVacuum(v.isTurntablePosVacuum());
    }
    if (v.isTurntablePosBelt() != twin.isTurntablePosBelt()) {
      twin.setTurntablePosBelt(v.isTurntablePosBelt());
    }
    if (v.isTurntablePosSaw() != twin.isTurntablePosSaw()) {
      twin.setTurntablePosSaw(v.isTurntablePosSaw());
    }
    if (v.isSensOven() != twin.isSensOven()) {
      twin.setSensOven(v.isSensOven());
    }
    if (v.isOvenLight() != twin.isOvenLight()) {
      twin.setOvenLight(v.isOvenLight());
    }
    if (v.isCompressorOn() != twin.isCompressorOn()) {
      twin.setCompressorOn(v.isCompressorOn());
    }
  }

  private static void applyHighBay(MachineValues.HighBay v, HighBayTwin twin) {
    if (v.isCantileverForward() != twin.isCantileverForward()) {
      twin.setCantileverForward(v.isCantileverForward());
    }
    if (v.isCantileverBackward() != twin.isCantileverBackward()) {
      twin.setCantileverBackward(v.isCantileverBackward());
    }
    if (v.isCantileverUp() != twin.isCantileverUp()) {
      twin.setCantileverUp(v.isCantileverUp());
    }
    if (v.isCantileverDown() != twin.isCantileverDown()) {
      twin.setCantileverDown(v.isCantileverDown());
    }
    if (v.isConveyorForward() != twin.isConveyorForward()) {
      twin.setConveyorForward(v.isConveyorForward());
    }
    if (v.isConveyorBackward() != twin.isConveyorBackward()) {
      twin.setConveyorBackward(v.isConveyorBackward());
    }
    if (v.getHorizontal() != twin.getHorizontal()) {
      twin.setHorizontal(v.getHorizontal());
    }
    if (v.getHeight() != twin.getHeight()) {
      twin.setHeight(v.getHeight());
    }
  }

  /** Stores a snapshot with all values, stamped with the given time of writing. */
  static void createSnapshot(MachineValues values, LocalDateTime written) {
    LocalDateTime time = stored(written);
    if (values instanceof MachineValues.SortingLine v) {
      FtdtManager.sortingLineSnapshotBuilder()
          .machineName(v.getMachineName()).state(v.getState()).timestamp(time)
          .conveyorRunning(v.isConveyorRunning()).colorPresent(v.getColorPresent())
          .ejectedToBranch(v.getEjectedToBranch())
          .build().orElseThrow();
    } else if (values instanceof MachineValues.VacuumGripper v) {
      FtdtManager.vacuumGripperSnapshotBuilder()
          .machineName(v.getMachineName()).state(v.getState()).timestamp(time)
          .rotation(v.getRotation()).height(v.getHeight()).forward(v.getForward())
          .build().orElseThrow();
    } else if (values instanceof MachineValues.ConveyorBelt v) {
      FtdtManager.conveyorBeltSnapshotBuilder()
          .machineName(v.getMachineName()).state(v.getState()).timestamp(time)
          .forward(v.isForward()).conveyorRunning(v.isConveyorRunning())
          .build().orElseThrow();
    } else if (values instanceof MachineValues.MultiProcessing v) {
      FtdtManager.multiProcessingSnapshotBuilder()
          .machineName(v.getMachineName()).state(v.getState()).timestamp(time)
          .gripperPosition(v.getGripperPosition()).turntablePosVacuum(v.isTurntablePosVacuum())
          .turntablePosBelt(v.isTurntablePosBelt()).turntablePosSaw(v.isTurntablePosSaw())
          .sensOven(v.isSensOven()).ovenLight(v.isOvenLight()).compressorOn(v.isCompressorOn())
          .build().orElseThrow();
    } else if (values instanceof MachineValues.HighBay v) {
      FtdtManager.highBaySnapshotBuilder()
          .machineName(v.getMachineName()).state(v.getState()).timestamp(time)
          .cantileverForward(v.isCantileverForward()).cantileverBackward(v.isCantileverBackward())
          .cantileverUp(v.isCantileverUp()).cantileverDown(v.isCantileverDown())
          .conveyorForward(v.isConveyorForward()).conveyorBackward(v.isConveyorBackward())
          .horizontal(v.getHorizontal()).height(v.getHeight())
          .build().orElseThrow();
    }
  }
}
