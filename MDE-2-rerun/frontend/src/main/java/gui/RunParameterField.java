package gui;

import umlp.jsweet.extension.annotation.Component;

@Component
public class RunParameterField extends RunParameterFieldTOP {

  @Override
  public Boolean isOutsideRange(String kind, String entry) {
    return !RunInput.isValid(kind, entry);
  }

  @Override
  public String getRangeText(String kind) {
    return RunInput.range(kind);
  }
}
