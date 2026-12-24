/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MachineState } from 'dtps/MachineState';
import { Component } from '@angular/core';
import { DashboardMachineTOP } from './DashboardMachineTOP';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { DashboardMachineComponent, config } from 'gui/dashboard/DashboardMachineComponent';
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
export class DashboardMachine extends DashboardMachineComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.dashboard.DashboardMachine" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {MachineState} state
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isActive(state: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return state === MachineState.RUNNING;
    }
}
DashboardMachine["__class"] = "gui.dashboard.DashboardMachine";



