/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemLineChartData } from '@umlp/charts';
import { GemLineChartDataBuilder } from '@umlp/charts';
import { GemLineChartEntry } from '@umlp/charts';
import { GemLineChartEntryBuilder } from '@umlp/charts';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The chart of the daily throughput profile (SCH-6): a point every 15 minutes.
 * @class
 */
export class SlotChart {
    static PROFILE_COLOUR: string = "#2f86d6";

    static PEAK_COLOUR: string = "#e07a1f";

    /**
     * The profile and the peak window over the day; the times as the inputs hand them over.
     * @param {string} from
     * @param {string} to
     * @return {GemLineChartData}
     */
    public static async data(from: string, to: string): Promise<GemLineChartData> {
        const start: number = Math.max(SlotAdvisor.minute(from), 0);
        const end: number = Math.max(SlotAdvisor.minute(to), 0);
        const labels: Array<string> = <any>([]);
        const profile: Array<number> = <any>([]);
        const peak: Array<number> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await SlotAdvisor.samples()));
            for(let index = 0; index < array.length; index++) {
                let minute = array[index];
                {
                    /* add */(labels.push(SlotAdvisor.time(minute))>0);
                    /* add */(profile.push(SlotAdvisor.profile(minute, start, end))>0);
                    /* add */(peak.push(SlotAdvisor.isPeak(minute, start, end) ? 100.0 : 0.0)>0);
                }
            }
        }
        const lines: Array<GemLineChartEntry> = <any>([]);
        /* add */(lines.push(SlotChart.line("Throughput profile (%)", profile, SlotChart.PROFILE_COLOUR))>0);
        /* add */(lines.push(SlotChart.line("Peak window", peak, SlotChart.PEAK_COLOUR))>0);
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(new GemLineChartDataBuilder().entries(lines).labels(labels).build());
    }

    /*private*/ static line(label: string, values: Array<number>, colour: string): GemLineChartEntry {
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(new GemLineChartEntryBuilder().label(label).data(values).borderColor(colour).backgroundColor(colour).pointBackgroundColor(colour).build());
    }
}
SlotChart["__class"] = "gui.logic.SlotChart";




import { SlotAdvisor } from './SlotAdvisor';

