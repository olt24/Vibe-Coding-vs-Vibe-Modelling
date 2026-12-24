/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { ScheduleCsv } from '../logic/ScheduleCsv';
import { Component } from '@angular/core';
import { SchedulingOverviewTOP } from './SchedulingOverviewTOP';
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
export class SchedulingOverview extends SchedulingOverviewComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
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
SchedulingOverview["__class"] = "gui.scheduling.SchedulingOverview";
SchedulingOverview["__interfaces"] = ["dtps.DtpsObserver"];




