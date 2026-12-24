/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimMachine } from 'dtps/SimMachine';
import { Simulation } from 'dtps/Simulation';
import { SimulationService } from 'dtps/SimulationService';
import { RunDetailText } from '../logic/RunDetailText';
import { SimulationConfigFile } from '../logic/SimulationConfigFile';
import { RunDetailsTOP } from './RunDetailsTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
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
/**
 * The details of one run. The texts, the slot order and the log cut are in
 * {@code gui.logic.RunDetailText}; this class reads the run, so that the view redraws when it
 * changes. A nested component is drawn once before its run has arrived: everything accepts null.
 * @class
 * @extends RunDetailsTOP
 */
export class RunDetails extends RunDetailsComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.RunDetails" + this.uniqueIdentifier);
    }

    /*private*/ orderedSlots: Array<SimMachine>;

    /**
     * 
     */
    public async init() {
        this.setOpenLogsInternal("");
        await super.init();
    }

    /**
     * A run that has not arrived has no id yet; the generated getter may hand out an empty one.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getIdLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const id: string = RunDetailText.idText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")));
        return id.length === 0 ? "" : "Run " + id;
    }

    public getModeLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return RunDetailText.idText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run"))).length === 0 ? "" : "Mode: " + RunDetailText.modeText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")));
    }

    public getSummaryLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return RunDetailText.summaryText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")));
    }

    /**
     * Stop is offered only while the run works.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isWorking(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return RunDetailText.isRunning(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")));
    }

    /**
     * Restart is offered only once the run has ended.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isEnded(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return RunDetailText.hasEnded(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")));
    }

    public async stopRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => {
            if (__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) != null){
                await (await SimulationService.executeStopSimulation(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getGemId())).wasSuccessful();
            }
        };
    }

    public async restartRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => {
            if (__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) != null){
                await (await SimulationService.executeRestartSimulation(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getGemId())).wasSuccessful();
            }
        };
    }

    /**
     * The name of the exported file: the run's name with forbidden characters replaced.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getExportFileName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return SimulationConfigFile.fileName(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")));
    }

    /**
     * The run's configuration as the text of the exported file; empty until the run has arrived.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getExportText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await SimulationConfigFile.exportText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")));
    }

    /**
     * The run's slots in line order; the same list while the slots and their order are the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimMachine[]}
     */
    public async getOrderedSlots(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        const run: Simulation = __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run"));
        const sorted: Array<SimMachine> = (await GemListUtil.toArraySync(await RunDetailText.inLineOrder(run == null ? null : (await GemListUtil.toArraySync(await run.getSlotsList())))));
        if (!await RunDetailText.sameSlots(sorted, this.orderedSlots)){
            this.orderedSlots = sorted;
        }
        return this.orderedSlots;
    }

    public async keyOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await RunDetailText.slotKey(slot);
    }

    public async processedOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await RunDetailText.processedText(slot, __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")));
    }

    public stateOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return RunDetailText.stateText$dtps_SimMachine(slot);
    }

    public async toggleLabel(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.isLogOpen(slot, __regObsToDomainObj, __regObsToStateVar) ? "Hide log" : "Show log";
    }

    public async isLogOpen(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        __regObsToDomainObj(slot);
        const key: string = await RunDetailText.slotKey(slot);
        return key.length > 0 && ("," + this.openLogsText(__regObsToDomainObj, __regObsToStateVar) + ",").indexOf("," + key + ",") >= 0;
    }

    /**
     * Opens the log of a slot, or closes it: only that slot's.
     * @param {SimMachine} slot
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async toggleLog(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(slot);
        return async (event) => {
            const key: string = await RunDetailText.slotKey(slot);
            if (key.length === 0){
                return;
            }
            let kept: string = "";
            let wasOpen: boolean = false;
            {
                let array = StringHelper.split(this.openLogsText(__regObsToDomainObj, __regObsToStateVar), ",");
                for(let index = 0; index < array.length; index++) {
                    let open = array[index];
                    {
                        if (open === key){
                            wasOpen = true;
                        } else if (open.length > 0){
                            kept = kept + (kept.length === 0 ? "" : ",") + open;
                        }
                    }
                }
            }
            this.setOpenLogs(wasOpen ? kept : kept + (kept.length === 0 ? "" : ",") + key);
        };
    }

    /**
     * The log of a slot as it is drawn: at most 400 lines, the first possibly "n lines skipped".
     * @param {SimMachine} slot
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public logOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return slot == null ? "" : RunDetailText.logText(slot.getActionLog());
    }

    /*private*/ openLogsText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getOpenLogs(__regObsToDomainObj, __regObsToStateVar), "_openLogs") == null ? "" : __regObsToStateVar(this.getOpenLogs(__regObsToDomainObj, __regObsToStateVar), "_openLogs");
    }

    constructor() {
        super();
        this.orderedSlots = <any>([]);
    }
}
RunDetails["__class"] = "gui.simulation.RunDetails";



