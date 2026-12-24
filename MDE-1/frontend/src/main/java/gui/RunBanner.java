package gui;

import ftdt.SimulationService;
import java.util.function.Consumer;
import umlp.guiutil.Router;
import umlp.jsweet.extension.annotation.Component;

/**
 * The run banner on every page (SRS SIM-7): "run active" with the progress, or after a run ended a
 * message with a button to its results and, once per run, an offer to open them.
 */
@Component()
public class RunBanner extends RunBannerTOP {

  @Override
  public Boolean isBannerActive(SimulationService service) {
    return service != null && service.isRunActive();
  }

  @Override
  public Boolean isBannerEnded(SimulationService service) {
    return service != null && !service.isRunActive() && service.getLastEndedRunId() != 0L;
  }

  @Override
  public String activeInfo(SimulationService service) {
    if (service == null) {
      return "";
    }
    return "Run " + service.getActiveRunId() + " is active";
  }

  @Override
  public String endedInfo(SimulationService service) {
    if (service == null) {
      return "";
    }
    String text = "Run " + service.getLastEndedRunId() + " ended";
    String message = service.getStatusMessage();
    if (message != null && message.length() > 0) {
      text = text + ": " + message;
    }
    return text;
  }

  /** Whether this banner has seen a run active; a run that ended earlier is not offered. */
  private boolean seenActive;

  /**
   * The offer to open the results when a run that was seen active has ended (SIM-10), once per
   * run: closing or using the dialog remembers the run.
   */
  @Override
  public Boolean offerOpen(SimulationService service, Long dismissed) {
    if (service == null) {
      return Boolean.FALSE;
    }
    if (service.isRunActive()) {
      seenActive = true;
      return Boolean.FALSE;
    }
    long ended = service.getLastEndedRunId();
    long dismissedId = dismissed == null ? 0L : dismissed;
    return seenActive && ended != 0L && ended != dismissedId;
  }

  @Override
  public Consumer<Void> dismissOffer(SimulationService service) {
    return v -> setDismissedRunId(service.getLastEndedRunId());
  }

  /** The route of the run view of the last ended run. */
  public String resultsRoute(SimulationService service) {
    return "/gui/RunView/" + (service == null ? 0L : service.getLastEndedRunId());
  }

  /** The button of the banner opens the results of the ended run. */
  @Override
  public Consumer<Void> openEndedResults(SimulationService service) {
    return v -> Router.navigate("gui", "RunView", "" + service.getLastEndedRunId());
  }

  /** The button of the offer opens the results and counts the offer as used. */
  @Override
  public Consumer<Void> openOfferedResults(SimulationService service) {
    return v -> {
      setDismissedRunId(service.getLastEndedRunId());
      Router.navigate("gui", "RunView", "" + service.getLastEndedRunId());
    };
  }
}
