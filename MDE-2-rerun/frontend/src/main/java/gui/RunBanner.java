package gui;

import ftdt.SimulationService;
import umlp.guiutil.Router;
import umlp.jsweet.extension.annotation.Component;

import java.util.function.Consumer;

@Component
public class RunBanner extends RunBannerTOP {

  @Override
  public Boolean isRunActive() {
    return activeOf(SimulationServiceAccess.service());
  }

  @Override
  public Boolean hasEndedRun() {
    return endedOf(SimulationServiceAccess.service());
  }

  @Override
  public String getEndedText() {
    return endedTextOf(SimulationServiceAccess.service());
  }

  /* Methods of their own with the service as parameter, so that the banner observes it. */
  public boolean activeOf(SimulationService service) {
    return service.isRunActive();
  }

  public boolean endedOf(SimulationService service) {
    return !service.isRunActive() && service.getLastEndedRunId() > 0;
  }

  public String endedTextOf(SimulationService service) {
    return "Run " + service.getLastEndedRunId() + " has ended.";
  }

  @Override
  public Consumer<Void> openResults() {
    return unused -> showResults();
  }

  /** Whether to offer the results of the run that has just ended (SIM-10). */
  @Override
  public Boolean isResultsOffered(Integer answers) {
    return offeredOf(SimulationServiceAccess.service());
  }

  /* Notes the run that is seen active, to offer it once it has ended. */
  public boolean offeredOf(SimulationService service) {
    if (service.isRunActive()) {
      ResultsOffer.watch(service.getActiveRunId());
      return false;
    }
    return ResultsOffer.isWatched(service.getLastEndedRunId());
  }

  @Override
  public String getOfferText() {
    return endedTextOf(SimulationServiceAccess.service()) + " Open its results?";
  }

  @Override
  public Consumer<Void> acceptOffer() {
    return unused -> {
      answered();
      showResults();
    };
  }

  @Override
  public Consumer<Void> declineOffer() {
    return unused -> answered();
  }

  private void answered() {
    ResultsOffer.forget();
    // the offer is looked at again
    setAnswers(getAnswers() + 1);
  }

  private void showResults() {
    long runId = SimulationServiceAccess.service().getLastEndedRunId();
    RunNavigation.lastOpened = runId;
    Router.navigate("gui", "RunView", String.valueOf(runId));
  }
}
