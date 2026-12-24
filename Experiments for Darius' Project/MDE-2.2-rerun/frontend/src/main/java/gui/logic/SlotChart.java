/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import mc.fenix.charts.gemlinecharttypes.GemLineChartData;
import mc.fenix.charts.gemlinecharttypes.GemLineChartDataBuilder;
import mc.fenix.charts.gemlinecharttypes.GemLineChartEntry;
import mc.fenix.charts.gemlinecharttypes.GemLineChartEntryBuilder;

import java.util.ArrayList;
import java.util.List;

/** The chart of the daily throughput profile (SCH-6): a point every 15 minutes. */
public class SlotChart {

  private static final String PROFILE_COLOUR = "#2f86d6";
  private static final String PEAK_COLOUR = "#e07a1f";

  /** The profile and the peak window over the day; the times as the inputs hand them over. */
  public static GemLineChartData data(String from, String to) {
    int start = Math.max(SlotAdvisor.minute(from), 0);
    int end = Math.max(SlotAdvisor.minute(to), 0);
    List<String> labels = new ArrayList<>();
    List<Double> profile = new ArrayList<>();
    List<Double> peak = new ArrayList<>();
    for (Integer minute : SlotAdvisor.samples()) {
      labels.add(SlotAdvisor.time(minute));
      profile.add(SlotAdvisor.profile(minute, start, end));
      peak.add(SlotAdvisor.isPeak(minute, start, end) ? 100.0 : 0.0);
    }
    List<GemLineChartEntry> lines = new ArrayList<>();
    lines.add(line("Throughput profile (%)", profile, PROFILE_COLOUR));
    lines.add(line("Peak window", peak, PEAK_COLOUR));
    return new GemLineChartDataBuilder().entries(lines).labels(labels).build().get();
  }

  private static GemLineChartEntry line(String label, List<Double> values, String colour) {
    return new GemLineChartEntryBuilder().label(label).data(values).borderColor(colour).backgroundColor(colour)
        .pointBackgroundColor(colour).build().get();
  }
}
