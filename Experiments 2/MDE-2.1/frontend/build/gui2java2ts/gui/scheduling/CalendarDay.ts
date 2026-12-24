/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { ScheduleCalendar } from '../logic/ScheduleCalendar';
import { CalendarDayTOP } from './CalendarDayTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { CalendarDayComponent, config } from 'gui/scheduling/CalendarDayComponent';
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
 * One day of the month calendar: its number and, for each machine, the occurrences of the schedules on
 * that day as buttons; a button reports the identifier of its schedule through the event {@code selected}.
 * A nested component is drawn once before its inputs have arrived: everything accepts null. Each list
 * stays the same instance while its entries are the same.
 * @class
 * @extends CalendarDayTOP
 */
export class CalendarDay extends CalendarDayComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.CalendarDay" + this.uniqueIdentifier);
    }

    /*private*/ sortingLine: Array<string>;

    /*private*/ vacuumGripper1: Array<string>;

    /*private*/ conveyorBelt: Array<string>;

    /*private*/ vacuumGripper2: Array<string>;

    /*private*/ multiProcessing: Array<string>;

    /*private*/ highBay: Array<string>;

    public getDayNumber(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleCalendar.dayNumber(__regObsToStateVar(this.getDayText(__regObsToDomainObj, __regObsToStateVar), "_dayText"));
    }

    public async sortingLineEntries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const fresh: Array<string> = (await GemListUtil.toArraySync(await ScheduleCalendar.entryTexts((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getDayText(__regObsToDomainObj, __regObsToStateVar), "_dayText"), "sortingLine")));
        if (!await ScheduleCalendar.sameTexts(fresh, this.sortingLine)){
            this.sortingLine = fresh;
        }
        return this.sortingLine;
    }

    public sortingLineLabel(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleCalendar.entryLabel(entry);
    }

    public selectSortingLine(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.report(entry);
    }

    public async vacuumGripper1Entries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const fresh: Array<string> = (await GemListUtil.toArraySync(await ScheduleCalendar.entryTexts((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getDayText(__regObsToDomainObj, __regObsToStateVar), "_dayText"), "vacuumGripper1")));
        if (!await ScheduleCalendar.sameTexts(fresh, this.vacuumGripper1)){
            this.vacuumGripper1 = fresh;
        }
        return this.vacuumGripper1;
    }

    public vacuumGripper1Label(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleCalendar.entryLabel(entry);
    }

    public selectVacuumGripper1(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.report(entry);
    }

    public async conveyorBeltEntries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const fresh: Array<string> = (await GemListUtil.toArraySync(await ScheduleCalendar.entryTexts((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getDayText(__regObsToDomainObj, __regObsToStateVar), "_dayText"), "conveyorBelt")));
        if (!await ScheduleCalendar.sameTexts(fresh, this.conveyorBelt)){
            this.conveyorBelt = fresh;
        }
        return this.conveyorBelt;
    }

    public conveyorBeltLabel(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleCalendar.entryLabel(entry);
    }

    public selectConveyorBelt(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.report(entry);
    }

    public async vacuumGripper2Entries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const fresh: Array<string> = (await GemListUtil.toArraySync(await ScheduleCalendar.entryTexts((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getDayText(__regObsToDomainObj, __regObsToStateVar), "_dayText"), "vacuumGripper2")));
        if (!await ScheduleCalendar.sameTexts(fresh, this.vacuumGripper2)){
            this.vacuumGripper2 = fresh;
        }
        return this.vacuumGripper2;
    }

    public vacuumGripper2Label(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleCalendar.entryLabel(entry);
    }

    public selectVacuumGripper2(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.report(entry);
    }

    public async multiProcessingEntries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const fresh: Array<string> = (await GemListUtil.toArraySync(await ScheduleCalendar.entryTexts((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getDayText(__regObsToDomainObj, __regObsToStateVar), "_dayText"), "multiProcessing")));
        if (!await ScheduleCalendar.sameTexts(fresh, this.multiProcessing)){
            this.multiProcessing = fresh;
        }
        return this.multiProcessing;
    }

    public multiProcessingLabel(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleCalendar.entryLabel(entry);
    }

    public selectMultiProcessing(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.report(entry);
    }

    public async highBayEntries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const fresh: Array<string> = (await GemListUtil.toArraySync(await ScheduleCalendar.entryTexts((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getDayText(__regObsToDomainObj, __regObsToStateVar), "_dayText"), "highBay")));
        if (!await ScheduleCalendar.sameTexts(fresh, this.highBay)){
            this.highBay = fresh;
        }
        return this.highBay;
    }

    public highBayLabel(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleCalendar.entryLabel(entry);
    }

    public selectHighBay(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.report(entry);
    }

    /*private*/ report(entry: string) {
        if (this.getSelected() != null){
            (target => (typeof target === 'function') ? target(ScheduleCalendar.entryId(entry)) : (<any>target).accept(ScheduleCalendar.entryId(entry)))(this.getSelected());
        }
    }

    constructor() {
        super();
        this.sortingLine = <any>([]);
        this.vacuumGripper1 = <any>([]);
        this.conveyorBelt = <any>([]);
        this.vacuumGripper2 = <any>([]);
        this.multiProcessing = <any>([]);
        this.highBay = <any>([]);
    }
}
CalendarDay["__class"] = "gui.scheduling.CalendarDay";



