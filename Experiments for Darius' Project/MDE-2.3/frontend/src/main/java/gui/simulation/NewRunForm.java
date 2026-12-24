package gui.simulation;

import gui.logic.RunEstimate;
import gui.logic.RunForm;
import mc.fenix.input.gemdropdowninputtypes.Option;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

@Component
public class NewRunForm extends NewRunFormTOP {

  /** Proposes a name once the runs are loaded. */
  @Override
  public void init() {
    super.init();
    setRunName(RunForm.defaultName(getSimulations().size()));
  }

  @Override
  public List<Option> getSpeedOptions() {
    return options(RunForm.speedPresets());
  }

  @Override
  public List<Option> getOrderOptions() {
    List<String> orders = new ArrayList<>();
    orders.add(RunForm.COLOR_SORTED);
    orders.add(RunForm.RANDOM);
    return options(orders);
  }

  @Override
  public Boolean isPartial(String mode) {
    return !RunForm.FULL_RUN.equals(mode);
  }

  @Override
  public Boolean hasMessage(String formMessage) {
    return formMessage != null && !formMessage.isEmpty();
  }

  // The view hands every field the estimate depends on to these methods, so that it follows the input.

  @Override
  public Boolean hasEstimate(String speed, String mode, Boolean useSortingLine, Boolean useGripper1,
      Boolean useConveyorBelt, Boolean useGripper2, Boolean useMultiProcessing, Boolean useHighBay,
      String errorChance, String recoveryTime, String redCount, String blueCount, String packageOrder) {
    return estimate(speed, mode, useSortingLine, useGripper1, useConveyorBelt, useGripper2,
        useMultiProcessing, useHighBay, errorChance, recoveryTime, redCount, blueCount, packageOrder) != null;
  }

  @Override
  public String getEstimateText(String speed, String mode, Boolean useSortingLine, Boolean useGripper1,
      Boolean useConveyorBelt, Boolean useGripper2, Boolean useMultiProcessing, Boolean useHighBay,
      String errorChance, String recoveryTime, String redCount, String blueCount, String packageOrder) {
    RunEstimate estimate = estimate(speed, mode, useSortingLine, useGripper1, useConveyorBelt, useGripper2,
        useMultiProcessing, useHighBay, errorChance, recoveryTime, redCount, blueCount, packageOrder);
    return estimate == null ? "" : estimate.text();
  }

  @Override
  public Boolean isLongRun(String speed, String mode, Boolean useSortingLine, Boolean useGripper1,
      Boolean useConveyorBelt, Boolean useGripper2, Boolean useMultiProcessing, Boolean useHighBay,
      String errorChance, String recoveryTime, String redCount, String blueCount, String packageOrder) {
    RunEstimate estimate = estimate(speed, mode, useSortingLine, useGripper1, useConveyorBelt, useGripper2,
        useMultiProcessing, useHighBay, errorChance, recoveryTime, redCount, blueCount, packageOrder);
    return estimate != null && estimate.isLong();
  }

  private RunEstimate estimate(String speed, String mode, Boolean useSortingLine, Boolean useGripper1,
      Boolean useConveyorBelt, Boolean useGripper2, Boolean useMultiProcessing, Boolean useHighBay,
      String errorChance, String recoveryTime, String redCount, String blueCount, String packageOrder) {
    RunForm form = new RunForm();
    form.speed = speed;
    form.mode = mode;
    form.selectedKeys = keysOf(useSortingLine, useGripper1, useConveyorBelt, useGripper2, useMultiProcessing,
        useHighBay);
    form.errorChance = errorChance;
    form.recoveryTime = recoveryTime;
    form.redCount = redCount;
    form.blueCount = blueCount;
    form.packageOrder = packageOrder;
    return RunEstimate.of(form);
  }

  /** Starts a run from the values of the form, or says why none can be created. */
  @Override
  public Consumer<Void> start() {
    return event -> {
      RunForm form = values();
      String problem = form.problem();
      setFormMessage(problem);
      if (problem.isEmpty()) {
        int runsBefore = getSimulations().size();
        CommandManager.executeCommand(form.startCommand());
        setRunName(RunForm.defaultName(runsBefore + 1));
      }
    };
  }

  private RunForm values() {
    RunForm form = new RunForm();
    form.name = getRunName();
    form.speed = getSpeed();
    form.mode = getMode();
    form.selectedKeys = selectedKeys();
    form.errorChance = getErrorChance();
    form.nonRecoverableShare = getNonRecoverableShare();
    form.retries = getRetries();
    form.recoveryTime = getRecoveryTime();
    form.redCount = getRedCount();
    form.blueCount = getBlueCount();
    form.packageOrder = getPackageOrder();
    form.seed = getSeed();
    form.verboseLog = isChecked(isVerboseLog());
    return form;
  }

  private List<String> selectedKeys() {
    return keysOf(isUseSortingLine(), isUseGripper1(), isUseConveyorBelt(), isUseGripper2(), isUseMultiProcessing(),
        isUseHighBay());
  }

  /** The keys of the slots whose boxes are checked, given in line order. */
  private List<String> keysOf(Boolean sortingLine, Boolean gripper1, Boolean conveyorBelt, Boolean gripper2,
                              Boolean multiProcessing, Boolean highBay) {
    List<Boolean> checked = new ArrayList<>();
    checked.add(isChecked(sortingLine));
    checked.add(isChecked(gripper1));
    checked.add(isChecked(conveyorBelt));
    checked.add(isChecked(gripper2));
    checked.add(isChecked(multiProcessing));
    checked.add(isChecked(highBay));
    List<String> keys = new ArrayList<>();
    for (int i = 0; i < checked.size(); i++) {
      if (checked.get(i)) {
        keys.add(RunForm.slotKeys().get(i));
      }
    }
    return keys;
  }

  private boolean isChecked(Boolean value) {
    return value != null && value;
  }

  private List<Option> options(List<String> values) {
    List<Option> options = new ArrayList<>();
    for (String value : values) {
      options.add(new Option(value, value));
    }
    return options;
  }
}
