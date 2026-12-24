package gui;

import java.util.ArrayList;
import java.util.List;
import mc.fenix.input.gemtextinputtypes.GemTextInputValidity;
import mc.fenix.input.gemtextinputtypes.GemTextInputValidityBuilder;
import umlp.jsweet.extension.annotation.Component;

/**
 * The form for the parameters of a simulation run (SRS Table 3.2). It only shows and edits the
 * values its parent passes in; the page keeps them and reads them for Start. Each input gets a
 * message from {@link SimulationFormLogic}, and the durations are shown on every change.
 */
@Component()
public class SimulationParameterForm extends SimulationParameterFormTOP {

  private GemTextInputValidity validity(String message) {
    if (message == null) {
      return new GemTextInputValidityBuilder().status("Unchecked").message("");
    }
    return new GemTextInputValidityBuilder().status("Error").message(message);
  }

  @Override
  public GemTextInputValidity daysValidity(String entry) {
    return validity(SimulationFormLogic.daysMessage(entry));
  }

  @Override
  public GemTextInputValidity hoursValidity(String entry) {
    return validity(SimulationFormLogic.hoursMessage(entry));
  }

  @Override
  public GemTextInputValidity minutesValidity(String entry) {
    return validity(SimulationFormLogic.minutesMessage(entry));
  }

  @Override
  public GemTextInputValidity speedValidity(String entry) {
    return validity(SimulationFormLogic.speedMessage(entry));
  }

  @Override
  public GemTextInputValidity intervalValidity(String entry) {
    return validity(SimulationFormLogic.intervalMessage(entry));
  }

  @Override
  public GemTextInputValidity sortingLine01Validity(String entry) {
    return validity(SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES[0], entry));
  }

  @Override
  public GemTextInputValidity vacuumGripper02Validity(String entry) {
    return validity(SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES[1], entry));
  }

  @Override
  public GemTextInputValidity conveyorBelt01Validity(String entry) {
    return validity(SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES[2], entry));
  }

  @Override
  public GemTextInputValidity vacuumGripper01Validity(String entry) {
    return validity(SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES[3], entry));
  }

  @Override
  public GemTextInputValidity multiProcessing01Validity(String entry) {
    return validity(SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES[4], entry));
  }

  @Override
  public GemTextInputValidity highBay01Validity(String entry) {
    return validity(SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES[5], entry));
  }

  /** The first invalid field with its range, shown as text because the input only has a tooltip. */
  @Override
  public String problemInfo(String days, String hours, String minutes, String speed,
      String interval, String m1, String m2, String m3, String m4, String m5, String m6) {
    List<String> multipliers = new ArrayList<String>();
    multipliers.add(m1);
    multipliers.add(m2);
    multipliers.add(m3);
    multipliers.add(m4);
    multipliers.add(m5);
    multipliers.add(m6);
    return SimulationFormLogic.firstProblem(days, hours, minutes, speed, interval, multipliers);
  }

  /** The simulated and the real duration, or the reason why they cannot be shown. */
  @Override
  public String durationInfo(String days, String hours, String minutes, String speed) {
    return SimulationFormLogic.durationText(days, hours, minutes, speed);
  }
}
