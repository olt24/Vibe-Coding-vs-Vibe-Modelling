/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { ScheduleCsv } from '../logic/ScheduleCsv';
import { Component } from '@angular/core';
import { ScheduleBoardTOP } from './ScheduleBoardTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { ScheduleBoardComponent, config } from 'gui/scheduling/ScheduleBoardComponent';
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
export class ScheduleBoard extends ScheduleBoardComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.ScheduleBoard" + this.uniqueIdentifier);
    }

    /**
     * A new list of the schedules whenever one of them has changed.
     * @param {Schedule[]} schedules
     * @param {number} revision
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async renewed(schedules: Array<Schedule>, revision: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return (await GemListUtil.toArraySync(await ScheduleCsv.inOrderOfCreation(schedules)));
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public noteChange(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setRevision(__regObsToStateVar(this.getRevision(__regObsToDomainObj, __regObsToStateVar), "_revision") + 1);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public showDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Schedule) => void {
        return (schedule) => this.open(schedule, false);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openEditor(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Schedule) => void {
        return (schedule) => this.open(schedule, true);
    }

    /*private*/ open(schedule: Schedule, edit: boolean) {
        this.setEditing(edit);
        this.setSelectedId("" + schedule.getGemId());
        this.setDialogOpen(true);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public startEditing(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setEditing(true);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public closeDialog(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => {
            this.setDialogOpen(false);
            this.setSelectedId("");
            this.setEditing(false);
        };
    }

    /**
     * Whether the dialog's schedule is gone, deleted from elsewhere.
     * @param {Schedule[]} schedules
     * @param {string} selectedId
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async isGone(schedules: Array<Schedule>, selectedId: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return selectedId != null && selectedId.length > 0 && /* isEmpty */((await GemListUtil.toArraySync((await this.chosenSchedules(schedules, selectedId, __regObsToDomainObj, __regObsToStateVar)))).length == 0);
    }

    /**
     * The schedule with the identifier, as a list of one, or an empty list.
     * @param {Schedule[]} schedules
     * @param {string} selectedId
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async chosenSchedules(schedules: Array<Schedule>, selectedId: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        const chosen: Array<Schedule> = <any>([]);
        if (schedules != null){
            for (let schedule of schedules) {
                __regObsToDomainObj(schedule);
                {
                    if (("" + schedule.getGemId()) === selectedId){
                        /* add */(chosen.push(schedule)>0);
                    }
                }
            }
        }
        return chosen;
    }
}
ScheduleBoard["__class"] = "gui.scheduling.ScheduleBoard";



