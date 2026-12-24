/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineData;
import ftdt.MachineState;
import ftdt.ingest.MachineCatalog;
import ftdt.ingest.MachineRecord;
import ftdt.ingest.MachineType;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

class TwinMapperTest extends FtdtMockTestSetup {

  private static final LocalDateTime T1 = LocalDateTime.of(2026, 5, 12, 12, 0, 0);
  private static final LocalDateTime T2 = LocalDateTime.of(2026, 5, 12, 12, 0, 7);

  TwinMapperTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void setUp() throws Exception {
    _init();
    getBackend().activate();
    LiveTwinInitializer.initialize();
  }

  private static MachineData twinOf(TwinMapper mapper, String machineName) {
    for (MachineData twin : mapper.twins()) {
      if (machineName.equals(twin.getMachineName())) {
        return twin;
      }
    }
    throw new AssertionError("no twin for " + machineName);
  }

  /** A record with a non-default value in every attribute of the type. */
  private static MachineRecord filled(String name, MachineType type) {
    MachineRecord r = new MachineRecord(name, type);
    r.setState(MachineState.RUNNING);
    r.setTimestamp(T1);
    switch (type) {
      case SORTING_LINE:
        r.setConveyorRunning(true);
        r.setColorPresent(Colour.BLUE);
        r.setEjectedToBranch(Branch.LEFT);
        break;
      case VACUUM_GRIPPER:
        r.setRotation(296.5);
        r.setHeight(54);
        r.setForwardMm(124);
        break;
      case CONVEYOR_BELT:
        r.setBeltForward(true);
        r.setConveyorRunning(true);
        break;
      case MULTI_PROCESSING:
        r.setGripperPosition(GripperPosition.TURNTABLE);
        r.setTurntablePosVacuum(true);
        r.setTurntablePosBelt(true);
        r.setTurntablePosSaw(true);
        r.setSensOven(true);
        r.setOvenLight(true);
        r.setCompressorOn(true);
        break;
      default:
        r.setCantileverForward(true);
        r.setCantileverBackward(true);
        r.setCantileverUp(true);
        r.setCantileverDown(true);
        r.setConveyorForward(true);
        r.setConveyorBackward(true);
        r.setHorizontal(1500);
        r.setHeight(322);
        break;
    }
    return r;
  }

  private static String firstMachineOf(MachineType type) {
    return MachineCatalog.machineNamesOf(type).get(0);
  }

  @Test
  void everyMachineTypeHasExactlyOneMapper() {
    Set<MachineType> types = new HashSet<>();
    for (TwinMapper mapper : TwinMappers.all()) {
      types.add(mapper.type());
      assertSame(mapper.type(), TwinMappers.of(mapper.type()).type());
    }
    assertEquals(MachineType.values().length, types.size());
  }

  @Test
  void aMapperFindsTheTwinsOfItsTypeOnly() {
    assertEquals(2, TwinMappers.of(MachineType.VACUUM_GRIPPER).twins().size());
    assertEquals(1, TwinMappers.of(MachineType.HIGH_BAY).twins().size());
    for (TwinMapper mapper : TwinMappers.all()) {
      for (MachineData twin : mapper.twins()) {
        assertEquals(mapper.type(), MachineCatalog.typeOf(twin.getMachineName()).get());
      }
    }
  }

  @Test
  void aTwinThatAlreadyMatchesGetsNoSetterCalls() {
    for (TwinMapper mapper : TwinMappers.all()) {
      String name = firstMachineOf(mapper.type());
      MachineData twin = twinOf(mapper, name);
      MachineRecord record = mapper.toRecord(twin);

      assertEquals(0, mapper.applyToTwin(record, twin), mapper.type().name());
    }
  }

  @Test
  void everyAttributeOfEveryTypeIsCopiedAndASecondApplyChangesNothing() {
    for (TwinMapper mapper : TwinMappers.all()) {
      String name = firstMachineOf(mapper.type());
      MachineData twin = twinOf(mapper, name);
      MachineRecord record = filled(name, mapper.type());

      int calls = mapper.applyToTwin(record, twin);

      assertTrue(calls >= 3, mapper.type() + " calls " + calls);
      assertTrue(record.sameAttributesAs(mapper.toRecord(twin)), mapper.type().name());
      assertEquals(T1, twin.getTimestamp());
      assertEquals(MachineState.RUNNING, twin.getState());
      assertEquals(0, mapper.applyToTwin(record, twin), mapper.type() + " second apply");
    }
  }

  @Test
  void oneChangedAttributeAndANewTimestampGiveTwoCalls() {
    TwinMapper mapper = TwinMappers.of(MachineType.HIGH_BAY);
    MachineData twin = twinOf(mapper, "HighBay01");
    MachineRecord record = mapper.toRecord(twin);
    record.setCantileverUp(true);
    record.setTimestamp(T2);

    assertEquals(2, mapper.applyToTwin(record, twin));
    assertEquals(T2, twin.getTimestamp());
    assertEquals(MachineState.IDLE, twin.getState());
  }

  @Test
  void aChangedStateCountsAsOneCall() {
    TwinMapper mapper = TwinMappers.of(MachineType.CONVEYOR_BELT);
    MachineData twin = twinOf(mapper, "ConveyorBelt01");
    MachineRecord record = mapper.toRecord(twin);
    record.setState(MachineState.RUNNING);

    assertEquals(1, mapper.applyToTwin(record, twin));
  }

  @Test
  void aRecordWithoutTimestampLeavesTheTwinTimestampAlone() {
    TwinMapper mapper = TwinMappers.of(MachineType.SORTING_LINE);
    MachineData twin = twinOf(mapper, "SortingLine01");
    LocalDateTime before = twin.getTimestamp();
    MachineRecord record = new MachineRecord("SortingLine01", MachineType.SORTING_LINE);

    assertEquals(0, mapper.applyToTwin(record, twin));
    assertEquals(before, twin.getTimestamp());
  }

  @Test
  void snapshotsHoldAllAttributesTheMachineNameAndTheGivenTimestamp() {
    for (TwinMapper mapper : TwinMappers.all()) {
      String name = firstMachineOf(mapper.type());
      MachineRecord record = filled(name, mapper.type());
      int before = mapper.snapshotIds().size();

      MachineData snapshot = mapper.newSnapshot(record, T2);

      assertEquals(name, snapshot.getMachineName());
      assertEquals(T2, snapshot.getTimestamp());
      assertEquals(MachineState.RUNNING, snapshot.getState());
      assertTrue(record.sameAttributesAs(mapper.toRecord(snapshot)), mapper.type().name());
      assertEquals(before + 1, mapper.snapshotIds().size());
      assertTrue(mapper.snapshotIds().contains(snapshot.getGemId()));
      assertEquals(snapshot.getGemId(), mapper.loadSnapshot(snapshot.getGemId()).getGemId());
    }
  }

  @Test
  void snapshotsAreOfTheTypeOfTheirMachine() {
    MachineRecord gripper = filled("VacuumGripper02", MachineType.VACUUM_GRIPPER);
    MachineData snapshot = TwinMappers.of(MachineType.VACUUM_GRIPPER).newSnapshot(gripper, T1);

    assertTrue(snapshot instanceof ftdt.VacuumGripperSnapshot);
    assertFalse(snapshot instanceof ftdt.HighBaySnapshot);
    assertEquals(296.5, TwinMappers.of(MachineType.VACUUM_GRIPPER).toRecord(snapshot).getRotation(), 0.0);
  }
}
