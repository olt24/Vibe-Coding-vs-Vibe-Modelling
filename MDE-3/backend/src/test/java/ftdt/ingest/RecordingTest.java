package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import ftdt.replay.ReplayFile;
import ftdt.replay.ReplayMessage;
import ftdt.replay.RecordingPath;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;

/** Applies the whole recording M-1 and compares with SRS Table 7.1 and AC-1. */
class RecordingTest {

  private static final LocalDateTime ARRIVAL = LocalDateTime.of(2025, 5, 12, 12, 0, 0);

  private static MessageProcessor processAll(List<ReplayMessage> rows, Map<Outcome, Integer> counts) {
    MessageProcessor p = new MessageProcessor();
    for (ReplayMessage r : rows) {
      Outcome o = p.process(r.topic(), r.payload(), ARRIVAL);
      counts.merge(o, 1, Integer::sum);
    }
    return p;
  }

  @Test
  void recordingHasExpectedShape() throws IOException {
    List<ReplayMessage> rows = ReplayFile.read(RecordingPath.find());
    assertEquals(31911, rows.size());
    assertTrue(rows.get(0).topic().endsWith("vacuumSensVerticalEncoderCounter"));
    assertTrue(rows.get(0).payload().startsWith("{\"value\": 1770,"));
  }

  @Test
  void oneCompletePassGivesTable71AndAc1() throws IOException {
    List<ReplayMessage> rows = ReplayFile.read(RecordingPath.find());
    Map<Outcome, Integer> counts = new EnumMap<>(Outcome.class);
    MessageProcessor p = processAll(rows, counts);
    TwinState s = p.state();

    // every line was handled without failure
    assertEquals(0, counts.getOrDefault(Outcome.FAILED, 0));
    assertEquals(rows.size(),
        counts.getOrDefault(Outcome.APPLIED, 0) + counts.getOrDefault(Outcome.IGNORED, 0));
    assertTrue(counts.getOrDefault(Outcome.APPLIED, 0) > 0);

    // all six states IDLE
    for (String m : MachineCatalog.machines()) {
      assertEquals(MachineState.IDLE, s.get(m).state(), m);
    }

    TwinValues sl = s.get("SortingLine01");
    assertFalse(sl.conveyorRunning());
    assertEquals(Colour.RED, sl.colorPresent());
    assertEquals(Branch.MIDDLE, sl.ejectedToBranch());

    TwinValues vg2 = s.get("VacuumGripper02");
    assertEquals(124.7, vg2.rotation(), 0.05);
    assertEquals(54, vg2.gripperHeight());
    assertEquals(124, vg2.armForward());

    TwinValues cb = s.get("ConveyorBelt01");
    assertFalse(cb.beltForward());
    assertFalse(cb.conveyorRunning());

    TwinValues vg1 = s.get("VacuumGripper01");
    assertEquals(296.5, vg1.rotation(), 0.05);
    assertEquals(0, vg1.gripperHeight());
    assertEquals(0, vg1.armForward());

    TwinValues mp = s.get("MultiProcessing01");
    assertEquals(GripperPosition.TURNTABLE, mp.gripperPosition());
    assertTrue(mp.turntablePosBelt());
    assertTrue(mp.sensOven());
    assertFalse(mp.turntablePosVacuum());
    assertFalse(mp.turntablePosSaw());
    assertFalse(mp.ovenLight());
    assertFalse(mp.compressorOn());

    TwinValues hb = s.get("HighBay01");
    assertFalse(hb.cantileverForward() || hb.cantileverBackward() || hb.cantileverUp()
        || hb.cantileverDown() || hb.conveyorForward() || hb.conveyorBackward());
    assertEquals(0L, hb.bayHorizontal());
    assertEquals(0L, hb.bayHeight());

    // AC-1: state changed 2, 4, 2, 14, 2 and 4 times, in process order
    int[] transitions = new int[6];
    for (int i = 0; i < 6; i++) {
      transitions[i] = s.stateTransitions(MachineCatalog.machines().get(i));
    }
    assertEquals(Arrays.toString(new int[] {2, 4, 2, 14, 2, 4}), Arrays.toString(transitions));
  }

  @Test
  void malformedLineBetweenRecordedMessagesDoesNotMatter() throws IOException {
    List<ReplayMessage> rows = ReplayFile.read(RecordingPath.find());
    MessageProcessor clean = new MessageProcessor();
    MessageProcessor disturbed = new MessageProcessor();
    int n = 0;
    for (ReplayMessage r : rows) {
      clean.process(r.topic(), r.payload(), ARRIVAL);
      disturbed.process(r.topic(), r.payload(), ARRIVAL);
      if (++n % 500 == 0) {
        disturbed.process("PLC/Island 1/HighBay/HighBay01/x/y/highbayActUp", "{{ not json",
            ARRIVAL);
        disturbed.process("garbage", null, ARRIVAL);
      }
    }
    for (String m : MachineCatalog.machines()) {
      TwinValues a = clean.state().get(m);
      TwinValues b = disturbed.state().get(m);
      assertEquals(a.state(), b.state(), m);
      assertEquals(a.rotation(), b.rotation(), 0.0, m);
      assertEquals(a.stateTransitions(), b.stateTransitions(), m);
      assertEquals(a.gripperPosition(), b.gripperPosition(), m);
      assertEquals(a.colorPresent(), b.colorPresent(), m);
    }
  }
}
