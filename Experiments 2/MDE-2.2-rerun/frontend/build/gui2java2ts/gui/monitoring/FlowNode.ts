/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { MachineOrder } from '../logic/MachineOrder';
import { Component } from '@angular/core';
import { FlowNodeTOP } from './FlowNodeTOP';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { FlowNodeComponent, config } from 'gui/monitoring/FlowNodeComponent';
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
export class FlowNode extends FlowNodeComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.monitoring.FlowNode" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {MonitoringMachine[]} machines
     * @param {number} linePosition
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async hasMachine(machines: Array<MonitoringMachine>, linePosition: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return __regObsToDomainObj(await MachineOrder.atLinePosition(machines, linePosition)) != null;
    }

    /**
     * 
     * @param {MonitoringMachine[]} machines
     * @param {number} linePosition
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringMachine}
     */
    public async machineAt(machines: Array<MonitoringMachine>, linePosition: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MonitoringMachine> {
        return __regObsToDomainObj(await MachineOrder.atLinePosition(machines, linePosition));
    }
}
FlowNode["__class"] = "gui.monitoring.FlowNode";



