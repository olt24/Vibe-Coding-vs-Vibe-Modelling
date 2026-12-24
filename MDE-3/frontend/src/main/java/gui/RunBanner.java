package gui;

import ftdt.SimulationService;
import java.util.function.Consumer;
import umlp.jsweet.extension.annotation.Component;

/**
 * The run banner that every page shows (SRS SIM-7): an active run with its progress, or the
 * message that a run has ended. Everything is read from the synchronised SimulationService
 * singleton; dismissing the ended message is page-local state.
 */
@Component
public class RunBanner extends RunBannerTOP {

  /** Whether the results page exists; the page of step 18 does (SIM-10). */
  private static final boolean RESULTS_PAGE_AVAILABLE = true;

  /** The run this banner saw while it was active; only such a run opens the dialog when it ends. */
  private long seenActiveRunId;

  /** The route navigated to last. */
  private String lastRoute = "";

  /** The last ended run whose dialog was closed. */
  private long dismissedDialogRunId;

  private long activeRunId() {
    SimulationService s = getSimulationService();
    Long v = s == null ? null : s.getActiveRunId();
    return v == null ? 0 : v;
  }

  private long lastEndedRunId() {
    SimulationService s = getSimulationService();
    Long v = s == null ? null : s.getLastEndedRunId();
    return v == null ? 0 : v;
  }

  public Boolean isActive() {
    SimulationService s = getSimulationService();
    if (s == null) {
      return false;
    }
    Boolean active = s.isRunActive();
    if (active != null && active) {
      seenActiveRunId = activeRunId(); // a plain field, so no change detection is involved
      return true;
    }
    return false;
  }

  /** "Run 7 is active." */
  public String getActiveText() {
    return "Run " + activeRunId() + " is active.";
  }

  /** The ended message shows when no run is active, one has ended and it was not dismissed. */
  public Boolean isEndedMessageShown() {
    long ended = lastEndedRunId();
    return !isActive() && ended != 0 && ended != getDismissedRunId();
  }

  /** "Run 7 has ended." */
  public String getEndedText() {
    return "Run " + lastEndedRunId() + " has ended.";
  }

  /** Whether the results page exists, so that the "Open results" button is shown. */
  public Boolean isOpenResultsAvailable() {
    return RESULTS_PAGE_AVAILABLE;
  }

  /** The route of the results of the last ended run, e.g. "/gui/RunView/7". */
  public String getResultsRoute() {
    return RunProgressRules.resultsRoute(lastEndedRunId());
  }

  // ---------------------------------------------------------------- the one-time dialog (SIM-10)

  /**
   * The dialog is open when no run is active, a run that this banner saw active has ended, and the
   * dialog of that run was not closed yet. A page opened after the end does not show it.
   */
  @Override
  public Boolean isResultsDialogOpen() {
    long ended = lastEndedRunId();
    return !isActive() && ended != 0 && ended == seenActiveRunId
        && ended != dismissedDialogRunId;
  }

  /** Closing the dialog (also by its own close button) records that this run was offered. */
  @Override
  public void setResultsDialogOpen(Boolean open) {
    if (open != null && !open) {
      dismissedDialogRunId = lastEndedRunId();
    }
    super.setResultsDialogOpen(open);
  }

  /** "Run 7 has ended. Do you want to open its results?" */
  public String getDialogText() {
    return "Run " + lastEndedRunId() + " has ended. Do you want to open its results?";
  }

  /** Click handler of "Open results" in the banner: opens the results page of the ended run. */
  public Consumer<Void> openResults() {
    return v -> {
      navigateTo(getResultsRoute());
    };
  }

  /** Click handler of "Open results" in the dialog: closes the dialog and opens the results. */
  public Consumer<Void> openResultsFromDialog() {
    return v -> {
      String route = getResultsRoute();
      setResultsDialogOpen(false);
      navigateTo(route);
    };
  }

  /**
   * Navigates to a route of the app. The generated component has an Angular router that Java code
   * cannot reach, so the browser version is native TypeScript; on the JVM the route is only kept.
   */
  @jsweet.lang.Replace("this._router.navigate([route]);")
  public void navigateTo(String route) {
    lastRoute = route;
  }

  /** The route navigated to last (for the JVM tests). */
  public String getLastRoute() {
    return lastRoute;
  }

  /** Click handler of the dialog's buttons: the dialog is closed (and not shown again). */
  public Consumer<Void> closeDialog() {
    return v -> {
      setResultsDialogOpen(false);
    };
  }

  /** Click handler of "Dismiss": hides the ended message of the last ended run. */
  public Consumer<Void> dismiss() {
    return v -> {
      setDismissedRunId(lastEndedRunId());
    };
  }
}
