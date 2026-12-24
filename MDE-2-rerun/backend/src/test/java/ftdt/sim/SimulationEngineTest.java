package ftdt.sim;

import ftdt.Colour;
import ftdt.MachineState;
import ftdt.ingest.MachineCatalog;
import org.junit.jupiter.api.Test;

import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Runs of the engine without pacing. */
class SimulationEngineTest {

  private static final List<Double> NORMAL = Collections.nCopies(6, 1.0);
  private static final String SORTING = "SortingLine01";

  private static long minutes(int minutes) {
    return minutes * 60_000L;
  }

  private static SimulationEngine engine(int durationMinutes, double interval) {
    return new SimulationEngine(minutes(durationMinutes), interval, NORMAL, new SharedRandom(7));
  }

  private static SimulationEngine finished(int durationMinutes, double interval) {
    SimulationEngine engine = engine(durationMinutes, interval);
    engine.advanceTo(minutes(durationMinutes));
    return engine;
  }

  private static List<Integer> processedSteps(SimulationEngine engine) {
    return MachineCatalog.machineNames().stream().map(engine::processedSteps).collect(Collectors.toList());
  }

  /** Everything a run can be asked about. */
  private static String describe(SimulationEngine engine) {
    StringBuilder text = new StringBuilder("t=" + engine.now());
    for (String machine : MachineCatalog.machineNames()) {
      text.append('\n').append(machine).append(' ').append(engine.stateName(machine))
          .append(' ').append(engine.energyWh(machine)).append(' ').append(engine.processedSteps(machine))
          .append(' ').append(engine.packageAt(machine).map(Package::id).orElse(-1L));
    }
    for (Package p : engine.packages()) {
      text.append('\n').append(p.id()).append(' ').append(p.colour()).append(' ').append(p.creationTime())
          .append(' ').append(p.completionTime()).append(' ').append(p.transfers());
    }
    return text.toString();
  }

  private static void assertWithin5Percent(double expected, double actual, String what) {
    assertEquals(expected, actual, expected * 0.05, what);
  }

  @Test
  void startsWithEveryMachineInItsInitialStateAndNoPackage() {
    SimulationEngine engine = engine(10, 1);

    for (MachineModel model : MachineModel.MACHINES) {
      assertEquals(model.initial().name(), engine.stateName(model.machine()));
      assertEquals(MachineState.IDLE, engine.state(model.machine()));
      assertTrue(engine.packageAt(model.machine()).isEmpty());
      assertEquals(0.0, engine.energyWh(model.machine()));
    }
    assertTrue(engine.packages().isEmpty());
  }

  @Test
  void sortsAPackageFor528Seconds() {
    SimulationEngine engine = engine(10, 5);
    engine.advanceTo(0);
    assertEquals("Running", engine.stateName(SORTING));
    assertEquals(MachineState.RUNNING, engine.state(SORTING));
    assertEquals(0L, engine.packageAt(SORTING).orElseThrow().id());

    engine.advanceTo(5279);
    assertEquals("Running", engine.stateName(SORTING));

    engine.advanceTo(5280);
    Colour colour = engine.packages().get(0).colour();
    assertTrue(engine.stateName(SORTING).equalsIgnoreCase("WaitingOutgoing" + colour.name()));
    assertEquals(MachineState.IDLE, engine.state(SORTING));
    assertEquals("P1toP2", engine.stateName("VacuumGripper02"));
  }

  @Test
  void aFasterMachineNeedsHalfTheTime() {
    List<Double> multipliers = List.of(2.0, 1.0, 1.0, 1.0, 1.0, 1.0);
    SimulationEngine engine = new SimulationEngine(minutes(10), 5, multipliers, new SharedRandom(1));

    engine.advanceTo(2639);
    assertEquals("Running", engine.stateName(SORTING));
    engine.advanceTo(2640);
    assertEquals(MachineState.IDLE, engine.state(SORTING));
  }

  @Test
  void acceptanceRunAc2() {
    SimulationEngine engine = finished(5, 5);

    assertEquals(1, engine.packages().size());
    assertEquals(1, engine.completedPackages());
    Package only = engine.packages().get(0);
    assertWithin5Percent(173.28, (only.completionTime().getAsLong() - only.creationTime()) / 1000.0, "lead time");
    assertEquals(6, only.transfers());
    double[] energy = {2.14, 2.88, 2.10, 3.17, 2.88, 3.71};
    for (int i = 0; i < energy.length; i++) {
      String machine = MachineCatalog.machineNames().get(i);
      assertWithin5Percent(energy[i], engine.energyWh(machine), machine);
    }
    assertWithin5Percent(16.88, engine.totalEnergyWh(), "total energy");
    assertEquals(List.of(1, 1, 1, 2, 1, 1), processedSteps(engine));
  }

  @Test
  void acceptanceRunAc3() {
    SimulationEngine engine = finished(10, 3);

    assertEquals(4, engine.packages().size());
    assertEquals(3, engine.completedPackages());
    assertWithin5Percent(39.78, engine.totalEnergyWh(), "total energy");
  }

  @Test
  void stoppedAfterFiveMinutesTheRunOfAc3MatchesAc7() {
    SimulationEngine engine = engine(10, 3);
    engine.advanceTo(minutes(5));
    engine.finish();

    assertEquals(2, engine.packages().size());
    assertEquals(1, engine.completedPackages());
    assertWithin5Percent(20.26, engine.totalEnergyWh(), "total energy");
  }

  @Test
  void aDueCreationWaitsForTheSortingLine() {
    SimulationEngine engine = engine(15, 1);
    int delayed = 0;
    long held = -1;
    // every duration at multiplier 1 is a multiple of 10 ms
    for (long time = 0; time < minutes(15); time += 10) {
      int count = engine.packages().size();
      engine.advanceTo(time);
      if (engine.packages().size() > count && count > 0) {
        long gap = time - engine.packages().get(count - 1).creationTime();
        assertTrue(gap >= 60_000, "created after " + gap + " ms");
        if (gap > 60_000) {
          // it was due earlier, so the previous package was still there a moment ago
          assertEquals(count - 1, held, "package " + count + " came late although the line was empty");
          delayed++;
        }
      }
      held = engine.packageAt(SORTING).map(Package::id).orElse(-1L);
    }
    assertTrue(delayed > 0, "no creation had to wait");
  }

  @Test
  void everyPackageInTheLineIsHeldByExactlyOneMachine() {
    SimulationEngine engine = engine(15, 1);
    for (long time = 0; time < minutes(15); time += 500) {
      engine.advanceTo(time);
      Set<Long> held = new HashSet<>();
      for (String machine : MachineCatalog.machineNames()) {
        engine.packageAt(machine).ifPresent(p -> assertTrue(held.add(p.id()), "held twice: " + p.id()));
      }
      assertEquals(engine.packages().stream().filter(p -> !p.isCompleted()).map(Package::id)
          .collect(Collectors.toSet()), held, "at " + time);
    }
    Map<Colour, Integer> colours = engine.packagesPerColour();
    assertEquals(engine.packages().size(), colours.values().stream().mapToInt(Integer::intValue).sum());
    assertEquals(Set.of(Colour.RED, Colour.BLUE, Colour.WHITE), colours.keySet());
  }

  @Test
  void nothingIsCreatedAtTheEndOfTheRun() {
    SimulationEngine engine = engine(5, 5);

    engine.advanceTo(minutes(60));

    assertTrue(engine.isEnded());
    assertEquals(minutes(5), engine.now());
    assertEquals(1, engine.packages().size());
  }

  @Test
  void nothingChangesAfterTheRunWasFinished() {
    SimulationEngine engine = engine(10, 1);
    engine.advanceTo(100_000);
    engine.finish();
    String before = describe(engine);

    engine.advanceTo(minutes(10));
    engine.advanceTo(0);
    engine.finish();

    assertEquals(before, describe(engine));
    assertTrue(engine.completedPackages() < engine.packages().size());
  }

  @Test
  void givesTheSameRunHoweverTimeIsAdvanced() {
    SimulationEngine atOnce = finished(10, 1);
    SimulationEngine inSteps = engine(10, 1);
    for (long time = 0; time < minutes(10); time += 7) {
      inSteps.advanceTo(time);
    }
    inSteps.advanceTo(minutes(10));

    assertEquals(describe(atOnce), describe(inSteps));
  }

  @Test
  void refusesToGoBackInTimeAndBadParameters() {
    SimulationEngine engine = engine(10, 1);
    engine.advanceTo(1000);

    assertThrows(IllegalArgumentException.class, () -> engine.advanceTo(999));
    assertThrows(IllegalArgumentException.class, () -> engine(0, 1));
    assertThrows(IllegalArgumentException.class, () -> engine(1, 0));
    assertThrows(IllegalArgumentException.class,
        () -> new SimulationEngine(1000, 1, List.of(1.0), new SharedRandom(1)));
    assertThrows(IllegalArgumentException.class,
        () -> new SimulationEngine(1000, 1, List.of(1.0, 1.0, 0.0, 1.0, 1.0, 1.0), new SharedRandom(1)));
    assertThrows(IllegalArgumentException.class, () -> engine.stateName("Oven01"));
  }
}
