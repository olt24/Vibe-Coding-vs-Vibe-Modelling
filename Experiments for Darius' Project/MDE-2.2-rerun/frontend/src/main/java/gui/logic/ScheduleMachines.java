/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/** The machines schedules can name, by schedule key (Table 1.2). JSweet-safe. */
public class ScheduleMachines {

  public static final String[] KEYS = {"sortingLine", "vacuumGripper1", "conveyorBelt", "vacuumGripper2",
      "multiProcessing", "highBay"};

  private static final String[] NAMES = {"SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1",
      "VacuumGripper #2", "MultiProcessingwithOven #1", "HighBay #1"};

  public static boolean isKey(String key) {
    for (int i = 0; i < KEYS.length; i++) {
      if (KEYS[i].equals(key)) {
        return true;
      }
    }
    return false;
  }

  public static String displayName(String key) {
    for (int i = 0; i < KEYS.length; i++) {
      if (KEYS[i].equals(key)) {
        return NAMES[i];
      }
    }
    return key;
  }
}
