/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * @param {*} writer runs every change of domain objects; normally the {@link DomainWriter}
 * @param {Clock} clock  gives the local time that counts as now
 * @param {() => void} recomputeHealthScore
 * @class
 */
export class MaintenanceTransfer {
    static LOG: Logger; public static LOG_$LI$(): Logger { if (MaintenanceTransfer.LOG == null) { MaintenanceTransfer.LOG = LoggerFactory.getLogger(MaintenanceTransfer); }  return MaintenanceTransfer.LOG; }

    /*private*/ writer: Executor;

    /*private*/ clock: Clock;

    /*private*/ recomputeHealthScore: () => void;

    public constructor(writer: Executor, clock: Clock, recomputeHealthScore: () => void) {
        if (this.writer === undefined) { this.writer = null; }
        if (this.clock === undefined) { this.clock = null; }
        if (this.recomputeHealthScore === undefined) { this.recomputeHealthScore = null; }
        this.writer = writer;
        this.clock = clock;
        this.recomputeHealthScore = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return () =>  (funcInst['run'] ? funcInst['run'] : funcInst) .call(funcInst)})(recomputeHealthScore));
    }

    /**
     * Transfers the dates soon, on the writer.
     */
    public request() {
        this.writer.execute(() => { return this.transfer() });
    }

    public repeatOn(domainWriter: DomainWriter, pauseMillis: number = DtpsConstants.MAINTENANCE_APPLY_INTERVAL) {
        domainWriter.repeat(pauseMillis, () => { return this.transfer() });
    }

    async transfer() {
        const now: Date = ((() => { 
  const now = new Date(); 
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds())); 
})())
;
        const found: Map<string, Dates> = <any>(new Map());
        for await(let schedule of (await await DtpsManager.getScheduleList())) {
                        {
                if (schedule.isApplyToMonitoring()){
                    found.merge(schedule.getMachine(), MaintenanceTransfer.datesOf(schedule, now), (instance$Dates,other) => { return instance$Dates.and(other) });
                }
            }
        }
        found.forEach(async (key, dates) => /* ifPresentOrElse */(await ((v, action, emptyAction) => { if (v != null) (action)(v); else (emptyAction)(); })((await MachineRegistry.findByScheduleKey(key)), async (machine) => await MaintenanceTransfer.write(machine, dates), () => MaintenanceTransfer.LOG_$LI$().warn("No machine for the schedule key \'{}\'", key))));
        (target => (typeof target === 'function') ? target() : (<any>target).run())(this.recomputeHealthScore);
    }

    static datesOf(schedule: Schedule, now: Date): MaintenanceTransfer.Dates {
        const series: OccurrenceSeries = new OccurrenceSeries(/* parse */new Date(schedule.getStartTime() + 'Z'), schedule.getRepeatEvery(), schedule.getRepeatUnit());
        return (() => { let __o : any = new MaintenanceTransfer.Dates(/* map */(series.latestAtOrBefore(now) != null ? ((instance$LocalDateTime) => { return instance$LocalDateTime.toLocalDate() })(series.latestAtOrBefore(now)) : null), /* map */(series.firstAfter(now) != null ? ((instance$LocalDateTime) => { return instance$LocalDateTime.toLocalDate() })(series.firstAfter(now)) : null)); __o.__delegate = new MaintenanceTransfer.Dates(/* map */(series.latestAtOrBefore(now) != null ? ((instance$LocalDateTime) => { return instance$LocalDateTime.toLocalDate() })(series.latestAtOrBefore(now)) : null), /* map */(series.firstAfter(now) != null ? ((instance$LocalDateTime) => { return instance$LocalDateTime.toLocalDate() })(series.firstAfter(now)) : null)); return __o; })();
    }

    /**
     * Sets only what differs, so that clients are told about changes only.
     * @param {MonitoringMachine} machine
     * @param {MaintenanceTransfer.Dates} dates
     * @private
     */
    static async write(machine: MonitoringMachine, dates: MaintenanceTransfer.Dates) {
        const last: string = (/* map */(dates.last() != null ? ((instance$LocalDate) => { return instance$LocalDate.toString() })(dates.last()) : null) != null ? /* map */(dates.last() != null ? ((instance$LocalDate) => { return instance$LocalDate.toString() })(dates.last()) : null) : MachineRegistry.NEVER_MAINTAINED);
        const due: string = (/* map */(dates.due() != null ? ((instance$LocalDate) => { return instance$LocalDate.toString() })(dates.due()) : null) != null ? /* map */(dates.due() != null ? ((instance$LocalDate) => { return instance$LocalDate.toString() })(dates.due()) : null) : MachineRegistry.MAINTENANCE_DUE_UNKNOWN);
        if (!(machine.getLastMaintenance() === last) || !(machine.getMaintenanceDue() === due)){
            await machine.setLastMaintenance$java_lang_String(last);
            await machine.setMaintenanceDue$java_lang_String(due);
            MaintenanceTransfer.LOG_$LI$().info("{}: last maintenance {}, due {}", machine.getDisplayName(), last, due);
        }
    }
}
MaintenanceTransfer["__class"] = "dtps.schedules.MaintenanceTransfer";


export namespace MaintenanceTransfer {

    /**
     * The dates found for one machine; either can be missing.
     * @class
     */
    export class Dates {
        public __parent: any;
        __last: (Date | null);

        __due: (Date | null);

        /**
         * The later of the past occurrences and the earlier of the coming ones.
         * @param {MaintenanceTransfer.Dates} other
         * @return {MaintenanceTransfer.Dates}
         */
        and(other: MaintenanceTransfer.Dates): MaintenanceTransfer.Dates {
            return (() => { let __o : any = new MaintenanceTransfer.Dates((this.__last == null) || (other.__last != null) && /* isAfter */(
((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(other.__last)
.getTime()
 > 
((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.__last)
.getTime())
 ? other.__last : this.__last, (this.__due == null) || (other.__due != null) && /* isBefore */(
((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(other.__due)
.getTime()
 < 
((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.__due)
.getTime())
 ? other.__due : this.__due); __o.__delegate = new MaintenanceTransfer.Dates((this.__last == null) || (other.__last != null) && /* isAfter */(
((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(other.__last)
.getTime()
 > 
((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.__last)
.getTime())
 ? other.__last : this.__last, (this.__due == null) || (other.__due != null) && /* isBefore */(
((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(other.__due)
.getTime()
 < 
((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.__due)
.getTime())
 ? other.__due : this.__due); return __o; })();
        }

        constructor(__parent: any) {
            this.__parent = __parent;
            if (this.__last === undefined) { this.__last = null; }
            if (this.__due === undefined) { this.__due = null; }
        }
    }
    Dates["__class"] = "dtps.schedules.MaintenanceTransfer.Dates";

}




import { OccurrenceSeries } from 'dtps/schedules/OccurrenceSeries';


import { MachineRegistry } from 'dtps/machines/MachineRegistry';


import { Schedule } from 'dtps/Schedule';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { DtpsManager } from 'dtps/DtpsManager';


import { DtpsConstants } from 'dtps/DtpsConstants';


import { DomainWriter } from 'dtps/DomainWriter';

