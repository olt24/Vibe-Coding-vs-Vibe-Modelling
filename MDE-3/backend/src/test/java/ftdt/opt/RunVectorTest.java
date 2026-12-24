package ftdt.opt;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The vector of a run: process order against vector order, T in hours. */
class RunVectorTest {

  // process order: SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01,
  // MultiProcessing01, HighBay01
  private static final List<Double> PROCESS = Arrays.asList(1.0, 2.0, 3.0, 4.0, 5.0, 6.0);

  @Test
  void theVectorOrderIsSortingConveyorGripper01Gripper02MultiHighBay() {
    RunVector v = RunVector.fromProcessOrder(0, 2, 30, 20, 1.5, PROCESS);
    assertEquals(1.0, v.m(0)); // SortingLine01
    assertEquals(3.0, v.m(1)); // ConveyorBelt01
    assertEquals(4.0, v.m(2)); // VacuumGripper01
    assertEquals(2.0, v.m(3)); // VacuumGripper02
    assertEquals(5.0, v.m(4)); // MultiProcessing01
    assertEquals(6.0, v.m(5)); // HighBay01
  }

  @Test
  void theDistanceVectorStartsWithGAndTheProcessOrderIsRestored() {
    RunVector v = RunVector.fromProcessOrder(0, 2, 30, 20, 1.5, PROCESS);
    assertArrayEquals(new double[] {1.5, 1.0, 3.0, 4.0, 2.0, 5.0, 6.0}, v.distanceVector(), 0.0);
    assertEquals(PROCESS, v.multipliersInProcessOrder());
  }

  @Test
  void theListsAreNewAtEveryCall() {
    RunVector v = RunVector.fromProcessOrder(0, 2, 30, 20, 1.5, PROCESS);
    assertNotSame(v.multipliersInProcessOrder(), v.multipliersInProcessOrder());
    assertNotSame(v.distanceVector(), v.distanceVector());
  }

  @Test
  void tIsConvertedToHours() {
    assertEquals(26.5, RunVector.fromProcessOrder(1, 2, 30, 1, 1.0, PROCESS).tHours(), 1e-12);
    assertEquals(2.5, RunVector.fromProcessOrder(0, 2, 30, 1, 1.0, PROCESS).tHours(), 1e-12);
  }

  @Test
  void sixMultipliersAreRequired() {
    assertThrows(IllegalArgumentException.class,
        () -> new RunVector(0, 0, 10, 1, 1.0, new double[] {1.0}));
  }
}
