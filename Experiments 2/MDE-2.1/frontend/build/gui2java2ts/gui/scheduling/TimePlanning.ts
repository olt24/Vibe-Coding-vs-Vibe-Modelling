/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { Schedule } from 'dtps/Schedule';
import { ScheduleAllObserver } from 'dtps/ScheduleAllObserver';
import { MaintenanceTimeline } from '../logic/MaintenanceTimeline';
import { ScheduleDates } from '../logic/ScheduleDates';
import { ScheduleForm } from '../logic/ScheduleForm';
import { TimelineText } from '../logic/TimelineText';
import { TimeSeriesBuilder } from '@umlp/charts';
import { TimeSeriesData } from '@umlp/charts';
import { TimeSeriesDataBuilder } from '@umlp/charts';
import { TimeSeriesDataPointBuilder } from '@umlp/charts';
import { Option } from '@umlp/input';
import { TimePlanningTOP } from './TimePlanningTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { TimePlanningComponent, config } from 'gui/scheduling/TimePlanningComponent';
import { OnDestroy } from '@angular/core';
import { GemListUtil } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
/**
 * The time-planning view, a prototype (SRS SCH-9): a simulated hourly throughput timeline of the current
 * month for the chosen machine, its best and second-best maintenance hour, a draft and all schedules.
 * The numbers are {@link MaintenanceTimeline}, the texts {@link TimelineText}. Nothing is stored: the
 * chosen machine and the draft are page parameters, and applying an hour sets only the draft: no
 * schedule is created or changed and no command is sent. The schedules are read in plain Java, which
 * the view does not observe, so every schedule is watched and the list is handed on when one changes.
 * @class
 * @extends TimePlanningTOP
 */
export class TimePlanning extends TimePlanningComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.TimePlanning" + this.uniqueIdentifier);
    }

    /*private*/ machineOptions: Array<Option>;

    /*private*/ watched: Array<Schedule>;

    /*private*/ year: number;

    /*private*/ month: number;

    /*private*/ timeline: MaintenanceTimeline;

    /*private*/ timelineOf: string;

    /*private*/ chart: TimeSeriesData;

    /**
     * 
     */
    public async init() {
        this.machineOptions = <any>([]);
        for(let i: number = 0; i < ScheduleForm.MACHINE_KEYS_$LI$().length; i++) {{
            /* add */(this.machineOptions.push(new Option(ScheduleForm.MACHINE_KEYS_$LI$()[i], ScheduleForm.MACHINE_NAMES_$LI$()[i]))>0);
        };}
        const today: number[] = ScheduleDates.parseDate(this.todayText());
        this.year = today[0];
        this.month = today[1];
        this.setMachineEntryInternal(ScheduleForm.MACHINE_KEYS_$LI$()[0]);
        this.setDraftTextInternal("");
        await super.init();
    }

    /**
     * Today's date as yyyy-MM-dd in the browser's local time; a test gives the page another one. The
     * body is the browser's own Date: the translation of java.util.Date's month is not usable.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    todayText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const d = new Date(); const two = (n: number): string => (n < 10 ? '0' : '') + n; return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
    }

    /**
     * 
     * @param {Schedule} schedule
     */
    public async notifyScheduleAdded(schedule: Schedule) {
        await this.setSchedules((await GemListUtil.toArraySync((await this.currentSchedules()))));
    }

    /**
     * 
     * @param {number} gemId
     */
    public async notifyScheduleDeleted(gemId: number) {
        await this.setSchedules((await GemListUtil.toArraySync((await this.currentSchedules()))));
    }

    /**
     * Whenever the schedules are set, new ones are watched.
     * @param {Schedule[]} val
     */
    public async setSchedules(val: Array<Schedule>) {
        await super.setSchedules(val);
        await this.watchNewSchedules();
    }

    /**
     * The loaded schedules are set this way, not through the public setter.
     * @param {Schedule[]} val
     */
    async setSchedulesInternal(val: Array<Schedule>) {
        await super.setSchedulesInternal(val);
        await this.watchNewSchedules();
    }

    /*private*/ async watchNewSchedules() {
        if ((await GemListUtil.toArraySync(await this.getSchedules())) == null){
            return;
        }
        {
            let array = (await GemListUtil.toArraySync(await this.getSchedules()));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                    if (!/* contains */(this.watched.indexOf(<any>(schedule)) >= 0)){
                        /* add */(this.watched.push(schedule)>0);
                        await schedule.addObserver(new ScheduleAllObserver(async (event) => await this.setSchedules((await GemListUtil.toArraySync((await this.currentSchedules()))))));
                    }
                }
            }
        }
    }

    /**
     * A new instance of all schedules the client knows: always start from the manager, not from the page's copy.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     * @private
     */
    /*private*/ async currentSchedules(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return <any>((await GemListUtil.toArraySync(await DtpsManager.getScheduleList())).slice(0));
    }

    /**
     * The lines of all schedules by order of creation.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getScheduleLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await TimelineText.scheduleLines((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))))));
    }

    public getMachineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return this.machineOptions;
    }

    /**
     * The index of the chosen machine in line order, -1 while there is no valid choice.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {number}
     * @private
     */
    /*private*/ machineIndex(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        const key: string = __regObsToStateVar(this.getMachineEntry(__regObsToDomainObj, __regObsToStateVar), "_machineEntry");
        for(let i: number = 0; i < ScheduleForm.MACHINE_KEYS_$LI$().length; i++) {{
            if (ScheduleForm.MACHINE_KEYS_$LI$()[i] === key){
                return i;
            }
        };}
        return -1;
    }

    /**
     * The timeline of the chosen machine; the same object while the machine is the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MaintenanceTimeline}
     * @private
     */
    /*private*/ currentTimeline(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MaintenanceTimeline {
        const index: number = this.machineIndex(__regObsToDomainObj, __regObsToStateVar);
        if (index < 0 || this.month === 0){
            return this.timeline;
        }
        const key: string = index + "|" + this.year + "|" + this.month;
        if (this.timeline == null || !(key === this.timelineOf)){
            this.timeline = new MaintenanceTimeline(index, this.year, this.month);
            this.timelineOf = key;
            this.chart = null;
        }
        return this.timeline;
    }

    /**
     * One point per hour of the month, drawn as a line; the same data while the machine is the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {TimeSeriesData}
     */
    public getTimelineChart(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): TimeSeriesData {
        const current: MaintenanceTimeline = this.currentTimeline(__regObsToDomainObj, __regObsToStateVar);
        if (this.chart == null && current != null){
            const series: TimeSeriesBuilder = new TimeSeriesBuilder().identifier(1).name(TimelineText.seriesName(ScheduleForm.machineName(__regObsToStateVar(this.getMachineEntry(__regObsToDomainObj, __regObsToStateVar), "_machineEntry")))).color(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("#00549F"));
            for(let h: number = 0; h < current.getHours(); h++) {{
                series.addDatapoints(new TimeSeriesDataPointBuilder().timestamp(/* of */new Date(Date.UTC(
this.year, 
this.month - 1, 
MaintenanceTimeline.dayOf(h)
, MaintenanceTimeline.hourOfDay(h)
, 0
, 0
, 0
))
).value(current.throughputAt(h)));
            };}
            const data: TimeSeriesDataBuilder = new TimeSeriesDataBuilder();
            data.addSeries(series);
            this.chart = data;
        }
        return this.chart;
    }

    public getBestText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const current: MaintenanceTimeline = this.currentTimeline(__regObsToDomainObj, __regObsToStateVar);
        return current == null ? "" : TimelineText.bestText(current);
    }

    public getSecondText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const current: MaintenanceTimeline = this.currentTimeline(__regObsToDomainObj, __regObsToStateVar);
        return current == null ? "" : TimelineText.secondText(current);
    }

    public getDraftLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDraftText(__regObsToDomainObj, __regObsToStateVar), "_draftText").length === 0 ? TimelineText.NO_DRAFT : __regObsToStateVar(this.getDraftText(__regObsToDomainObj, __regObsToStateVar), "_draftText");
    }

    public applyBest(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.apply(true);
    }

    public applySecond(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.apply(false);
    }

    /**
     * The draft is page state only: nothing is created, saved or sent.
     * @param {boolean} best
     * @private
     */
    /*private*/ apply(best: boolean) {
        const current: MaintenanceTimeline = this.currentTimeline();
        if (current == null){
            return;
        }
        const hour: number = best ? current.getBestHour() : current.getSecondHour();
        this.setDraftText(TimelineText.draftText(ScheduleForm.machineName(this.getMachineEntry()), current, hour));
    }

    public clearDraft(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setDraftText("");
    }

    constructor() {
        super();
        this.machineOptions = <any>([]);
        this.watched = <any>([]);
        this.year = 0;
        this.month = 0;
        this.timeline = null;
        this.timelineOf = "";
        this.chart = null;
    }
}
TimePlanning["__class"] = "gui.scheduling.TimePlanning";
TimePlanning["__interfaces"] = ["dtps.DtpsObserver"];




