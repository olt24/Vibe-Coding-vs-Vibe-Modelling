/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * What the home dashboard reads out (MON-1). Plain Java that JSweet can transpile, testable on the JVM.
 * @class
 */
export class DashboardFormat {
    /**
     * From this health score on the high band applies.
     */
    public static HIGH_BAND_FROM: number = 80;

    /**
     * From this health score on, below the high band, the middle band applies.
     */
    public static MIDDLE_BAND_FROM: number = 50;

    public static isUnknown(score: number): boolean {
        return score < 0;
    }

    public static isHighBand(score: number): boolean {
        return score >= DashboardFormat.HIGH_BAND_FROM;
    }

    public static isMiddleBand(score: number): boolean {
        return score >= DashboardFormat.MIDDLE_BAND_FROM && score < DashboardFormat.HIGH_BAND_FROM;
    }

    public static isLowBand(score: number): boolean {
        return score >= 0 && score < DashboardFormat.MIDDLE_BAND_FROM;
    }

    public static healthText(score: number): string {
        return DashboardFormat.isUnknown(score) ? "N/A" : score + " %";
    }

    public static co2Text(grams: number): string {
        return MachineFormat.twoDecimals(grams) + " g";
    }

    public static energyText(kilowattHours: number): string {
        return MachineFormat.twoDecimals(kilowattHours) + " kWh";
    }

    /**
     * The first machines in the order of registration, which is not the line order.
     * @param {MonitoringMachine[]} machines
     * @return {MonitoringMachine[]}
     */
    public static async preview(machines: Array<MonitoringMachine>): Promise<Array<MonitoringMachine>> {
        const ordered: Array<MonitoringMachine> = <any>([]);
        if (machines == null){
            return ordered;
        }
        for(let index = 0; index < machines.length; index++) {
            let machine = machines[index];
            {
                let position: number = 0;
                while((position < /* size */(<number>ordered.length) && /* get */ordered[position].getRegistrationIndex() < machine.getRegistrationIndex())) {{
                    position++;
                }};
                /* add */ordered.splice(position, 0, machine);
            }
        }
        const first: Array<MonitoringMachine> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>ordered.length) && i < DtpsUiConstants.PREVIEW_COUNT; i++) {{
            /* add */(first.push(/* get */ordered[i])>0);
        };}
        return first;
    }
}
DashboardFormat["__class"] = "gui.logic.DashboardFormat";




import { DtpsUiConstants } from './DtpsUiConstants';


import { MachineFormat } from './MachineFormat';

