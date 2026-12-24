/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.Simulation;
import dtps.commands.StartSimulation;
import gui.logic.RunForm;
import gui.logic.UiConstants;
import mc.fenix.input.gemdropdowninputtypes.Option;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

@Component()
public class NewRunForm extends NewRunFormTOP {

  private List<Option> speeds;
  private List<Option> modes;
  private List<Option> orders;

  /** The default name set last; while the name field still holds it, it follows the runs. */
  private String proposed;

  @Override
  public void init() {
    super.init();
    followRuns();
  }

  /** The runs arrive after the form has been set up, and again whenever there are more of them. */
  @Override
  public void setSimulations(List<Simulation> simulations) {
    super.setSimulations(simulations);
    followRuns();
  }

  private void followRuns() {
    String last = proposed == null ? "" : proposed;
    String name = getSimulationName();
    if (name != null && name.equals(last)) {
      propose(runCount());
    }
  }

  private void propose(int numberOfRuns) {
    proposed = RunForm.defaultName(numberOfRuns);
    setSimulationName(proposed);
  }

  @Override
  public List<Option> speedOptions() {
    if (speeds == null) {
      speeds = new ArrayList<>();
      for (int i = 0; i < UiConstants.SPEED_PRESETS.length; i++) {
        String speed = "" + UiConstants.SPEED_PRESETS[i];
        speeds.add(new Option(speed, speed));
      }
    }
    return speeds;
  }

  @Override
  public List<Option> modeOptions() {
    if (modes == null) {
      modes = new ArrayList<>();
      modes.add(new Option(RunForm.PARTIAL, "partial"));
      modes.add(new Option(RunForm.FULL, "full"));
    }
    return modes;
  }

  @Override
  public List<Option> orderOptions() {
    if (orders == null) {
      orders = new ArrayList<>();
      orders.add(new Option("COLOR_SORTED", "COLOR_SORTED"));
      orders.add(new Option("RANDOM", "RANDOM"));
    }
    return orders;
  }

  @Override
  public Boolean isPartial(String mode) {
    return RunForm.PARTIAL.equals(mode);
  }

  @Override
  public Boolean hasProblem(String problem) {
    return problem != null && problem.length() > 0;
  }

  @Override
  public Consumer<Void> startRun() {
    return event -> start();
  }

  /** Starts the configured run, or says what keeps it from starting. */
  private void start() {
    boolean partial = isPartial(getMode());
    String keys = RunForm.machineKeys(isSortingLineChosen(), isVacuumGripper1Chosen(), isConveyorBeltChosen(), isVacuumGripper2Chosen(), isMultiProcessingChosen(), isHighBayChosen());
    String found = RunForm.problem(getSimulationName(), getSpeed(), partial, keys, getErrorChance(),
        getNonRecoverableShare(), getRetries(), getRecoveryTime(), getRedCount(), getBlueCount(), getSeed());
    setProblem(found);
    if (found.length() > 0) {
      return;
    }
    int runsBefore = runCount();
    CommandManager.executeCommand(new StartSimulation(getSimulationName(), RunForm.wholeNumber(getSpeed()),
        !partial, partial ? keys : "", RunForm.wholeNumber(getErrorChance()),
        RunForm.wholeNumber(getNonRecoverableShare()), RunForm.wholeNumber(getRetries()),
        RunForm.wholeNumber(getRecoveryTime()), RunForm.wholeNumber(getRedCount()),
        RunForm.wholeNumber(getBlueCount()), getPackageOrder(), RunForm.wholeNumber(getSeed()), isVerboseLog()));
    propose(runsBefore + 1);
  }

  private int runCount() {
    return getSimulations() == null ? 0 : getSimulations().size();
  }
}
