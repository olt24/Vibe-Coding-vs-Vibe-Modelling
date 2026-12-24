package ftdt.service;

import ftdt.opt.OptimizationStore;
import ftdt.opt.RunIndex;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

/**
 * Prepares the optimization at start-up (SRS OPT-3): the run index is loaded from the stored
 * runs and the requests left over from a former run of the application are deleted.
 */
@jsweet.lang.Erased
@Component
public class OptimizationStartup {

  private static final Logger LOG = Logger.getLogger(OptimizationStartup.class.getName());

  @EventListener(ApplicationReadyEvent.class)
  public void onApplicationReady() {
    try {
      OptimizationStore.loadIndex(RunIndex.instance());
    } catch (Exception e) {
      LOG.log(Level.SEVERE, "Loading the run index failed", e);
    }
    try {
      OptimizationStore.deleteAll();
    } catch (Exception e) {
      LOG.log(Level.SEVERE, "Deleting leftover optimization requests failed", e);
    }
  }
}
