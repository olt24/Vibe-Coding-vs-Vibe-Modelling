package gui;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import mc.fenix.charts.gembarcharttypes.GemBarChartData;
import mc.fenix.charts.gembarcharttypes.GemBarChartDataBuilder;
import mc.fenix.charts.gembarcharttypes.GemBarChartEntry;
import mc.fenix.charts.gembarcharttypes.GemBarChartEntryBuilder;

/** Builders of the bar chart data of the run results page (static, outside the page class). */
final class RunChartData {

  private RunChartData() {
  }

  /** One bar chart with a single series and one bar per label. */
  static GemBarChartData barChart(String series, List<String> labels,
      List<Double> values, String color) {
    GemBarChartEntryBuilder entry = new GemBarChartEntryBuilder()
        .label(Optional.of(series))
        .stack(Optional.of("bars"))
        .data(numbers(values))
        .backgroundColor(Optional.of(color))
        .hoverBackgroundColor(Optional.of(color));
    List<GemBarChartEntry> entries = new ArrayList<GemBarChartEntry>();
    entries.add(entry);
    return new GemBarChartDataBuilder().entries(entries).labels(labels);
  }

  /** The generated bar entry types its numbers as Integer; the values are plain numbers in JS. */
  @SuppressWarnings("unchecked")
  static List<Integer> numbers(List<Double> values) {
    return (List<Integer>) (List<?>) values;
  }

  static List<Double> doubles(List<Integer> values) {
    List<Double> result = new ArrayList<Double>();
    for (int i = 0; i < values.size(); i++) {
      result.add((double) values.get(i));
    }
    return result;
  }
}
