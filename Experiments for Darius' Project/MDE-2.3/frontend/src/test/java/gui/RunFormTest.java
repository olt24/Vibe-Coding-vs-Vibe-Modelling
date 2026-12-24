package gui;

import dtps.simulation.SlotType;
import gui.logic.RunForm;
import org.junit.jupiter.api.Test;

import java.util.Arrays;
import java.util.List;
import java.util.function.Consumer;

import static org.junit.jupiter.api.Assertions.assertEquals;

class RunFormTest {

  /** A form with the defaults that passes the checks. */
  private static RunForm valid() {
    RunForm form = new RunForm();
    form.name = "Simulation 1";
    form.selectedKeys = List.of("sortingLine");
    return form;
  }

  private static String problemAfter(Consumer<RunForm> change) {
    RunForm form = valid();
    change.accept(form);
    return form.problem();
  }

  @Test
  void startsFromTheDefaultsOfTable33() {
    RunForm form = new RunForm();

    assertEquals(List.of("1", "partial", "0", "0", "2", "10", "1", "1", "COLOR_SORTED", "0"),
        List.of(form.speed, form.mode, form.errorChance, form.nonRecoverableShare, form.retries, form.recoveryTime,
            form.redCount, form.blueCount, form.packageOrder, form.seed));
    assertEquals(List.of(), form.selectedKeys);
    assertEquals("Simulation 1", RunForm.defaultName(0));
    assertEquals("Simulation 3", RunForm.defaultName(2));
  }

  @Test
  void offersThePresetSpeedsAndTheSlotKeysOfTheEngine() {
    assertEquals(List.of("1", "2", "5", "10", "20", "50", "100", "200", "500", "1000", "2000", "5000", "10000"),
        RunForm.speedPresets());
    assertEquals(Arrays.stream(SlotType.values()).map(SlotType::slotKey).toList(), RunForm.slotKeys());
  }

  @Test
  void namesEachOfTheFourRefusals() {
    assertEquals("", valid().problem());
    assertEquals("The name is blank", problemAfter(f -> f.name = "  "));
    assertEquals("The name is blank", problemAfter(f -> f.name = null));
    assertEquals("There is no workpiece", problemAfter(f -> {
      f.redCount = "0";
      f.blueCount = "0";
    }));
    assertEquals("The error chance is above 100 %", problemAfter(f -> f.errorChance = "101"));
    assertEquals("The error chance is above 100 %", problemAfter(f -> f.errorChance = "99999999999999999999"));
    assertEquals("No machine is selected for the partial run", problemAfter(f -> f.selectedKeys = List.of()));
  }

  @Test
  void namesTheFieldOfAValueOutsideItsRange() {
    String upTo = " must be a whole number from 0 to 2147483647";
    assertEquals("Error chance must be a whole number from 0 to 100", problemAfter(f -> f.errorChance = "-1"));
    assertEquals("Error chance must be a whole number from 0 to 100", problemAfter(f -> f.errorChance = ""));
    assertEquals("Non-recoverable share must be a whole number from 0 to 100",
        problemAfter(f -> f.nonRecoverableShare = "101"));
    assertEquals("Retries per workpiece" + upTo, problemAfter(f -> f.retries = "two"));
    assertEquals("Recovery time" + upTo, problemAfter(f -> f.recoveryTime = "1.5"));
    assertEquals("Red workpieces must be a whole number from 0 to 100000", problemAfter(f -> f.redCount = null));
    assertEquals("Blue workpieces must be a whole number from 0 to 100000", problemAfter(f -> f.blueCount = "1e3"));
    assertEquals("Blue workpieces must be a whole number from 0 to 100000",
        problemAfter(f -> f.blueCount = "100001"));
    assertEquals("Seed" + upTo, problemAfter(f -> f.seed = "2147483648"));
    assertEquals("Speed must be one of the offered values", problemAfter(f -> f.speed = "3"));
    assertEquals("", problemAfter(f -> {
      f.seed = "2147483647";
      f.errorChance = " 100 ";
    }));
    assertEquals(2147483647, RunForm.intValue("2147483647"));
  }

  @Test
  void listsTheMachineKeysInLineOrderOnlyForAPartialRun() {
    RunForm form = valid();
    form.selectedKeys = List.of("highBay", "sortingLine");
    assertEquals("sortingLine,highBay", form.machineKeys());

    form.mode = RunForm.FULL_RUN;
    assertEquals("", form.machineKeys());
    form.selectedKeys = List.of();
    assertEquals("", form.problem());
  }
}
