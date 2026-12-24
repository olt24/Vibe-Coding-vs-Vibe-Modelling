/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemBarChartData } from '@umlp/charts';
import { GemBarChartDataBuilder } from '@umlp/charts';
import { GemBarChartEntryBuilder } from '@umlp/charts';
import { GemLineChartData } from '@umlp/charts';
import { GemLineChartDataBuilder } from '@umlp/charts';
import { GemLineChartEntryBuilder } from '@umlp/charts';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The data of the charts of a run (ANA-4).
 * @class
 */
export class RunCharts {
    static COLOUR: string = "#00549f";

    /**
     * One series of bars, one bar per label.
     * @param {string} series
     * @param {string[]} labels
     * @param {number[]} values
     * @return {GemBarChartData}
     */
    public static async bars(series: string, labels: Array<string>, values: Array<number>): Promise<GemBarChartData> {
        const entry: GemBarChartEntryBuilder = new GemBarChartEntryBuilder().label(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(series)).stack(null).backgroundColor(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(RunCharts.COLOUR)).hoverBackgroundColor(null);
        for(let index = 0; index < values.length; index++) {
            let value = values[index];
            {
                entry.addData(RunCharts.barValue(value));
            }
        }
        const data: GemBarChartDataBuilder = new GemBarChartDataBuilder();
        for(let index = 0; index < labels.length; index++) {
            let label = labels[index];
            {
                data.addLabels(label);
            }
        }
        data.addEntries(entry);
        return data;
    }

    /**
     * One line, one point per label.
     * @param {string} series
     * @param {string[]} labels
     * @param {number[]} values
     * @return {GemLineChartData}
     */
    public static async line(series: string, labels: Array<string>, values: Array<number>): Promise<GemLineChartData> {
        const entry: GemLineChartEntryBuilder = new GemLineChartEntryBuilder().label(series).borderColor(RunCharts.COLOUR).backgroundColor(RunCharts.COLOUR).pointBackgroundColor(RunCharts.COLOUR);
        for(let index = 0; index < values.length; index++) {
            let value = values[index];
            {
                entry.addData(value);
            }
        }
        const data: GemLineChartDataBuilder = new GemLineChartDataBuilder();
        for(let index = 0; index < labels.length; index++) {
            let label = labels[index];
            {
                data.addLabels(label);
            }
        }
        data.addEntries(entry);
        return data;
    }

    /*private*/ static barValue(value: number): number {
        return value;
    }
}
RunCharts["__class"] = "gui.RunCharts";



