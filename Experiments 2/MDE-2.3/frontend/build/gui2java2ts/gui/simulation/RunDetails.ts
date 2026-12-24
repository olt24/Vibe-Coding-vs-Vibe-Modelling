/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { PackageOrder } from 'dtps/PackageOrder';
import { SimConfig } from 'dtps/SimConfig';
import { SimMachine } from 'dtps/SimMachine';
import { Simulation } from 'dtps/Simulation';
import { SimulationState } from 'dtps/SimulationState';
import { RestartSimulation } from 'dtps/commands/RestartSimulation';
import { StopSimulation } from 'dtps/commands/StopSimulation';
import { RunConfigFile } from '../logic/RunConfigFile';
import { RunDetailsFormat } from '../logic/RunDetailsFormat';
import { RunForm } from '../logic/RunForm';
import { RunList } from '../logic/RunList';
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
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getTitle(run: Simulation, 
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
    public getIdText(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return "Simulation ID: " + run.getSimulationId();
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getSummary(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return RunDetailsFormat.summary(run.getState(), run.getDuration(), run.getFailureReason());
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
        return "Mode: " + RunList.modeText(run.isFullSimulation());
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isRunning(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(run);
        return run.getState() === SimulationState.RUNNING;
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimMachine[]}
     */
    public async getSlots(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        __regObsToDomainObj(run);
        return (await GemListUtil.toArraySync(await RunDetailsFormat.inLineOrder((await GemListUtil.toArraySync((await run.getSlotsList()))))));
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
        return async (event) => {
            await CommandManager.executeCommand<any>(new StopSimulation(run.getGemId()));
        };
    }

    /**
     * Closes the details, so that the new run at the head of the list is seen.
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async restart(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(run);
        return async (event) => {
            await CommandManager.executeCommand<any>(new RestartSimulation(run.getGemId()));
            (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(__regObsToStateVar(this.getClosed(), "_closed"));
        };
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getExportName(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return RunConfigFile.fileName(run.getName());
    }

    /**
     * The configuration with which the run was executed, with its actual seed.
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getExportContent(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        const config: SimConfig = __regObsToDomainObj(await run.getConfig());
        const form: RunForm = new RunForm();
        form.name = run.getName();
        form.speed = "" + config.getSpeedModifier();
        form.mode = run.isFullSimulation() ? RunForm.FULL_RUN : RunForm.PARTIAL_RUN;
        form.selectedKeys = (await GemListUtil.toArraySync(await RunConfigFile.keys(run.getMachineKeys())));
        form.errorChance = "" + Math.round(config.getErrorChance() * 100);
        form.nonRecoverableShare = "" + Math.round(config.getNonRecoverableErrorChance() * 100);
        form.retries = "" + config.getMaxRetriesPerPackage();
        form.recoveryTime = "" + Math.round(config.getErrorRecoveryTimeMs() / 1000.0);
        form.redCount = "" + config.getRedPackagesCount();
        form.blueCount = "" + config.getBluePackagesCount();
        form.packageOrder = config.getPackageOrder() === PackageOrder.RANDOM ? RunForm.RANDOM : RunForm.COLOR_SORTED;
        form.seed = "" + config.getRandomSeed();
        form.verboseLog = config.isVerboseLog();
        return await RunConfigFile.json(form);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public close(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(__regObsToStateVar(this.getClosed(), "_closed"));
    }
}
RunDetails["__class"] = "gui.simulation.RunDetails";



