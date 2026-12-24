package gui;

import ftdt.SimulationService;
import java.util.List;
import umlp.jsweet.extension.annotation.Component;

/**
 * The progress block of an active run (SRS SIM-7). Every value is read from the synchronised
 * SimulationService singleton on each call, and the bar list is built fresh each time, never
 * mutated in place.
 */
@Component
public class RunProgress extends RunProgressTOP {

  private long elapsed() {
    SimulationService s = getSimulationService();
    Long v = s == null ? null : s.getElapsedSimSeconds();
    return v == null ? 0 : v;
  }

  private long total() {
    SimulationService s = getSimulationService();
    Long v = s == null ? null : s.getTotalSimSeconds();
    return v == null ? 0 : v;
  }

  private int number(Integer value) {
    return value == null ? 0 : value;
  }

  /** The percentage done, rounded down. */
  public long getPercent() {
    return RunProgressRules.percent(elapsed(), total());
  }

  /** "Simulated time: 5 min 0 s of 10 min 0 s". */
  public String getTimeText() {
    return "Simulated time: " + RunProgressRules.minutesAndSeconds(elapsed()) + " of "
        + RunProgressRules.minutesAndSeconds(total());
  }

  /** "Done: 50 %". */
  public String getPercentText() {
    return "Done: " + getPercent() + " %";
  }

  /** "Packages: 24 expected, 12 generated, 10 completed". */
  public String getPackagesText() {
    SimulationService s = getSimulationService();
    if (s == null) {
      return "Packages: 0 expected, 0 generated, 0 completed";
    }
    return "Packages: " + number(s.getExpectedPackages()) + " expected, "
        + number(s.getGeneratedPackages()) + " generated, "
        + number(s.getCompletedPackages()) + " completed";
  }

  /** "Overheating events: 2". */
  public String getOverheatingText() {
    SimulationService s = getSimulationService();
    return "Overheating events: " + (s == null ? 0 : number(s.getOverheatingEvents()));
  }

  /** The bar: a fresh list of "on" and "off" markers, the filled ones first. */
  public List<String> getBarSegments() {
    return RunProgressRules.segments(getPercent());
  }

  public Boolean isFilled(String segment) {
    return RunProgressRules.FILLED.equals(segment);
  }
}
