/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import ftdt.ConveyorBeltData;
import ftdt.FtdtManager;
import ftdt.HighBayData;
import ftdt.MachineData;
import ftdt.MultiProcessingData;
import ftdt.SortingLineData;
import ftdt.VacuumGripperData;
import ftdt.ingest.MachineRecord;
import ftdt.ingest.MachineType;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

/** The {@link TwinMapper}s of the five machine types of SRS Table 3.1. */
@jsweet.lang.Erased
public final class TwinMappers {

  private static final List<TwinMapper> ALL = new ArrayList<>();

  static {
    ALL.add(new SortingLine());
    ALL.add(new VacuumGripper());
    ALL.add(new ConveyorBelt());
    ALL.add(new MultiProcessing());
    ALL.add(new HighBay());
  }

  private TwinMappers() {
  }

  /** One mapper per machine type. */
  public static List<TwinMapper> all() {
    return new ArrayList<>(ALL);
  }

  public static TwinMapper of(MachineType type) {
    for (TwinMapper mapper : ALL) {
      if (mapper.type() == type) {
        return mapper;
      }
    }
    throw new IllegalArgumentException("No mapper for " + type);
  }

  /** Sets state and timestamp of the twin if they differ; returns the number of setter calls. */
  private static int applyCommon(MachineRecord record, MachineData twin) {
    int calls = 0;
    if (record.getState() != twin.getState()) {
      twin.setState(record.getState());
      calls++;
    }
    LocalDateTime timestamp = record.getTimestamp();
    if (timestamp != null && !timestamp.equals(twin.getTimestamp())) {
      twin.setTimestamp(timestamp);
      calls++;
    }
    return calls;
  }

  private static MachineRecord baseRecord(MachineData data, MachineType type) {
    MachineRecord record = new MachineRecord(data.getMachineName(), type);
    record.setState(data.getState());
    record.setTimestamp(data.getTimestamp());
    return record;
  }

  private static List<MachineData> asData(List<? extends MachineData> list) {
    return new ArrayList<MachineData>(list);
  }

  // --- SortingLine ---

  private static final class SortingLine implements TwinMapper {
    @Override
    public MachineType type() {
      return MachineType.SORTING_LINE;
    }

    @Override
    public List<MachineData> twins() {
      return asData(FtdtManager.getSortingLineTwinList());
    }

    @Override
    public int applyToTwin(MachineRecord r, MachineData twin) {
      SortingLineData t = (SortingLineData) twin;
      int calls = applyCommon(r, t);
      if (!Objects.equals(t.isConveyorRunning(), r.isConveyorRunning())) {
        t.setConveyorRunning(r.isConveyorRunning());
        calls++;
      }
      if (t.getColorPresent() != r.getColorPresent()) {
        t.setColorPresent(r.getColorPresent());
        calls++;
      }
      if (t.getEjectedToBranch() != r.getEjectedToBranch()) {
        t.setEjectedToBranch(r.getEjectedToBranch());
        calls++;
      }
      return calls;
    }

    @Override
    public MachineData newSnapshot(MachineRecord r, LocalDateTime now) {
      return FtdtManager.sortingLineSnapshotBuilder().machineName(r.getMachineName())
          .state(r.getState()).timestamp(now).conveyorRunning(r.isConveyorRunning())
          .colorPresent(r.getColorPresent()).ejectedToBranch(r.getEjectedToBranch())
          .build().get();
    }

    @Override
    public List<Long> snapshotIds() {
      return new ArrayList<>(FtdtManager.getSortingLineSnapshotList().getIDs());
    }

    @Override
    public MachineData loadSnapshot(long gemId) {
      return FtdtManager.getSortingLineSnapshotSure(gemId);
    }

    @Override
    public MachineRecord toRecord(MachineData data) {
      SortingLineData d = (SortingLineData) data;
      MachineRecord r = baseRecord(d, type());
      r.setConveyorRunning(d.isConveyorRunning());
      r.setColorPresent(d.getColorPresent());
      r.setEjectedToBranch(d.getEjectedToBranch());
      return r;
    }
  }

  // --- VacuumGripper ---

  private static final class VacuumGripper implements TwinMapper {
    @Override
    public MachineType type() {
      return MachineType.VACUUM_GRIPPER;
    }

    @Override
    public List<MachineData> twins() {
      return asData(FtdtManager.getVacuumGripperTwinList());
    }

    @Override
    public int applyToTwin(MachineRecord r, MachineData twin) {
      VacuumGripperData t = (VacuumGripperData) twin;
      int calls = applyCommon(r, t);
      if (!Objects.equals(t.getRotation(), r.getRotation())) {
        t.setRotation(r.getRotation());
        calls++;
      }
      if (!Objects.equals(t.getHeight(), (int) r.getHeight())) {
        t.setHeight((int) r.getHeight());
        calls++;
      }
      if (!Objects.equals(t.getForward(), (int) r.getForwardMm())) {
        t.setForward((int) r.getForwardMm());
        calls++;
      }
      return calls;
    }

    @Override
    public MachineData newSnapshot(MachineRecord r, LocalDateTime now) {
      return FtdtManager.vacuumGripperSnapshotBuilder().machineName(r.getMachineName())
          .state(r.getState()).timestamp(now).rotation(r.getRotation())
          .height((int) r.getHeight()).forward((int) r.getForwardMm()).build().get();
    }

    @Override
    public List<Long> snapshotIds() {
      return new ArrayList<>(FtdtManager.getVacuumGripperSnapshotList().getIDs());
    }

    @Override
    public MachineData loadSnapshot(long gemId) {
      return FtdtManager.getVacuumGripperSnapshotSure(gemId);
    }

    @Override
    public MachineRecord toRecord(MachineData data) {
      VacuumGripperData d = (VacuumGripperData) data;
      MachineRecord r = baseRecord(d, type());
      r.setRotation(d.getRotation());
      r.setHeight(d.getHeight());
      r.setForwardMm(d.getForward());
      return r;
    }
  }

  // --- ConveyorBelt ---

  private static final class ConveyorBelt implements TwinMapper {
    @Override
    public MachineType type() {
      return MachineType.CONVEYOR_BELT;
    }

    @Override
    public List<MachineData> twins() {
      return asData(FtdtManager.getConveyorBeltTwinList());
    }

    @Override
    public int applyToTwin(MachineRecord r, MachineData twin) {
      ConveyorBeltData t = (ConveyorBeltData) twin;
      int calls = applyCommon(r, t);
      if (!Objects.equals(t.isForward(), r.isBeltForward())) {
        t.setForward(r.isBeltForward());
        calls++;
      }
      if (!Objects.equals(t.isConveyorRunning(), r.isConveyorRunning())) {
        t.setConveyorRunning(r.isConveyorRunning());
        calls++;
      }
      return calls;
    }

    @Override
    public MachineData newSnapshot(MachineRecord r, LocalDateTime now) {
      return FtdtManager.conveyorBeltSnapshotBuilder().machineName(r.getMachineName())
          .state(r.getState()).timestamp(now).forward(r.isBeltForward())
          .conveyorRunning(r.isConveyorRunning()).build().get();
    }

    @Override
    public List<Long> snapshotIds() {
      return new ArrayList<>(FtdtManager.getConveyorBeltSnapshotList().getIDs());
    }

    @Override
    public MachineData loadSnapshot(long gemId) {
      return FtdtManager.getConveyorBeltSnapshotSure(gemId);
    }

    @Override
    public MachineRecord toRecord(MachineData data) {
      ConveyorBeltData d = (ConveyorBeltData) data;
      MachineRecord r = baseRecord(d, type());
      r.setBeltForward(d.isForward());
      r.setConveyorRunning(d.isConveyorRunning());
      return r;
    }
  }

  // --- MultiProcessing ---

  private static final class MultiProcessing implements TwinMapper {
    @Override
    public MachineType type() {
      return MachineType.MULTI_PROCESSING;
    }

    @Override
    public List<MachineData> twins() {
      return asData(FtdtManager.getMultiProcessingTwinList());
    }

    @Override
    public int applyToTwin(MachineRecord r, MachineData twin) {
      MultiProcessingData t = (MultiProcessingData) twin;
      int calls = applyCommon(r, t);
      if (t.getGripperPosition() != r.getGripperPosition()) {
        t.setGripperPosition(r.getGripperPosition());
        calls++;
      }
      if (!Objects.equals(t.isTurntablePosVacuum(), r.isTurntablePosVacuum())) {
        t.setTurntablePosVacuum(r.isTurntablePosVacuum());
        calls++;
      }
      if (!Objects.equals(t.isTurntablePosBelt(), r.isTurntablePosBelt())) {
        t.setTurntablePosBelt(r.isTurntablePosBelt());
        calls++;
      }
      if (!Objects.equals(t.isTurntablePosSaw(), r.isTurntablePosSaw())) {
        t.setTurntablePosSaw(r.isTurntablePosSaw());
        calls++;
      }
      if (!Objects.equals(t.isSensOven(), r.isSensOven())) {
        t.setSensOven(r.isSensOven());
        calls++;
      }
      if (!Objects.equals(t.isOvenLight(), r.isOvenLight())) {
        t.setOvenLight(r.isOvenLight());
        calls++;
      }
      if (!Objects.equals(t.isCompressorOn(), r.isCompressorOn())) {
        t.setCompressorOn(r.isCompressorOn());
        calls++;
      }
      return calls;
    }

    @Override
    public MachineData newSnapshot(MachineRecord r, LocalDateTime now) {
      return FtdtManager.multiProcessingSnapshotBuilder().machineName(r.getMachineName())
          .state(r.getState()).timestamp(now).gripperPosition(r.getGripperPosition())
          .turntablePosVacuum(r.isTurntablePosVacuum()).turntablePosBelt(r.isTurntablePosBelt())
          .turntablePosSaw(r.isTurntablePosSaw()).sensOven(r.isSensOven())
          .ovenLight(r.isOvenLight()).compressorOn(r.isCompressorOn()).build().get();
    }

    @Override
    public List<Long> snapshotIds() {
      return new ArrayList<>(FtdtManager.getMultiProcessingSnapshotList().getIDs());
    }

    @Override
    public MachineData loadSnapshot(long gemId) {
      return FtdtManager.getMultiProcessingSnapshotSure(gemId);
    }

    @Override
    public MachineRecord toRecord(MachineData data) {
      MultiProcessingData d = (MultiProcessingData) data;
      MachineRecord r = baseRecord(d, type());
      r.setGripperPosition(d.getGripperPosition());
      r.setTurntablePosVacuum(d.isTurntablePosVacuum());
      r.setTurntablePosBelt(d.isTurntablePosBelt());
      r.setTurntablePosSaw(d.isTurntablePosSaw());
      r.setSensOven(d.isSensOven());
      r.setOvenLight(d.isOvenLight());
      r.setCompressorOn(d.isCompressorOn());
      return r;
    }
  }

  // --- HighBay ---

  private static final class HighBay implements TwinMapper {
    @Override
    public MachineType type() {
      return MachineType.HIGH_BAY;
    }

    @Override
    public List<MachineData> twins() {
      return asData(FtdtManager.getHighBayTwinList());
    }

    @Override
    public int applyToTwin(MachineRecord r, MachineData twin) {
      HighBayData t = (HighBayData) twin;
      int calls = applyCommon(r, t);
      if (!Objects.equals(t.isCantileverForward(), r.isCantileverForward())) {
        t.setCantileverForward(r.isCantileverForward());
        calls++;
      }
      if (!Objects.equals(t.isCantileverBackward(), r.isCantileverBackward())) {
        t.setCantileverBackward(r.isCantileverBackward());
        calls++;
      }
      if (!Objects.equals(t.isCantileverUp(), r.isCantileverUp())) {
        t.setCantileverUp(r.isCantileverUp());
        calls++;
      }
      if (!Objects.equals(t.isCantileverDown(), r.isCantileverDown())) {
        t.setCantileverDown(r.isCantileverDown());
        calls++;
      }
      if (!Objects.equals(t.isConveyorForward(), r.isConveyorForward())) {
        t.setConveyorForward(r.isConveyorForward());
        calls++;
      }
      if (!Objects.equals(t.isConveyorBackward(), r.isConveyorBackward())) {
        t.setConveyorBackward(r.isConveyorBackward());
        calls++;
      }
      if (!Objects.equals(t.getHorizontal(), r.getHorizontal())) {
        t.setHorizontal(r.getHorizontal());
        calls++;
      }
      if (!Objects.equals(t.getHeight(), r.getHeight())) {
        t.setHeight(r.getHeight());
        calls++;
      }
      return calls;
    }

    @Override
    public MachineData newSnapshot(MachineRecord r, LocalDateTime now) {
      return FtdtManager.highBaySnapshotBuilder().machineName(r.getMachineName())
          .state(r.getState()).timestamp(now).cantileverForward(r.isCantileverForward())
          .cantileverBackward(r.isCantileverBackward()).cantileverUp(r.isCantileverUp())
          .cantileverDown(r.isCantileverDown()).conveyorForward(r.isConveyorForward())
          .conveyorBackward(r.isConveyorBackward()).horizontal(r.getHorizontal())
          .height(r.getHeight()).build().get();
    }

    @Override
    public List<Long> snapshotIds() {
      return new ArrayList<>(FtdtManager.getHighBaySnapshotList().getIDs());
    }

    @Override
    public MachineData loadSnapshot(long gemId) {
      return FtdtManager.getHighBaySnapshotSure(gemId);
    }

    @Override
    public MachineRecord toRecord(MachineData data) {
      HighBayData d = (HighBayData) data;
      MachineRecord r = baseRecord(d, type());
      r.setCantileverForward(d.isCantileverForward());
      r.setCantileverBackward(d.isCantileverBackward());
      r.setCantileverUp(d.isCantileverUp());
      r.setCantileverDown(d.isCantileverDown());
      r.setConveyorForward(d.isConveyorForward());
      r.setConveyorBackward(d.isConveyorBackward());
      r.setHorizontal(d.getHorizontal());
      r.setHeight(d.getHeight());
      return r;
    }
  }
}
