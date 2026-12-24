/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { ScheduleCsv } from '../logic/ScheduleCsv';
import { Component } from '@angular/core';
import { TimePlanningTOP } from './TimePlanningTOP';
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
     * 
     * @param {Schedule[]} schedules
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async current(schedules: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return (await GemListUtil.toArraySync(await ScheduleCsv.inOrderOfCreation(schedules)));
    }

    constructor() {
        super();
    }
}
TimePlanning["__class"] = "gui.scheduling.TimePlanning";
TimePlanning["__interfaces"] = ["dtps.DtpsObserver"];




