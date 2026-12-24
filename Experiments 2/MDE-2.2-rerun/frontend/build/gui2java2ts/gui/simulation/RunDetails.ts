/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimMachine } from 'dtps/SimMachine';
import { Simulation } from 'dtps/Simulation';
import { SimulationState } from 'dtps/SimulationState';
import { RestartSimulation } from 'dtps/commands/RestartSimulation';
import { StopSimulation } from 'dtps/commands/StopSimulation';
import { RunDetailsText } from '../logic/RunDetailsText';
import { RunListing } from '../logic/RunListing';
import { CommandManager } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { RunDetailsTOP } from './RunDetailsTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunDetailsComponent, config } from 'gui/simulation/RunDetailsComponent';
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
export class RunDetails extends RunDetailsComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.RunDetails" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {string} name
     * @param {string} simulationId
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public title(name: string, simulationId: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return name + " (ID " + simulationId + ")";
    }

    /**
     * 
     * @param {SimulationState} state
     * @param {string} failureReason
     * @param {number} duration
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public summary(state: SimulationState, failureReason: string, duration: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return RunDetailsText.summary(state, failureReason, duration);
    }

    /**
     * 
     * @param {boolean} fullSimulation
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public mode(fullSimulation: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return RunListing.mode(fullSimulation);
    }

    /**
     * 
     * @param {number} value
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public number(value: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "" + value;
    }

    /**
     * 
     * @param {number} energy
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public wattHours(energy: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return RunDetailsText.wattHours(energy);
    }

    /**
     * 
     * @param {SimulationState} state
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isRunning(state: SimulationState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return state === SimulationState.RUNNING;
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async stop(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(run);
        return async (event) => await CommandManager.executeCommand<any>(new StopSimulation(run.getGemId()));
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async restart(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(run);
        return async (event) => await CommandManager.executeCommand<any>(new RestartSimulation(run.getGemId()));
    }

    /**
     * The slots as the backend creates them: in line order, with increasing identifiers.
     * @param {SimMachine[]} slots
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimMachine[]}
     */
    public async inLineOrder(slots: Array<SimMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        const ordered: Array<SimMachine> = <any>([]);
        if (slots == null){
            return ordered;
        }
        for (let slot of slots) {
            __regObsToDomainObj(slot);
            {
                let position: number = 0;
                while((position < /* size */(<number>ordered.length) && __regObsToDomainObj(/* get */ordered[position]).getGemId() < slot.getGemId())) {{
                    position++;
                }};
                /* add */ordered.splice(position, 0, slot);
            }
        }
        return ordered;
    }

    constructor() {
        super();
    }
}
RunDetails["__class"] = "gui.simulation.RunDetails";
RunDetails["__interfaces"] = ["dtps.SimulationObserver"];




