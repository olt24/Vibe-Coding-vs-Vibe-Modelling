/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import gui.logic.RunEstimate;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class RunEstimateView extends RunEstimateViewTOP {

  @Override
  public Boolean hasEstimate(String mode, Boolean sortingLine, Boolean vacuumGripper1, Boolean conveyorBelt,
      Boolean vacuumGripper2, Boolean multiProcessing, Boolean highBay, String speed, String order,
      String errorChance, String recoveryTime, String red, String blue) {
    return RunEstimate.text(RunEstimate.plantMs(mode, sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2,
        multiProcessing, highBay, order, errorChance, recoveryTime, red, blue), speed).length() > 0;
  }

  @Override
  public String estimate(String mode, Boolean sortingLine, Boolean vacuumGripper1, Boolean conveyorBelt,
      Boolean vacuumGripper2, Boolean multiProcessing, Boolean highBay, String speed, String order,
      String errorChance, String recoveryTime, String red, String blue) {
    return RunEstimate.text(RunEstimate.plantMs(mode, sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2,
        multiProcessing, highBay, order, errorChance, recoveryTime, red, blue), speed);
  }

  @Override
  public Boolean isLongRun(String mode, Boolean sortingLine, Boolean vacuumGripper1, Boolean conveyorBelt,
      Boolean vacuumGripper2, Boolean multiProcessing, Boolean highBay, String speed, String order,
      String errorChance, String recoveryTime, String red, String blue) {
    return RunEstimate.isLong(RunEstimate.plantMs(mode, sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2,
        multiProcessing, highBay, order, errorChance, recoveryTime, red, blue), speed);
  }
}
