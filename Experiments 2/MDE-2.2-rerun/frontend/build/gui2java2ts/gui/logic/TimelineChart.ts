/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { TimeSeriesBuilder } from '@umlp/charts';
import { TimeSeriesData } from '@umlp/charts';
import { TimeSeriesDataBuilder } from '@umlp/charts';
import { TimeSeriesDataPointBuilder } from '@umlp/charts';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The chart of a month's simulated throughput (SCH-9): a point every hour.
 * @class
 */
export class TimelineChart {
    public static data(machineKey: string, date: string): TimeSeriesData {
        const timeline: Timeline = Timeline.of(machineKey, date);
        const year: number = RunForm.wholeNumber(date.substring(0, 4));
        const month: number = RunForm.wholeNumber(date.substring(5, 7));
        const series: TimeSeriesBuilder = new TimeSeriesBuilder().identifier(1).name("Throughput (pkg/h)").color(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("#2f86d6"));
        for(let i: number = 0; i < timeline.hours(); i++) {{
            series.addDatapoints(new TimeSeriesDataPointBuilder().timestamp(/* of */new Date(Date.UTC(
year, 
month - 1, 
timeline.day(i)
, i % 24
, 0
, 0
, 0
))
).value(timeline.throughput[i]));
        };}
        const data: TimeSeriesDataBuilder = new TimeSeriesDataBuilder();
        data.addSeries(series);
        return data;
    }
}
TimelineChart["__class"] = "gui.logic.TimelineChart";




import { RunForm } from './RunForm';


import { Timeline } from './Timeline';

