/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { CalendarMath } from '../logic/CalendarMath';
import { MonthView } from '../logic/MonthView';
import { ScheduleCsv } from '../logic/ScheduleCsv';
import { ScheduleInput } from '../logic/ScheduleInput';
import { ScheduleLists } from '../logic/ScheduleLists';
import { Timeline } from '../logic/Timeline';
import { TimeSeries } from '@umlp/charts';
import { TimeSeriesData } from '@umlp/charts';
import { TimeSeriesDataPoint } from '@umlp/charts';
import { TimeSeriesEvent } from '@umlp/charts';
import { Option } from '@umlp/input';
import { Component } from '@angular/core';
import { TimePlanningTOP } from './TimePlanningTOP';
import { StringHelper } from '@umlp/commonj2ts';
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
export class TimePlanning extends TimePlanningComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.TimePlanning" + this.uniqueIdentifier);
    }

    /**
     * The machine and month of the timeline kept here.
     */
    /*private*/ computedFor: string;

    /*private*/ computed: Timeline;

    /**
     * The machine and month of the chart data kept here.
     */
    /*private*/ chartFor: string;

    /*private*/ chartData: TimeSeriesData;

    /**
     * 
     */
    public async init() {
        await super.init();
        const now: string = this.now();
        this.setMonth(MonthView.monthOf(now.substring(0, 10)));
    }

    /**
     * The local date and time as {@code yyyy-MM-ddTHH:mm} (interpretation I-7); tests replace it.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    now(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const time: Date = ((() => { 
  const now = new Date(); 
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds())); 
})())
;
        return CalendarMath.formatDate(/* getYear */new Date(time)
.getUTCFullYear()
, /* getMonthValue */(
new Date(time)
.getUTCMonth() + 1)
, /* getDayOfMonth */new Date(time)
.getUTCDate()
) + "T" + CalendarMath.formatTime(/* getHour */new Date(time)
.getUTCHours()
 * 60 + /* getMinute */new Date(time)
.getUTCMinutes()
);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getMachineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        const options: Array<Option> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await ScheduleInput.machineKeys()));
            for(let index = 0; index < array.length; index++) {
                let key = array[index];
                {
                    /* add */(options.push(new Option(key, await MonthView.machineName(key)))>0);
                }
            }
        }
        return options;
    }

    /**
     * 
     * @param {string} machine
     * @param {string} month
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getTimelineTitle(machine: string, month: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return "Throughput per hour, " + await MonthView.machineName(machine) + ", " + MonthView.title(month);
    }

    /**
     * One line of the throughput; the same object as long as machine and month stay, so that it is drawn once.
     * @param {string} machine
     * @param {string} month
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {TimeSeriesData}
     */
    public async getChartData(machine: string, month: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        const key: string = machine + " " + month;
        if (key === this.chartFor){
            return this.chartData;
        }
        const timeline: Timeline = await this.timeline(machine, month, __regObsToDomainObj, __regObsToStateVar);
        const data: TimeSeriesData = timeline == null ? null : await this.series(timeline, __regObsToDomainObj, __regObsToStateVar);
        if (!(key === this.chartFor)){
            this.chartData = data;
            this.chartFor = key;
        }
        return this.chartData;
    }

    /**
     * 
     * @param {string} machine
     * @param {string} month
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getBestText(machine: string, month: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const timeline: Timeline = await this.timeline(machine, month, __regObsToDomainObj, __regObsToStateVar);
        return timeline == null ? "" : "Best: " + timeline.describe(timeline.best);
    }

    /**
     * 
     * @param {string} machine
     * @param {string} month
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getSecondText(machine: string, month: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const timeline: Timeline = await this.timeline(machine, month, __regObsToDomainObj, __regObsToStateVar);
        return timeline == null ? "" : "Second best: " + timeline.describe(timeline.second);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async applyBest(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => {
            const timeline: Timeline = await this.timeline(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"), __regObsToDomainObj, __regObsToStateVar);
            if (timeline != null){
                await this.note(timeline.when(timeline.best));
            }
        };
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async applySecond(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => {
            const timeline: Timeline = await this.timeline(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"), __regObsToDomainObj, __regObsToStateVar);
            if (timeline != null){
                await this.note(timeline.when(timeline.second));
            }
        };
    }

    /**
     * 
     * @param {string} drafts
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async hasNoDraft(drafts: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return /* isEmpty */((await GemListUtil.toArraySync((await this.getDraftLines(drafts, __regObsToDomainObj, __regObsToStateVar)))).length == 0);
    }

    /**
     * 
     * @param {string} drafts
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getDraftLines(drafts: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const lines: Array<string> = <any>([]);
        if (drafts != null && !/* isEmpty */(drafts.length === 0)){
            {
                let array = StringHelper.split(drafts, "\n");
                for(let index = 0; index < array.length; index++) {
                    let line = array[index];
                    {
                        /* add */(lines.push(line)>0);
                    }
                }
            }
        }
        return lines;
    }

    /**
     * 
     * @param {Schedule[]} schedules
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async getListed(schedules: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return (await GemListUtil.toArraySync(await ScheduleCsv.inOrderOfCreation(schedules)));
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getScheduleLine(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(schedule);
        return await MonthView.machineName(__regObsToStateVar(schedule.getMachine(), "_machine")) + ": " + schedule.getDescription() + ", from " + ScheduleLists.startText(schedule) + ", " + ScheduleLists.durationText(schedule) + ", " + ScheduleLists.intervalText(schedule) + (schedule.isExactTimeSpecified() ? ", confirmed" : ", unconfirmed");
    }

    /**
     * Notes a draft of the chosen machine, once. It is page state: nothing is stored or sent.
     * @param {string} when
     * @private
     */
    /*private*/ async note(when: string) {
        const draft: string = await MonthView.machineName(this.getMachine()) + ": " + when;
        const lines: Array<string> = (await GemListUtil.toArraySync(await this.getDraftLines(this.getDrafts())));
        if (!/* contains */(lines.indexOf(<any>(draft)) >= 0)){
            this.setDrafts(/* isEmpty */(lines.length == 0) ? draft : this.getDrafts() + "\n" + draft);
        }
    }

    /*private*/ async timeline(machine: string, month: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Timeline> {
        const key: string = machine + " " + month;
        if (key === this.computedFor){
            return this.computed;
        }
        const timeline: Timeline = await Timeline.of(machine, month);
        this.computed = timeline;
        this.computedFor = key;
        return timeline;
    }

    /*private*/ async series(timeline: Timeline, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        const points: Array<TimeSeriesDataPoint> = <any>([]);
        for(let index = 0; index < timeline.hours.length; index++) {
            let hour = timeline.hours[index];
            {
                const start: Date = /* of */new Date(Date.UTC(
timeline.year, 
timeline.month - 1, 
hour.day
, hour.hour
, 0
, 0
, 0
))
;
                /* add */(points.push(new TimeSeriesDataPoint(start, <number>hour.throughput))>0);
            }
        }
        const lines: Array<TimeSeries> = <any>([]);
        /* add */(lines.push(new TimeSeries(1, "Throughput", ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("#2f6fdf"), false, false, points))>0);
        const events: Array<TimeSeriesEvent> = <any>([]);
        return new TimeSeriesData(lines, events);
    }

    constructor() {
        super();
        if (this.computedFor === undefined) { this.computedFor = null; }
        if (this.computed === undefined) { this.computed = null; }
        if (this.chartFor === undefined) { this.chartFor = null; }
        if (this.chartData === undefined) { this.chartData = null; }
    }
}
TimePlanning["__class"] = "gui.scheduling.TimePlanning";
TimePlanning["__interfaces"] = ["dtps.DtpsObserver"];




