/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { RepeatUnit } from 'dtps/RepeatUnit';
import { Schedule } from 'dtps/Schedule';
import { ScheduleCalendar } from '../logic/ScheduleCalendar';
import { Component } from '@angular/core';
import { CalendarChipTOP } from './CalendarChipTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { CalendarChipComponent, config } from 'gui/scheduling/CalendarChipComponent';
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
export class CalendarChip extends CalendarChipComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.CalendarChip" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isSortingLine(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return "sortingLine" === machine;
    }

    /**
     * 
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isVacuumGripper1(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return "vacuumGripper1" === machine;
    }

    /**
     * 
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isConveyorBelt(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return "conveyorBelt" === machine;
    }

    /**
     * 
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isVacuumGripper2(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return "vacuumGripper2" === machine;
    }

    /**
     * 
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isMultiProcessing(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return "multiProcessing" === machine;
    }

    /**
     * 
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isHighBay(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return "highBay" === machine;
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {*} picked
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public pick(schedule: Schedule, picked: (p1: Schedule) => void, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(schedule);
        return (event) => (target => (typeof target === 'function') ? target(schedule) : (<any>target).accept(schedule))(picked);
    }

    /**
     * 
     * @param {boolean} exactTimeSpecified
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isUnconfirmed(exactTimeSpecified: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return exactTimeSpecified != null && !exactTimeSpecified;
    }

    /**
     * 
     * @param {string} startTime
     * @param {number} every
     * @param {RepeatUnit} unit
     * @param {string} cell
     * @param {string} description
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async label(startTime: string, every: number, unit: RepeatUnit, cell: string, description: string, machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await ScheduleCalendar.label((await GemListUtil.toArraySync((await ScheduleCalendar.times(startTime, every, unit, cell)))), description, machine);
    }
}
CalendarChip["__class"] = "gui.scheduling.CalendarChip";



