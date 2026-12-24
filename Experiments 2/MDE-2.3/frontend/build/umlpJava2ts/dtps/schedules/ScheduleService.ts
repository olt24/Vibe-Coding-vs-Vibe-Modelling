/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { ScheduleActions } from 'dtps/ScheduleActions';
import { StringHelper } from '@umlp/commonj2ts';

/**
 * @param {() => void} maintenanceTransfer asks for a transfer of the maintenance dates to monitoring
 * @class
 * @extends ScheduleActions
 */
export class ScheduleService extends ScheduleActions {
    static LOG: Logger; public static LOG_$LI$(): Logger { if (ScheduleService.LOG == null) { ScheduleService.LOG = LoggerFactory.getLogger(ScheduleService); }  return ScheduleService.LOG; }

    /*private*/ maintenanceTransfer: () => void;

    public constructor(maintenanceTransfer: () => void) {
        super();
        if (this.maintenanceTransfer === undefined) { this.maintenanceTransfer = null; }
        this.maintenanceTransfer = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return () =>  (funcInst['run'] ? funcInst['run'] : funcInst) .call(funcInst)})(maintenanceTransfer));
    }

    /**
     * 
     * @param {CreateSchedule} arguments
     * @return {boolean}
     */
    public async createSchedule(__arguments: CreateSchedule): Promise<boolean> {
        return ((await this.create((() => { let __o : any = new ScheduleRequest(__arguments.getDescription(), __arguments.getMachine(), __arguments.getStartDate(), __arguments.getDuration(), __arguments.getDurationUnit(), __arguments.getRepeatEvery(), __arguments.getRepeatUnit()); __o.__delegate = new ScheduleRequest(__arguments.getDescription(), __arguments.getMachine(), __arguments.getStartDate(), __arguments.getDuration(), __arguments.getDurationUnit(), __arguments.getRepeatEvery(), __arguments.getRepeatUnit()); return __o; })(), false)) != null);
    }

    /**
     * 
     * @param {SaveSchedule} arguments
     * @return {boolean}
     */
    public async saveSchedule(__arguments: SaveSchedule): Promise<boolean> {
        const fields: ScheduleRequest = (() => { let __o : any = new ScheduleRequest(__arguments.getDescription(), __arguments.getMachine(), __arguments.getStartDate(), __arguments.getDuration(), __arguments.getDurationUnit(), __arguments.getRepeatEvery(), __arguments.getRepeatUnit()); __o.__delegate = new ScheduleRequest(__arguments.getDescription(), __arguments.getMachine(), __arguments.getStartDate(), __arguments.getDuration(), __arguments.getDurationUnit(), __arguments.getRepeatEvery(), __arguments.getRepeatUnit()); return __o; })();
        return await this.save(__arguments.getScheduleGemId(), fields, __arguments.getStartTime(), __arguments.isApplyToMonitoring(), __arguments.isTimeWasPicked());
    }

    /**
     * Changes a schedule; nothing changes unless everything is acceptable. The schedule is confirmed afterwards
     * if it was before, if a time was picked, or if the time of day differs from the stored one (SCH-5, I-9).
     * 
     * @param {string} time the time of day of the start, {@code HH:mm}
     * @return {boolean} whether the schedule exists and was saved
     * @param {number} gemId
     * @param {ScheduleRequest} fields
     * @param {boolean} applyToMonitoring
     * @param {boolean} timeWasPicked
     */
    public async save(gemId: number, fields: ScheduleRequest, time: string, applyToMonitoring: boolean, timeWasPicked: boolean): Promise<boolean> {
        {
            const found: (Schedule | null) = await DtpsManager.scheduleOpt(gemId);
            let problem: (string | null) = (found == null) ? ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("There is no schedule " + gemId) : await fields.problem();
            if ((problem == null) && !ScheduleRequest.isTime(time)){
                problem = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("\'" + time + "\' is no time of day");
            }
            if ((problem != null)){
                ScheduleService.LOG_$LI$().warn("Schedule not saved: {}", ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(problem));
                return false;
            }
            const schedule: Schedule = /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })(found);
            const confirmed: boolean = schedule.isExactTimeSpecified() || timeWasPicked || !/* endsWith */((str, searchString) => { let pos = str.length - searchString.length; let lastIndex = str.indexOf(searchString, pos); return lastIndex !== -1 && lastIndex === pos; })(schedule.getStartTime(), "T" + time);
            await ScheduleService.apply(schedule, fields, fields.startDate() + "T" + time, applyToMonitoring, confirmed);
            ScheduleService.LOG_$LI$().info("Saved schedule {}", gemId);
            (target => (typeof target === 'function') ? target() : (<any>target).run())(this.maintenanceTransfer);
            return true;
        };
    }

    /**
     * 
     * @param {number} scheduleGemId
     * @return {boolean}
     */
    public async deleteSchedule(scheduleGemId: number): Promise<boolean> {
        {
            const deleted: boolean = ((await DtpsManager.scheduleOpt(scheduleGemId)) != null) && await DtpsManager.deleteSchedule$java_lang_Long(scheduleGemId);
            if (deleted){
                ScheduleService.LOG_$LI$().info("Deleted schedule {}", scheduleGemId);
            } else {
                ScheduleService.LOG_$LI$().warn("Schedule {} not deleted", scheduleGemId);
            }
            return deleted;
        };
    }

    /**
     * Sets what differs, so that clients are told about changes only.
     * @param {Schedule} schedule
     * @param {ScheduleRequest} fields
     * @param {string} startTime
     * @param {boolean} applyToMonitoring
     * @param {boolean} confirmed
     * @private
     */
    /*private*/ static async apply(schedule: Schedule, fields: ScheduleRequest, startTime: string, applyToMonitoring: boolean, confirmed: boolean) {
        if (!(schedule.getDescription() === fields.description())){
            await schedule.setDescription$java_lang_String(fields.description());
        }
        if (!(schedule.getMachine() === fields.machine())){
            await schedule.setMachine$java_lang_String(fields.machine());
        }
        if (schedule.getDuration() !== fields.duration()){
            await schedule.setDuration$java_lang_Integer(fields.duration());
        }
        if (schedule.getDurationUnit() !== /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })(fields.parsedDurationUnit())){
            await schedule.setDurationUnit$dtps_DurationUnit(/* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })(fields.parsedDurationUnit()));
        }
        if (schedule.getRepeatEvery() !== fields.repeatEvery()){
            await schedule.setRepeatEvery$java_lang_Integer(fields.repeatEvery());
        }
        if (schedule.getRepeatUnit() !== /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })(fields.parsedRepeatUnit())){
            await schedule.setRepeatUnit$dtps_RepeatUnit(/* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })(fields.parsedRepeatUnit()));
        }
        if (!(schedule.getStartTime() === startTime)){
            await schedule.setStartTime$java_lang_String(startTime);
        }
        if (schedule.isApplyToMonitoring() !== applyToMonitoring){
            await schedule.setApplyToMonitoring$java_lang_Boolean(applyToMonitoring);
        }
        if (schedule.isExactTimeSpecified() !== confirmed){
            await schedule.setExactTimeSpecified$java_lang_Boolean(confirmed);
        }
    }

    /**
     * @return {Optional} the new schedule, unconfirmed; empty if the fields are refused
     * @param {ScheduleRequest} request
     * @param {boolean} applyToMonitoring
     */
    public async create(request: ScheduleRequest, applyToMonitoring: boolean): Promise<(Schedule | null)> {
        {
            const problem: (string | null) = await request.problem();
            if ((problem != null)){
                ScheduleService.LOG_$LI$().warn("No schedule created: {}", ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(problem));
                return null;
            }
            const schedule: (Schedule | null) = await (await DtpsManager.scheduleBuilder()).description(request.description()).machine(request.machine()).duration(request.duration()).durationUnit(/* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })(request.parsedDurationUnit())).repeatEvery(request.repeatEvery()).repeatUnit(/* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })(request.parsedRepeatUnit())).startTime(request.startTime()).exactTimeSpecified(false).applyToMonitoring(applyToMonitoring).build();
            /* ifPresentOrElse */((v, action, emptyAction) => { if (v != null) (action)(v); else (emptyAction)(); })(schedule, (created) => ScheduleService.LOG_$LI$().info("Created schedule {} for {}", created.getGemId(), created.getMachine()), () => ScheduleService.LOG_$LI$().error("The schedule could not be built"));
            if (applyToMonitoring && (schedule != null)){
                (target => (typeof target === 'function') ? target() : (<any>target).run())(this.maintenanceTransfer);
            }
            return schedule;
        };
    }
}
ScheduleService["__class"] = "dtps.schedules.ScheduleService";




import { ScheduleRequest } from 'dtps/schedules/ScheduleRequest';


import { SaveSchedule } from 'dtps/commands/SaveSchedule';


import { CreateSchedule } from 'dtps/commands/CreateSchedule';


import { Schedule } from 'dtps/Schedule';


import { DtpsManager } from 'dtps/DtpsManager';


import { DomainWriter } from 'dtps/DomainWriter';

