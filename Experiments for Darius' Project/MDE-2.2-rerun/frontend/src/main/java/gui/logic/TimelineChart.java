/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesBuilder;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataBuilder;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataPointBuilder;

import java.time.LocalDateTime;
import java.util.Optional;

/** The chart of a month's simulated throughput (SCH-9): a point every hour. */
public class TimelineChart {

  public static TimeSeriesData data(String machineKey, String date) {
    Timeline timeline = Timeline.of(machineKey, date);
    int year = RunForm.wholeNumber(date.substring(0, 4));
    int month = RunForm.wholeNumber(date.substring(5, 7));
    TimeSeriesBuilder series = new TimeSeriesBuilder()
        .identifier(1L)
        .name("Throughput (pkg/h)")
        .color(Optional.of("#2f86d6"));
    for (int i = 0; i < timeline.hours(); i++) {
      series.addDatapoints(new TimeSeriesDataPointBuilder()
          .timestamp(LocalDateTime.of(year, month, timeline.day(i), i % 24, 0))
          .value(timeline.throughput[i]));
    }
    TimeSeriesDataBuilder data = new TimeSeriesDataBuilder();
    data.addSeries(series);
    return data;
  }
}
