/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { LocalNow } from '../logic/LocalNow';
import { ScheduleLists } from '../logic/ScheduleLists';
import { Ticker } from '../logic/Ticker';
import { Component } from '@angular/core';
import { ScheduleSideListsTOP } from './ScheduleSideListsTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { ScheduleSideListsComponent, config } from 'gui/scheduling/ScheduleSideListsComponent';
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
export class ScheduleSideLists extends ScheduleSideListsComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.ScheduleSideLists" + this.uniqueIdentifier);
    }

    /**
     * How often "now" is looked at again, ms.
     */
    static LOOK_AGAIN_MS: number = 30000;

    /*private*/ timer: any;

    /**
     * 
     */
    public async init() {
        await super.init();
        this.timer = Ticker.every(ScheduleSideLists.LOOK_AGAIN_MS, (nothing) => this.setTicks(this.getTicks() + 1));
    }

    /**
     * 
     */
    public destroy() {
        Ticker.stop(this.timer);
        super.destroy();
    }

    /**
     * {@code yyyy-MM-ddTHH:mm:ss}; replaced in tests.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public now(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return LocalNow.text();
    }

    /**
     * 
     * @param {Schedule[]} schedules
     * @param {number} ticks
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async nextConfirmed(schedules: Array<Schedule>, ticks: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return (await GemListUtil.toArraySync(await ScheduleLists.nextConfirmed(schedules, this.now(__regObsToDomainObj, __regObsToStateVar))));
    }

    /**
     * 
     * @param {Schedule[]} schedules
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async unconfirmed(schedules: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return (await GemListUtil.toArraySync(await ScheduleLists.unconfirmed(schedules)));
    }

    /**
     * 
     * @param {Schedule[]} schedules
     * @param {number} ticks
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async hasNoConfirmed(schedules: Array<Schedule>, ticks: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return /* isEmpty */((await GemListUtil.toArraySync((await ScheduleLists.nextConfirmed(schedules, this.now(__regObsToDomainObj, __regObsToStateVar))))).length == 0);
    }

    /**
     * 
     * @param {Schedule[]} schedules
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async hasNoUnconfirmed(schedules: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return /* isEmpty */((await GemListUtil.toArraySync((await ScheduleLists.unconfirmed(schedules)))).length == 0);
    }

    constructor() {
        super();
        if (this.timer === undefined) { this.timer = null; }
    }
}
ScheduleSideLists["__class"] = "gui.scheduling.ScheduleSideLists";



