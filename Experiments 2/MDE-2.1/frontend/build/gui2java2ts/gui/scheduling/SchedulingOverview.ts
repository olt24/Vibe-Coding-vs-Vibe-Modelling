/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { Schedule } from 'dtps/Schedule';
import { ScheduleAllObserver } from 'dtps/ScheduleAllObserver';
import { SchedulingService } from 'dtps/SchedulingService';
import { ScheduleCalendar } from '../logic/ScheduleCalendar';
import { ScheduleCsv } from '../logic/ScheduleCsv';
import { ScheduleDates } from '../logic/ScheduleDates';
import { ScheduleForm } from '../logic/ScheduleForm';
import { ScheduleLists } from '../logic/ScheduleLists';
import { SimulationForm } from '../logic/SimulationForm';
import { SlotSuggestions } from '../logic/SlotSuggestions';
import { UiConstants } from '../logic/UiConstants';
import { GemLineChartData } from '@umlp/charts';
import { GemLineChartDataBuilder } from '@umlp/charts';
import { GemLineChartEntryBuilder } from '@umlp/charts';
import { Option } from '@umlp/input';
import { SchedulingOverviewTOP } from './SchedulingOverviewTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SchedulingOverviewComponent, config } from 'gui/scheduling/SchedulingOverviewComponent';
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
 * The create form, the month calendar with the two lists beside it, the dialog with the details and the
 * edit form of a schedule, and the CSV export. The checks, the dates, the lists and the texts are in
 * {@code gui.logic}; the calendar's days are drawn by {@link CalendarDay}, the details by
 * {@link ScheduleDetails}. The lists and the calendar read the schedules in plain Java, which the view
 * does not observe: every schedule is watched, and when one changes the list is handed on again.
 * @class
 * @extends SchedulingOverviewTOP
 */
export class SchedulingOverview extends SchedulingOverviewComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
    }

    /*private*/ machineOptions: Array<Option>;

    /*private*/ durationUnitOptions: Array<Option>;

    /*private*/ repeatUnitOptions: Array<Option>;

    /*private*/ weekdays: Array<string>;

    /*private*/ days: Array<string>;

    /*private*/ daysOf: number;

    /*private*/ problemLines: Array<string>;

    /*private*/ problemLinesOf: string;

    /*private*/ editMachineOptions: Array<Option>;

    /*private*/ editDurationUnitOptions: Array<Option>;

    /*private*/ editRepeatUnitOptions: Array<Option>;

    /*private*/ watched: Array<Schedule>;

    /*private*/ confirmedShown: Array<Schedule>;

    /*private*/ unconfirmedShown: Array<Schedule>;

    /*private*/ selection: Array<Schedule>;

    /*private*/ profileChart: GemLineChartData;

    /*private*/ profileChartOf: string;

    /*private*/ suggestions: Array<string>;

    /*private*/ editProblemLines: Array<string>;

    /*private*/ editProblemLinesOf: string;

    /**
     * 
     */
    public async init() {
        this.machineOptions = <any>([]);
        /* add */(this.machineOptions.push(new Option("", ""))>0);
        for(let i: number = 0; i < ScheduleForm.MACHINE_KEYS_$LI$().length; i++) {{
            /* add */(this.machineOptions.push(new Option(ScheduleForm.MACHINE_KEYS_$LI$()[i], ScheduleForm.MACHINE_NAMES_$LI$()[i]))>0);
        };}
        this.durationUnitOptions = (await GemListUtil.toArraySync(await SchedulingOverview.options((await GemListUtil.toArraySync((await ScheduleForm.durationUnitTexts()))))));
        this.repeatUnitOptions = (await GemListUtil.toArraySync(await SchedulingOverview.options((await GemListUtil.toArraySync((await ScheduleForm.repeatUnitTexts()))))));
        await this.freshEditOptions("", "", "");
        this.weekdays = (await GemListUtil.toArraySync(await ScheduleCalendar.weekdayTexts()));
        const today: number[] = ScheduleDates.parseDate(this.todayText());
        this.setYearInternal(today[0]);
        this.setMonthInternal(today[1]);
        this.clearForm();
        this.setMessageTextInternal("");
        this.setDetailsOpenInternal(false);
        this.setSelectedScheduleIdInternal("");
        this.setEditingInternal(false);
        this.setEditDescriptionInternal("");
        this.setEditMachineInternal("");
        this.setEditDateInternal("");
        this.setEditTimeInternal("");
        this.setEditDurationInternal("");
        this.setEditDurationUnitInternal("");
        this.setEditEveryInternal("");
        this.setEditRepeatUnitInternal("");
        this.setEditApplyInternal(false);
        this.setEditMessageInternal("");
        this.setPeakStartEntryInternal(SlotSuggestions.DEFAULT_WINDOW_START);
        this.setPeakEndEntryInternal(SlotSuggestions.DEFAULT_WINDOW_END);
        this.setPickedTimeInternal("");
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
     * The browser's local time as minutes since 1970-01-01 00:00 local time; a test gives the page
     * another one. The body is the browser's own Date, as with {@link #todayText()}.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {number}
     */
    nowMinutes(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        const d = new Date(); return Math.floor(d.getTime() / 60000) - d.getTimezoneOffset();
    }

    /**
     * A schedule was created. The page redraws only when a parameter notifies, and a new element of the
     * loaded list does not: the list is handed on as a new instance, copied from the manager (a copy of
     * the page's own copy would miss schedules created since).
     * @param {Schedule} schedule
     */
    public async notifyScheduleAdded(schedule: Schedule) {
        await this.setSchedules((await GemListUtil.toArraySync((await this.currentSchedules()))));
    }

    /**
     * A schedule was deleted: the views drop it, and the details of a schedule that is gone close.
     * @param {number} gemId
     */
    public async notifyScheduleDeleted(gemId: number) {
        await this.setSchedules((await GemListUtil.toArraySync((await this.currentSchedules()))));
        if (/* size */(<number>(await GemListUtil.toArraySync((await this.getSelection()))).length) === 0){
            this.setEditing(false);
            this.setDetailsOpen(false);
        }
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
                        await schedule.addObserver(new ScheduleAllObserver(async (event) => await this.refresh()));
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
     * A watched schedule changed: the calendar and the lists are recomputed from a new list.
     * @private
     */
    /*private*/ async refresh() {
        await this.setSchedules((await GemListUtil.toArraySync((await this.currentSchedules()))));
    }

    /**
     * The confirmed schedules by next occurrence; the same list while the schedules in it are the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async getConfirmedSchedules(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        const fresh: Array<Schedule> = (await GemListUtil.toArraySync(await ScheduleLists.confirmed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), this.nowMinutes(__regObsToDomainObj, __regObsToStateVar), UiConstants.PREVIEW_COUNT)));
        if (!await ScheduleLists.sameSchedules(fresh, this.confirmedShown)){
            this.confirmedShown = fresh;
        }
        return this.confirmedShown;
    }

    /**
     * The unconfirmed schedules in the order of their creation.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async getUnconfirmedSchedules(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        const fresh: Array<Schedule> = (await GemListUtil.toArraySync(await ScheduleLists.unconfirmed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), UiConstants.PREVIEW_COUNT)));
        if (!await ScheduleLists.sameSchedules(fresh, this.unconfirmedShown)){
            this.unconfirmedShown = fresh;
        }
        return this.unconfirmedShown;
    }

    public confirmedText(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return ScheduleLists.confirmedText(schedule, this.nowMinutes(__regObsToDomainObj, __regObsToStateVar));
    }

    public unconfirmedText(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return ScheduleLists.unconfirmedText(schedule);
    }

    /**
     * A confirmed entry opens the details of its schedule.
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async openSchedule(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(schedule);
        return async (event) => await this.openDetails("" + schedule.getGemId(), false);
    }

    /**
     * The action of an unconfirmed entry: the schedule opens in the edit form.
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async editSchedule(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(schedule);
        return async (event) => await this.openDetails("" + schedule.getGemId(), true);
    }

    /**
     * The calendar reports the selected occurrence by the identifier of its schedule.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async openOccurrence(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: string) => void> {
        return async (id) => await this.openDetails(id, false);
    }

    /*private*/ async openDetails(id: string, edit: boolean) {
        this.setSelectedScheduleId(id);
        this.setDetailsOpen(true);
        this.setEditing(false);
        this.setEditMessage("");
        const chosen: Array<Schedule> = (await GemListUtil.toArraySync(await this.getSelection()));
        if (/* size */(<number>chosen.length) === 0){
            this.setDetailsOpen(false);
        } else if (edit){
            await this.fillEditForm(/* get */chosen[0]);
        }
    }

    public closeDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => {
            this.setDetailsOpen(false);
            this.setEditing(false);
        };
    }

    /**
     * The schedule of the details, none or one; the same list while the choice is the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async getSelection(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        const chosen: Array<Schedule> = <any>([]);
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSchedules(__regObsToDomainObj, __regObsToStateVar), "_schedules"))) != null){
            for (let schedule of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSchedules(__regObsToDomainObj, __regObsToStateVar), "_schedules"))))) {
                __regObsToDomainObj(schedule);
                {
                    if (("" + schedule.getGemId()) === __regObsToStateVar(this.getSelectedScheduleId(__regObsToDomainObj, __regObsToStateVar), "_selectedScheduleId")){
                        /* add */(chosen.push(schedule)>0);
                    }
                }
            }
        }
        if (!await ScheduleLists.sameSchedules(chosen, this.selection)){
            this.selection = chosen;
        }
        return this.selection;
    }

    public async startEdit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => {
            const chosen: Array<Schedule> = (await GemListUtil.toArraySync(await this.getSelection(__regObsToDomainObj, __regObsToStateVar)));
            if (/* size */(<number>chosen.length) > 0){
                await this.fillEditForm(__regObsToDomainObj(/* get */chosen[0]));
            }
        };
    }

    /**
     * The option lists of the edit form's dropdowns, with the value to show first. A dropdown that is
     * built selects its first option and reports it, so the first one must be the value that is shown:
     * built with the empty choice first it would clear what the form was filled with.
     * @param {string} machine
     * @param {string} durationUnit
     * @param {string} repeatUnit
     * @private
     */
    /*private*/ async freshEditOptions(machine: string, durationUnit: string, repeatUnit: string) {
        this.editMachineOptions = <any>([]);
        if (machine.length === 0){
            /* add */(this.editMachineOptions.push(new Option("", ""))>0);
        } else {
            /* add */(this.editMachineOptions.push(new Option(machine, ScheduleForm.machineName(machine)))>0);
        }
        for(let i: number = 0; i < ScheduleForm.MACHINE_KEYS_$LI$().length; i++) {{
            if (!(ScheduleForm.MACHINE_KEYS_$LI$()[i] === machine)){
                /* add */(this.editMachineOptions.push(new Option(ScheduleForm.MACHINE_KEYS_$LI$()[i], ScheduleForm.MACHINE_NAMES_$LI$()[i]))>0);
            }
        };}
        this.editDurationUnitOptions = (await GemListUtil.toArraySync(await SchedulingOverview.optionsFirst((await GemListUtil.toArraySync((await ScheduleForm.durationUnitTexts()))), durationUnit)));
        this.editRepeatUnitOptions = (await GemListUtil.toArraySync(await SchedulingOverview.optionsFirst((await GemListUtil.toArraySync((await ScheduleForm.repeatUnitTexts()))), repeatUnit)));
    }

    /*private*/ static async optionsFirst(texts: Array<string>, first: string): Promise<Array<Option>> {
        const options: Array<Option> = <any>([]);
        /* add */(options.push(new Option(first, first))>0);
        for(let index = 0; index < texts.length; index++) {
            let text = texts[index];
            {
                if (!(text === first)){
                    /* add */(options.push(new Option(text, text))>0);
                }
            }
        }
        return options;
    }

    /*private*/ async fillEditForm(schedule: Schedule) {
        await this.freshEditOptions(schedule.getMachine(), ScheduleCalendar.durationUnitText(schedule), ScheduleCalendar.unitText(schedule));
        this.setEditDescription(schedule.getDescription());
        this.setEditMachine(schedule.getMachine());
        this.setEditDate(ScheduleForm.dateOfStart(schedule.getStartTime()));
        this.setEditTime(ScheduleForm.timeOfStart(schedule.getStartTime()));
        this.setEditDuration("" + schedule.getDuration());
        this.setEditDurationUnit(ScheduleCalendar.durationUnitText(schedule));
        this.setEditEvery("" + schedule.getRepeatEvery());
        this.setEditRepeatUnit(ScheduleCalendar.unitText(schedule));
        this.setEditApply(schedule.isApplyToMonitoring());
        this.setEditMessage("");
        this.setPeakStartEntry(SlotSuggestions.DEFAULT_WINDOW_START);
        this.setPeakEndEntry(SlotSuggestions.DEFAULT_WINDOW_END);
        this.setPickedTime("");
        this.setEditing(true);
    }

    public cancelEdit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => {
            this.setEditing(false);
            this.setEditMessage("");
            this.setPickedTime("");
        };
    }

    /**
     * Saves what the form holds: the checks of a create and a real time of day; nothing is sent if one
     * fails. The save says that a time was picked while the form's time is the one that a suggested slot gave.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async saveEdit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => await this.save();
    }

    /*private*/ async save() {
        const chosen: Array<Schedule> = (await GemListUtil.toArraySync(await this.getSelection()));
        if (/* size */(<number>chosen.length) === 0){
            return;
        }
        const problems: Array<string> = (await GemListUtil.toArraySync(await ScheduleForm.saveProblems(this.getEditDescription(), this.getEditMachine(), this.getEditDate(), this.getEditTime(), this.getEditDuration(), this.getEditDurationUnit(), this.getEditEvery(), this.getEditRepeatUnit())));
        if (/* size */(<number>problems.length) > 0){
            this.setEditMessage((await SchedulingOverview.join(problems)));
            return;
        }
        const saved: boolean = await (await SchedulingService.executeSaveSchedule(/* get */chosen[0].getGemId(), this.getEditDescription().trim(), this.getEditMachine(), ScheduleForm.dateOf(this.getEditDate()), ScheduleForm.timeOf(this.getEditTime()), (<number>SimulationForm.parseWhole(this.getEditDuration())|0), this.getEditDurationUnit(), (<number>SimulationForm.parseWhole(this.getEditEvery())|0), this.getEditRepeatUnit(), this.isEditApply(), this.isPickedTime())).wasSuccessful();
        if (saved){
            this.setEditing(false);
            this.setEditMessage("");
            this.setPickedTime("");
        } else {
            this.setEditMessage("The schedule could not be saved.");
        }
    }

    public async deleteSelected(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => await this.delete();
    }

    /*private*/ async delete() {
        const chosen: Array<Schedule> = (await GemListUtil.toArraySync(await this.getSelection()));
        if (/* size */(<number>chosen.length) === 0){
            return;
        }
        if (await (await SchedulingService.executeDeleteSchedule(/* get */chosen[0].getGemId())).wasSuccessful()){
            this.setEditMessage("");
            this.setEditing(false);
            this.setDetailsOpen(false);
        } else {
            this.setEditMessage("The schedule could not be deleted.");
        }
    }

    /**
     * Whether the time of day in the form is the start of the slot that was picked, and has not been changed since.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     * @private
     */
    /*private*/ isPickedTime(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.getPickedTime(__regObsToDomainObj, __regObsToStateVar), "_pickedTime") != null && __regObsToStateVar(this.getPickedTime(__regObsToDomainObj, __regObsToStateVar), "_pickedTime").length > 0 && (__regObsToStateVar(this.getPickedTime(__regObsToDomainObj, __regObsToStateVar), "_pickedTime") === ScheduleForm.timeOf(__regObsToStateVar(this.getEditTime(__regObsToDomainObj, __regObsToStateVar), "_editTime")));
    }

    /**
     * The suggested slots for the duration and unit in the form and the peak window, best first; the
     * same list while the texts are the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getSuggestions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const fresh: Array<string> = (await GemListUtil.toArraySync(await SlotSuggestions.suggestionTexts(ScheduleForm.timeOf(__regObsToStateVar(this.getPeakStartEntry(__regObsToDomainObj, __regObsToStateVar), "_peakStartEntry")), ScheduleForm.timeOf(__regObsToStateVar(this.getPeakEndEntry(__regObsToDomainObj, __regObsToStateVar), "_peakEndEntry")), __regObsToStateVar(this.getEditDuration(__regObsToDomainObj, __regObsToStateVar), "_editDuration"), __regObsToStateVar(this.getEditDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_editDurationUnit"))));
        if (!await ScheduleCalendar.sameTexts(fresh, this.suggestions)){
            this.suggestions = fresh;
        }
        return this.suggestions;
    }

    public suggestionLabel(suggestion: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return SlotSuggestions.suggestionLabel(suggestion);
    }

    /**
     * Picking a slot sets only the time of day of the start; the save then says that a time was picked.
     * @param {string} suggestion
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public pickSuggestion(suggestion: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => {
            const start: number = SlotSuggestions.suggestionStart(suggestion);
            if (start >= 0){
                const time: string = SlotSuggestions.timeText(start);
                this.setEditTime(time);
                this.setPickedTime(time);
            }
        };
    }

    /**
     * Empty while the window is two real times of day; otherwise what is wrong with it.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getSuggestionNote(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const valid: boolean = SlotSuggestions.minuteOfDay(ScheduleForm.timeOf(__regObsToStateVar(this.getPeakStartEntry(__regObsToDomainObj, __regObsToStateVar), "_peakStartEntry"))) >= 0 && SlotSuggestions.minuteOfDay(ScheduleForm.timeOf(__regObsToStateVar(this.getPeakEndEntry(__regObsToDomainObj, __regObsToStateVar), "_peakEndEntry"))) >= 0;
        return valid ? "" : "The peak window needs two times of day (HH:mm): no slot is suggested.";
    }

    /**
     * The daily throughput profile and the peak window, 96 points every 15 minutes. The same object while
     * the window is the same; a window that is not valid keeps the chart of the last valid one.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemLineChartData}
     */
    public async getProfileChart(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        const start: string = ScheduleForm.timeOf(__regObsToStateVar(this.getPeakStartEntry(__regObsToDomainObj, __regObsToStateVar), "_peakStartEntry"));
        const end: string = ScheduleForm.timeOf(__regObsToStateVar(this.getPeakEndEntry(__regObsToDomainObj, __regObsToStateVar), "_peakEndEntry"));
        const from: number = SlotSuggestions.minuteOfDay(start);
        const to: number = SlotSuggestions.minuteOfDay(end);
        if (from >= 0 && to >= 0 && (this.profileChart == null || !((start + "|" + end) === this.profileChartOf))){
            const window: SlotSuggestions = new SlotSuggestions(from, to, SlotSuggestions.DEFAULT_SLOT_MINUTES);
            const data: GemLineChartDataBuilder = new GemLineChartDataBuilder();
            data.labels((await GemListUtil.toArraySync((await SlotSuggestions.pointLabels()))));
            data.addEntries(new GemLineChartEntryBuilder().label("Throughput").data((await GemListUtil.toArraySync((await window.profilePoints())))).borderColor("#00549F").backgroundColor("#00549F").pointBackgroundColor("#00549F"));
            data.addEntries(new GemLineChartEntryBuilder().label("Peak window").data((await GemListUtil.toArraySync((await window.windowPoints())))).borderColor("#CC071E").backgroundColor("#CC071E").pointBackgroundColor("#CC071E"));
            this.profileChart = data;
            this.profileChartOf = start + "|" + end;
        }
        return this.profileChart;
    }

    /**
     * The edit form offers the same choices as the create form, in lists of its own.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public getEditMachineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return this.editMachineOptions;
    }

    public getEditDurationUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return this.editDurationUnitOptions;
    }

    public getEditRepeatUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return this.editRepeatUnitOptions;
    }

    /**
     * The lines of the edit message; the same list while the text is the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getEditProblemLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const text: string = __regObsToStateVar(this.getEditMessage(__regObsToDomainObj, __regObsToStateVar), "_editMessage") == null ? "" : __regObsToStateVar(this.getEditMessage(__regObsToDomainObj, __regObsToStateVar), "_editMessage");
        if (!(text === this.editProblemLinesOf)){
            this.editProblemLinesOf = text;
            this.editProblemLines = <any>([]);
            if (text.length > 0){
                const lines: string[] = StringHelper.split(text, "\n");
                for(let index = 0; index < lines.length; index++) {
                    let line = lines[index];
                    {
                        /* add */(this.editProblemLines.push(line)>0);
                    }
                }
            }
        }
        return this.editProblemLines;
    }

    public getMachineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return this.machineOptions;
    }

    public getDurationUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return this.durationUnitOptions;
    }

    public getRepeatUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return this.repeatUnitOptions;
    }

    /*private*/ clearForm() {
        this.setDescriptionEntryInternal("");
        this.setMachineEntryInternal("");
        this.setDateEntryInternal("");
        this.setDurationEntryInternal("");
        this.setDurationUnitEntryInternal("");
        this.setEveryEntryInternal("");
        this.setRepeatUnitEntryInternal("");
    }

    public async createSchedule(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => await this.create();
    }

    /*private*/ async create() {
        const problems: Array<string> = (await GemListUtil.toArraySync(await ScheduleForm.problems(this.getDescriptionEntry(), this.getMachineEntry(), this.getDateEntry(), this.getDurationEntry(), this.getDurationUnitEntry(), this.getEveryEntry(), this.getRepeatUnitEntry())));
        if (/* size */(<number>problems.length) > 0){
            this.setMessageText((await SchedulingOverview.join(problems)));
            return;
        }
        const created: boolean = await (await SchedulingService.executeCreateSchedule(this.getDescriptionEntry().trim(), this.getMachineEntry(), ScheduleForm.dateOf(this.getDateEntry()), (<number>SimulationForm.parseWhole(this.getDurationEntry())|0), this.getDurationUnitEntry(), (<number>SimulationForm.parseWhole(this.getEveryEntry())|0), this.getRepeatUnitEntry())).wasSuccessful();
        if (created){
            this.setDescriptionEntry("");
            this.setMachineEntry("");
            this.setDateEntry("");
            this.setDurationEntry("");
            this.setDurationUnitEntry("");
            this.setEveryEntry("");
            this.setRepeatUnitEntry("");
            this.setMessageText("");
        } else {
            this.setMessageText("The schedule could not be created.");
        }
    }

    /**
     * The lines of the message text; the same list while the text is the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getProblemLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const text: string = __regObsToStateVar(this.getMessageText(__regObsToDomainObj, __regObsToStateVar), "_messageText") == null ? "" : __regObsToStateVar(this.getMessageText(__regObsToDomainObj, __regObsToStateVar), "_messageText");
        if (!(text === this.problemLinesOf)){
            this.problemLinesOf = text;
            this.problemLines = <any>([]);
            if (text.length > 0){
                const lines: string[] = StringHelper.split(text, "\n");
                for(let index = 0; index < lines.length; index++) {
                    let line = lines[index];
                    {
                        /* add */(this.problemLines.push(line)>0);
                    }
                }
            }
        }
        return this.problemLines;
    }

    public getMonthTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleCalendar.monthTitle(__regObsToStateVar(this.getYear(__regObsToDomainObj, __regObsToStateVar), "_year"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"));
    }

    public getWeekdays(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.weekdays;
    }

    /**
     * The days of the weeks that cover the shown month; the same list while the month is the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getDays(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const month: number = __regObsToStateVar(this.getYear(__regObsToDomainObj, __regObsToStateVar), "_year") * 100 + __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month");
        if (month !== this.daysOf){
            this.daysOf = month;
            this.days = (await GemListUtil.toArraySync(await ScheduleCalendar.days(__regObsToStateVar(this.getYear(__regObsToDomainObj, __regObsToStateVar), "_year"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"))));
        }
        return this.days;
    }

    public showPrevious(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => {
            const month: number[] = ScheduleCalendar.previous(__regObsToStateVar(this.getYear(__regObsToDomainObj, __regObsToStateVar), "_year"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"));
            this.setYear(month[0]);
            this.setMonth(month[1]);
        };
    }

    public showNext(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => {
            const month: number[] = ScheduleCalendar.next(__regObsToStateVar(this.getYear(__regObsToDomainObj, __regObsToStateVar), "_year"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"));
            this.setYear(month[0]);
            this.setMonth(month[1]);
        };
    }

    public showToday(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => {
            const today: number[] = ScheduleDates.parseDate(this.todayText(__regObsToDomainObj, __regObsToStateVar));
            this.setYear(today[0]);
            this.setMonth(today[1]);
        };
    }

    public getCsvFileName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleCsv.FILE_NAME;
    }

    public async getCsvText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await ScheduleCsv.text((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))));
    }

    /*private*/ static async options(texts: Array<string>): Promise<Array<Option>> {
        const options: Array<Option> = <any>([]);
        /* add */(options.push(new Option("", ""))>0);
        for(let index = 0; index < texts.length; index++) {
            let text = texts[index];
            {
                /* add */(options.push(new Option(text, text))>0);
            }
        }
        return options;
    }

    /*private*/ static async join(lines: Array<string>): Promise<string> {
        let text: string = "";
        for(let index = 0; index < lines.length; index++) {
            let line = lines[index];
            {
                text = text + (text.length === 0 ? "" : "\n") + line;
            }
        }
        return text;
    }

    constructor() {
        super();
        this.machineOptions = <any>([]);
        this.durationUnitOptions = <any>([]);
        this.repeatUnitOptions = <any>([]);
        this.weekdays = <any>([]);
        this.days = <any>([]);
        this.daysOf = 0;
        this.problemLines = <any>([]);
        this.problemLinesOf = "";
        this.editMachineOptions = <any>([]);
        this.editDurationUnitOptions = <any>([]);
        this.editRepeatUnitOptions = <any>([]);
        this.watched = <any>([]);
        this.confirmedShown = <any>([]);
        this.unconfirmedShown = <any>([]);
        this.selection = <any>([]);
        this.profileChart = null;
        this.profileChartOf = "";
        this.suggestions = <any>([]);
        this.editProblemLines = <any>([]);
        this.editProblemLinesOf = "";
    }
}
SchedulingOverview["__class"] = "gui.scheduling.SchedulingOverview";
SchedulingOverview["__interfaces"] = ["dtps.DtpsObserver"];




