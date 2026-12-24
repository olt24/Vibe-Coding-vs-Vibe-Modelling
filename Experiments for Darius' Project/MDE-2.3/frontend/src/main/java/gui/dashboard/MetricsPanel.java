package gui.dashboard;

import dtps.GlobalStats;
import gui.logic.DashboardFormat;
import umlp.jsweet.extension.annotation.Component;

@Component
public class MetricsPanel extends MetricsPanelTOP {

  @Override
  public Boolean isUnknownHealth(GlobalStats stats) {
    return DashboardFormat.isUnknown(stats.getHealthScore());
  }

  @Override
  public Boolean isHighHealth(GlobalStats stats) {
    return DashboardFormat.isHighBand(stats.getHealthScore());
  }

  @Override
  public Boolean isMiddleHealth(GlobalStats stats) {
    return DashboardFormat.isMiddleBand(stats.getHealthScore());
  }

  @Override
  public Boolean isLowHealth(GlobalStats stats) {
    return DashboardFormat.isLowBand(stats.getHealthScore());
  }

  @Override
  public String getHealthText(GlobalStats stats) {
    return DashboardFormat.healthText(stats.getHealthScore());
  }

  @Override
  public String getCo2Text(GlobalStats stats) {
    return DashboardFormat.co2Text(stats.getTotalCo2Emissions());
  }

  @Override
  public String getEnergyText(GlobalStats stats) {
    return DashboardFormat.energyText(stats.getTotalEnergyConsumption());
  }
}
