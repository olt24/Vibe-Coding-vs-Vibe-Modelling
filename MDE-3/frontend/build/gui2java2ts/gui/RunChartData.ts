/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemBarChartData } from '@umlp/charts';
import { GemBarChartDataBuilder } from '@umlp/charts';
import { GemBarChartEntry } from '@umlp/charts';
import { GemBarChartEntryBuilder } from '@umlp/charts';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Builders of the bar chart data of the run results page (static, outside the page class).
 * @class
 */
export class RunChartData {
    constructor() {
    }

    /**
     * One bar chart with a single series and one bar per label.
     * @param {string} series
     * @param {string[]} labels
     * @param {number[]} values
     * @param {string} color
     * @return {GemBarChartData}
     */
    static async barChart(series: string, labels: Array<string>, values: Array<number>, color: string): Promise<GemBarChartData> {
        const entry: GemBarChartEntryBuilder = new GemBarChartEntryBuilder().label(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(series)).stack(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("bars")).data((await GemListUtil.toArraySync(RunChartData.numbers(values)))).backgroundColor(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(color)).hoverBackgroundColor(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(color));
        const entries: Array<GemBarChartEntry> = <any>([]);
        /* add */(entries.push(entry)>0);
        return new GemBarChartDataBuilder().entries(entries).labels(labels);
    }

    /**
     * The generated bar entry types its numbers as Integer; the values are plain numbers in JS.
     * @param {number[]} values
     * @return {number[]}
     */
    static numbers(values: Array<number>): Array<number> {
        return <Array<number>><any><Array<any>><any>values;
    }

    static async doubles(values: Array<number>): Promise<Array<number>> {
        const result: Array<number> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>values.length); i++) {{
            /* add */(result.push(<number>/* get */values[i])>0);
        };}
        return result;
    }
}
RunChartData["__class"] = "gui.RunChartData";



