package ftdt.service;

import ftdt.sim.RunController;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/**
 * Drives the run controller: a tick every 50 ms advances an active run (SRS SIM-5), and at
 * start-up the status is reset so that a run interrupted by a crash does not look active. The
 * tick body catches and logs everything, so the next tick still takes place.
 */
@jsweet.lang.Erased
@Component
public class RunTicker {

  private static final Logger LOG = Logger.getLogger(RunTicker.class.getName());

  static final long TICK_MILLIS = 50L;

  @EventListener(ApplicationReadyEvent.class)
  public void onApplicationReady() {
    try {
      RunController.instance().reset();
    } catch (Exception e) {
      LOG.log(Level.SEVERE, "Resetting the run control failed", e);
    }
  }

  @Scheduled(fixedRate = TICK_MILLIS)
  public void tick() {
    try {
      RunController.instance().tick();
    } catch (Exception e) {
      LOG.log(Level.WARNING, "Advancing the simulation run failed", e);
    }
  }
}
