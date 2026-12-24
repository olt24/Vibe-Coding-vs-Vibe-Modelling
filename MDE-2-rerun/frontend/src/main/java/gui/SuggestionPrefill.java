package gui;

import java.util.ArrayList;
import java.util.List;

/**
 * Carries suggested run parameters from the view of a run to the simulation page, which takes them
 * over once (OPT-5). The values travel, not the suggestion: that is discarded with its request when
 * the view is left.
 */
public class SuggestionPrefill {

  /** The entries in the order of the simulation page, or empty if there is nothing to take over. */
  private static List<String> values = new ArrayList<>();

  /**
   * @param entries simulationDays, simulationHours, simulationMinutes, speedMultiplier,
   *                packageGenerationInterval and the six multipliers in process order
   */
  public static void offer(List<String> entries) {
    values = entries;
  }

  public static boolean isOffered() {
    return values.size() > 0;
  }

  /** The offered entries, which are then forgotten. */
  public static List<String> take() {
    List<String> taken = values;
    values = new ArrayList<>();
    return taken;
  }
}
