/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.Schedule;
import gui.logic.LocalNow;
import gui.logic.ScheduleLists;
import gui.logic.Ticker;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;

@Component()
public class ScheduleSideLists extends ScheduleSideListsTOP {

  /** How often "now" is looked at again, ms. */
  private static final int LOOK_AGAIN_MS = 30000;

  private Object timer;

  @Override
  public void init() {
    super.init();
    timer = Ticker.every(LOOK_AGAIN_MS, nothing -> setTicks(getTicks() + 1));
  }

  @Override
  public void destroy() {
    Ticker.stop(timer);
    super.destroy();
  }

  /** {@code yyyy-MM-ddTHH:mm:ss}; replaced in tests. */
  public String now() {
    return LocalNow.text();
  }

  @Override
  public List<Schedule> nextConfirmed(List<Schedule> schedules, Integer ticks) {
    return ScheduleLists.nextConfirmed(schedules, now());
  }

  @Override
  public List<Schedule> unconfirmed(List<Schedule> schedules) {
    return ScheduleLists.unconfirmed(schedules);
  }

  @Override
  public Boolean hasNoConfirmed(List<Schedule> schedules, Integer ticks) {
    return ScheduleLists.nextConfirmed(schedules, now()).isEmpty();
  }

  @Override
  public Boolean hasNoUnconfirmed(List<Schedule> schedules) {
    return ScheduleLists.unconfirmed(schedules).isEmpty();
  }
}
