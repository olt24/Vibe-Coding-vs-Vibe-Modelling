/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import gui.logic.RunDetailsText;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class SlotResultView extends SlotResultViewTOP {

  @Override
  public String processed(Integer done, Integer red, Integer blue) {
    return RunDetailsText.processed(done, red + blue);
  }

  @Override
  public String number(Integer value) {
    return "" + value;
  }

  @Override
  public String milliseconds(Long time) {
    return RunDetailsText.milliseconds(time);
  }

  @Override
  public String seconds(Integer time) {
    return RunDetailsText.seconds(time);
  }

  @Override
  public String wattHours(Integer energy) {
    return RunDetailsText.wattHours(energy);
  }

  @Override
  public String throughput(Double perHour) {
    return RunDetailsText.throughput(perHour);
  }
}
