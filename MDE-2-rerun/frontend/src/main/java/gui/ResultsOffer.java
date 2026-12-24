package gui;

/**
 * Remembers, for as long as the application is open, the run it saw active until the user has
 * answered the offer to open its results (SIM-10). Pages come and go; this stays.
 */
public class ResultsOffer {

  private static long watchedRunId = 0;

  public static void watch(long runId) {
    watchedRunId = runId;
  }

  public static boolean isWatched(long runId) {
    return runId > 0 && watchedRunId == runId;
  }

  /** The offer was answered, or there is nothing to offer any more. */
  public static void forget() {
    watchedRunId = 0;
  }
}
