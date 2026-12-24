package gui;

import umlp.jsweet.extension.annotation.Component;

@Component
public class SimulationParameterForm extends SimulationParameterFormTOP {

  @Override
  public String getDurationText(String days, String hours, String minutes) {
    return RunInput.durationText(days, hours, minutes);
  }

  @Override
  public String getRealDurationText(String days, String hours, String minutes, String speed) {
    return RunInput.realDurationText(days, hours, minutes, speed);
  }
}
