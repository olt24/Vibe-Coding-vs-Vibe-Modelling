/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Simulation } from 'dtps/Simulation';
import { RunConfigFile } from '../logic/RunConfigFile';
import { RunList } from '../logic/RunList';
import { Option } from '@umlp/input';
import { CommandManager } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { SimulationOverviewTOP } from './SimulationOverviewTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SimulationOverviewComponent, config } from 'gui/simulation/SimulationOverviewComponent';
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
export class SimulationOverview extends SimulationOverviewComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.SimulationOverview" + this.uniqueIdentifier);
    }

    /**
     * The rows of the list. A view is evaluated again when a domain object changes that it was given or that a
     * loop of the component class walks over; the plain helper {@link RunList} registers nothing. So the runs
     * are walked over here, which makes a change of status filter and sort the list anew.
     * @param {Simulation[]} simulations
     * @param {string} statusFilter
     * @param {string} sortBy
     * @param {string} sortDirection
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Simulation[]}
     */
    public async getShownRuns(simulations: Array<Simulation>, statusFilter: string, sortBy: string, sortDirection: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (simulations != null){
            for (let run of simulations) {
                __regObsToDomainObj(run);
                {
                    this.getStatusText(run, __regObsToDomainObj, __regObsToStateVar);
                }
            }
        }
        return (await GemListUtil.toArraySync(await RunList.shown(simulations, statusFilter, sortBy, sortDirection)));
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getSimulationId(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return run.getSimulationId();
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getStatusText(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return RunList.statusText(run);
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getName(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return run.getName();
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getDurationText(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return "" + run.getDuration();
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getMachineCountText(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return "" + run.getCountMachines();
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getConsumptionText(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return "" + run.getTotalConsumption();
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getModeText(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return RunList.modeText(run.isFullSimulation());
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openDetails(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(run);
        return (event) => {
            this.setSelectedId(run.getGemId());
            this.setDetailsOpen(true);
        };
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public closeDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setDetailsOpen(false);
    }

    /**
     * The run whose details the dialog shows: none or one.
     * @param {Simulation[]} simulations
     * @param {number} selectedId
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Simulation[]}
     */
    public async getSelectedRuns(simulations: Array<Simulation>, selectedId: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return (await GemListUtil.toArraySync(await RunList.withId(simulations, selectedId)));
    }

    /**
     * Starts a run from the text of a picked file at once, or says why none can be started (SIM-9).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async importFile(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: string) => void> {
        return async (text) => {
            const content: RunConfigFile.Content = await this.configFile(__regObsToDomainObj, __regObsToStateVar).read(text);
            this.setImportMessage(content.problem);
            if (/* isEmpty */(content.problem.length === 0)){
                await CommandManager.executeCommand<any>((await content.form.startCommand()));
            }
        };
    }

    /**
     * 
     * @param {string} importMessage
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasImportMessage(importMessage: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return importMessage != null && !/* isEmpty */(importMessage.length === 0);
    }

    /**
     * Reads files; tests replace the reader, whose JSON parser is the browser's.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {RunConfigFile}
     */
    configFile(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): RunConfigFile {
        return new RunConfigFile();
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getFilterOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        const options: Array<Option> = <any>([]);
        /* add */(options.push(new Option(RunList.ALL, "all"))>0);
        /* add */(options.push(new Option(RunList.RUNNING, "running"))>0);
        /* add */(options.push(new Option(RunList.FINISHED, "finished"))>0);
        /* add */(options.push(new Option(RunList.FAILED, "failed"))>0);
        return options;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getSortOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        const options: Array<Option> = <any>([]);
        /* add */(options.push(new Option(RunList.BY_START_TIME, "start time"))>0);
        /* add */(options.push(new Option(RunList.BY_STATUS, "status"))>0);
        /* add */(options.push(new Option(RunList.BY_NAME, "name"))>0);
        return options;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getDirectionOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        const options: Array<Option> = <any>([]);
        /* add */(options.push(new Option(RunList.ASCENDING, "ascending"))>0);
        /* add */(options.push(new Option(RunList.DESCENDING, "descending"))>0);
        return options;
    }

    constructor() {
        super();
    }
}
SimulationOverview["__class"] = "gui.simulation.SimulationOverview";
SimulationOverview["__interfaces"] = ["dtps.DtpsObserver"];




