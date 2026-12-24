/* (c) https://github.com/MontiCore/monticore */

package gui.dashboard;

import dtps.GlobalStats;
import dtps.MachineState;
import dtps.MonitoringMachine;
import gui.logic.DashboardText;
import gui.logic.MachineOrder;
import gui.logic.UiConstants;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

/**
 * The home dashboard. The lists of machines it shows are replaced only when their content
 * changes, because the view asks on every redraw and would otherwise rebuild its entries.
 */
@umlp.jsweet.extension.annotation.Component
public class Dashboard extends DashboardTOP {

  private List<MonitoringMachine> stripMachines = new ArrayList<>();
  private List<MonitoringMachine> previewMachines = new ArrayList<>();
  private List<MonitoringMachine> selection = new ArrayList<>();

  @Override
  public void init() {
    // the generated page leaves parameters without a value null
    setDetailsOpenInternal(false);
    setSelectedTopicInternal("");
    super.init();
  }

  /** The health score, unknown (-1) while the statistics are not loaded. */
  private int healthScore() {
    int score = -1;
    if (getStats() != null) {
      for (GlobalStats statistics : getStats()) {
        score = statistics.getHealthScore();
      }
    }
    return score;
  }

  public String getHealthText() {
    return DashboardText.healthText(healthScore());
  }

  public Boolean isHealthGood() {
    return DashboardText.isGood(healthScore());
  }

  public Boolean isHealthFair() {
    return DashboardText.isFair(healthScore());
  }

  public Boolean isHealthPoor() {
    return DashboardText.isPoor(healthScore());
  }

  /** The CO2 total in g; empty while the statistics are not loaded. */
  public String getCo2Text() {
    String text = "";
    if (getStats() != null) {
      for (GlobalStats statistics : getStats()) {
        text = DashboardText.grams(statistics.getTotalCo2Emissions());
      }
    }
    return text;
  }

  /** The energy total in kWh; empty while the statistics are not loaded. */
  public String getEnergyText() {
    String text = "";
    if (getStats() != null) {
      for (GlobalStats statistics : getStats()) {
        text = DashboardText.kilowattHours(statistics.getTotalEnergyConsumption());
      }
    }
    return text;
  }

  public List<MonitoringMachine> getStripMachines() {
    List<MonitoringMachine> sorted = MachineOrder.inLineOrder(getMachines());
    if (!MachineOrder.sameMachines(sorted, stripMachines)) {
      stripMachines = sorted;
    }
    return stripMachines;
  }

  public List<MonitoringMachine> getPreviewMachines() {
    List<MonitoringMachine> first = MachineOrder.firstRegistered(getMachines(), UiConstants.PREVIEW_COUNT);
    if (!MachineOrder.sameMachines(first, previewMachines)) {
      previewMachines = first;
    }
    return previewMachines;
  }

  /** The machine of the dialog, none or one. */
  public List<MonitoringMachine> getSelection() {
    List<MonitoringMachine> chosen = MachineOrder.withTopic(getMachines(), getSelectedTopic());
    if (!MachineOrder.sameMachines(chosen, selection)) {
      selection = chosen;
    }
    return selection;
  }

  public Boolean isActive(MonitoringMachine machine) {
    return machine.getState() == MachineState.RUNNING;
  }

  public Consumer<Void> openDetails(MonitoringMachine machine) {
    return event -> {
      setSelectedTopic(machine.getMqttTopic());
      setDetailsOpen(true);
    };
  }

  public Consumer<Void> closeDetails() {
    return event -> setDetailsOpen(false);
  }
}
