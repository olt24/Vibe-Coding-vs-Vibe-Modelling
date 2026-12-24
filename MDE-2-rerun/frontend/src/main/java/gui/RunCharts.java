package gui;

import mc.fenix.charts.gembarcharttypes.GemBarChartData;
import mc.fenix.charts.gembarcharttypes.GemBarChartDataBuilder;
import mc.fenix.charts.gembarcharttypes.GemBarChartEntryBuilder;
import mc.fenix.charts.gemlinecharttypes.GemLineChartData;
import mc.fenix.charts.gemlinecharttypes.GemLineChartDataBuilder;
import mc.fenix.charts.gemlinecharttypes.GemLineChartEntryBuilder;

import java.util.List;
import java.util.Optional;

/** The data of the charts of a run (ANA-4). */
public class RunCharts {

  private static final String COLOUR = "#00549f";

  /** One series of bars, one bar per label. */
  public static GemBarChartData bars(String series, List<String> labels, List<Double> values) {
    GemBarChartEntryBuilder entry = new GemBarChartEntryBuilder()
        .label(Optional.of(series))
        .stack(Optional.empty())
        .backgroundColor(Optional.of(COLOUR))
        .hoverBackgroundColor(Optional.empty());
    for (Double value : values) {
      entry.addData(barValue(value));
    }
    GemBarChartDataBuilder data = new GemBarChartDataBuilder();
    for (String label : labels) {
      data.addLabels(label);
    }
    data.addEntries(entry);
    return data;
  }

  /** One line, one point per label. */
  public static GemLineChartData line(String series, List<String> labels, List<Double> values) {
    GemLineChartEntryBuilder entry = new GemLineChartEntryBuilder()
        .label(series)
        .borderColor(COLOUR)
        .backgroundColor(COLOUR)
        .pointBackgroundColor(COLOUR);
    for (Double value : values) {
      entry.addData(value);
    }
    GemLineChartDataBuilder data = new GemLineChartDataBuilder();
    for (String label : labels) {
      data.addLabels(label);
    }
    data.addEntries(entry);
    return data;
  }

  /*
   * The bar chart is typed for whole numbers. In the browser a number is a number, so the value goes
   * through as it is; the Java body, which runs in JVM tests, has to round.
   */
  @jsweet.lang.Replace("return value;")
  private static Integer barValue(double value) {
    return (int) Math.round(value);
  }
}
