/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { ChronoUnit } from 'java/time/temporal/ChronoUnit';

/**
 * The health score of MON-6 (SRS).
 * @class
 */
export class HealthScore {
    public static UNKNOWN: number = -1;

    constructor() {
    }

    /**
     * The rounded mean of the machine scores, over the machines with dates and due after last.
     * @param {IUMLPList} machines
     * @param {Date} today
     * @return {number}
     */
    public static async of(machines: IUMLPList<HealthScore.Maintenance>, today: Date): Promise<number> {
        let sum: number = 0;
        let scored: number = 0;
        for await(let machine of (await machines)) {
                        {
                const score: OptionalLong = HealthScore.score(machine, today);
                if (score.isPresent()){
                    sum += score.getAsLong();
                    scored++;
                }
            }
        }
        return scored === 0 ? HealthScore.UNKNOWN : (<number>Math.round(<number>sum / scored)|0);
    }

    static score(machine: HealthScore.Maintenance, today: Date): OptionalLong {
        let last: Date;
        let due: Date;
        try {
            last = /* parse */new Date(machine.lastMaintenance() + 'Z');
            due = /* parse */new Date(machine.maintenanceDue() + 'Z');
        } catch(e) {
            return OptionalLong.empty();
        }
        if (!/* isAfter */(
due
.getTime()
 > 
last
.getTime())
){
            return OptionalLong.empty();
        }
        const elapsed: number = <number>ChronoUnit["_$wrappers"][ChronoUnit.DAYS].between(last, today) / ChronoUnit["_$wrappers"][ChronoUnit.DAYS].between(last, due);
        const score: number = Math.max(0, Math.min(100, Math.round(100 * (1 - elapsed))));
        return OptionalLong.of(machine.inError() ? Math.min(score, DtpsConstants.ERROR_STATE_SCORE_CAP) : score);
    }
}
HealthScore["__class"] = "dtps.monitoring.HealthScore";


export namespace HealthScore {

    /**
     * @param {string} lastMaintenance {@code yyyy-MM-dd} or any other text for "no date"
     * @param {string} maintenanceDue  {@code yyyy-MM-dd} or any other text for "no date"
     * @param {boolean} inError
     * @class
     */
    export class Maintenance {
        public __parent: any;
        __lastMaintenance: string;

        __maintenanceDue: string;

        __inError: boolean;

        constructor(__parent: any) {
            this.__parent = __parent;
            if (this.__lastMaintenance === undefined) { this.__lastMaintenance = null; }
            if (this.__maintenanceDue === undefined) { this.__maintenanceDue = null; }
            if (this.__inError === undefined) { this.__inError = false; }
        }
    }
    Maintenance["__class"] = "dtps.monitoring.HealthScore.Maintenance";

}




import { DtpsConstants } from 'dtps/DtpsConstants';

