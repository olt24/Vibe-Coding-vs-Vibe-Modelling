/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { MachineOrder } from '../logic/MachineOrder';
import { Component } from '@angular/core';
import { DashboardTOP } from './DashboardTOP';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { DashboardComponent, config } from 'gui/dashboard/DashboardComponent';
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
export class Dashboard extends DashboardComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.dashboard.Dashboard" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {MonitoringMachine[]} machines
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringMachine[]}
     */
    public async inLineOrder(machines: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await MachineOrder.inLineOrder(machines)));
    }

    /**
     * 
     * @param {MonitoringMachine[]} machines
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringMachine[]}
     */
    public async previewOf(machines: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await MachineOrder.preview(machines)));
    }

    constructor() {
        super();
    }
}
Dashboard["__class"] = "gui.dashboard.Dashboard";
Dashboard["__interfaces"] = ["dtps.DtpsObserver"];




