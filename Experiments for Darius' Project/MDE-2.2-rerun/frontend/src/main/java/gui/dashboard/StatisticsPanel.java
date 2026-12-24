/* (c) https://github.com/MontiCore/monticore */

package gui.dashboard;

import gui.logic.HealthBand;
import gui.logic.MachineFormat;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class StatisticsPanel extends StatisticsPanelTOP {

  @Override
  public Boolean isUnknown(Integer score) {
    return HealthBand.isUnknown(score);
  }

  @Override
  public Boolean isGood(Integer score) {
    return HealthBand.isGood(score);
  }

  @Override
  public Boolean isFair(Integer score) {
    return HealthBand.isFair(score);
  }

  @Override
  public Boolean isPoor(Integer score) {
    return HealthBand.isPoor(score);
  }

  @Override
  public String percent(Integer score) {
    return MachineFormat.percent(score);
  }

  @Override
  public String grams(Double mass) {
    return MachineFormat.grams(mass);
  }

  @Override
  public String kilowattHours(Double energy) {
    return MachineFormat.kilowattHours(energy);
  }
}
