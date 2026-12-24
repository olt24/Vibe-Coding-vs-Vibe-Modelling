/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import gui.logic.SlotAdvisor;
import gui.logic.SlotChart;
import mc.fenix.charts.gemlinecharttypes.GemLineChartData;
import umlp.jsweet.extension.annotation.Component;

import java.util.function.Consumer;

@Component()
public class SlotSuggestions extends SlotSuggestionsTOP {

  @Override
  public Boolean isWindow(String from, String to) {
    return SlotAdvisor.minute(from) >= 0 && SlotAdvisor.minute(to) >= 0;
  }

  @Override
  public GemLineChartData profileData(String from, String to) {
    return SlotChart.data(from, to);
  }

  @Override
  public String bestLabel(String duration, String unit, String from, String to) {
    return SlotAdvisor.label("Best slot", 0, duration, unit, from, to);
  }

  @Override
  public Boolean hasAlternative(String duration, String unit, String from, String to) {
    return SlotAdvisor.suggested(duration, unit, from, to)[1] >= 0;
  }

  @Override
  public String alternativeLabel(String duration, String unit, String from, String to) {
    return SlotAdvisor.label("Alternative", 1, duration, unit, from, to);
  }

  @Override
  public Consumer<Void> pickBest(String duration, String unit, String from, String to) {
    return event -> {
      int slot = SlotAdvisor.suggested(duration, unit, from, to)[0];
      if (slot >= 0) {
        getPicked().accept(SlotAdvisor.time(slot));
      }
    };
  }

  @Override
  public Consumer<Void> pickAlternative(String duration, String unit, String from, String to) {
    return event -> {
      int slot = SlotAdvisor.suggested(duration, unit, from, to)[1];
      if (slot >= 0) {
        getPicked().accept(SlotAdvisor.time(slot));
      }
    };
  }
}
