package gui.scheduling;

import gui.logic.SlotSuggestions;
import mc.fenix.charts.gemlinecharttypes.GemLineChartData;
import mc.fenix.charts.gemlinecharttypes.GemLineChartEntry;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

@Component
public class SlotAdvisor extends SlotAdvisorTOP {

  /** The window the chart data was built for. */
  private String chartWindow;
  private GemLineChartData chartData;

  @Override
  public Boolean hasWindow(String peakStart, String peakEnd) {
    return SlotSuggestions.isWindow(peakStart, peakEnd);
  }

  @Override
  public Boolean lacksWindow(String peakStart, String peakEnd) {
    return !SlotSuggestions.isWindow(peakStart, peakEnd);
  }

  /** The profile of a day and the peak window; the same object as long as the window stays. */
  @Override
  public GemLineChartData getProfileData(String peakStart, String peakEnd) {
    int start = SlotSuggestions.minuteOfDay(peakStart);
    int end = SlotSuggestions.minuteOfDay(peakEnd);
    String window = start + " " + end;
    if (start >= 0 && end >= 0 && !window.equals(chartWindow)) {
      List<GemLineChartEntry> entries = new ArrayList<>();
      entries.add(series("Throughput %", SlotSuggestions.profile(start, end), "#2f6fdf"));
      entries.add(series("Peak window", SlotSuggestions.windowProfile(start, end), "#d9822b"));
      GemLineChartData data = new GemLineChartData(entries, SlotSuggestions.profileTimes());
      // in the browser these calls can overlap: window and data are only set together, after the data is built
      if (!window.equals(chartWindow)) {
        chartData = data;
        chartWindow = window;
      }
    }
    return chartData;
  }

  @Override
  public String getBestText(String duration, String durationUnit, String peakStart, String peakEnd) {
    SlotSuggestions slots = SlotSuggestions.of(peakStart, peakEnd, duration, durationUnit);
    return slots == null ? "" : slots.bestText();
  }

  @Override
  public Boolean hasAlternative(String duration, String durationUnit, String peakStart, String peakEnd) {
    SlotSuggestions slots = SlotSuggestions.of(peakStart, peakEnd, duration, durationUnit);
    return slots != null && slots.hasAlternative();
  }

  @Override
  public String getAlternativeText(String duration, String durationUnit, String peakStart, String peakEnd) {
    SlotSuggestions slots = SlotSuggestions.of(peakStart, peakEnd, duration, durationUnit);
    return slots == null ? "" : slots.alternativeText();
  }

  @Override
  public Consumer<Void> pickBest() {
    return event -> {
      SlotSuggestions slots = current();
      if (slots != null) {
        getPicked().accept(slots.bestTime());
      }
    };
  }

  @Override
  public Consumer<Void> pickAlternative() {
    return event -> {
      SlotSuggestions slots = current();
      if (slots != null) {
        getPicked().accept(slots.alternativeTime());
      }
    };
  }

  private SlotSuggestions current() {
    return SlotSuggestions.of(getPeakStart(), getPeakEnd(), getDuration(), getDurationUnit());
  }

  private GemLineChartEntry series(String label, List<Double> values, String colour) {
    return new GemLineChartEntry(label, values, colour, colour, colour);
  }
}
