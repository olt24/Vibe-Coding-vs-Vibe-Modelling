/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Simulation } from 'dtps/Simulation';
import { StartSimulation } from 'dtps/commands/StartSimulation';
import { RunForm } from '../logic/RunForm';
import { UiConstants } from '../logic/UiConstants';
import { Option } from '@umlp/input';
import { CommandManager } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { NewRunFormTOP } from './NewRunFormTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { NewRunFormComponent, config } from 'gui/simulation/NewRunFormComponent';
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
export class NewRunForm extends NewRunFormComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.NewRunForm" + this.uniqueIdentifier);
    }

    /*private*/ speeds: Array<Option>;

    /*private*/ modes: Array<Option>;

    /*private*/ orders: Array<Option>;

    /**
     * The default name set last; while the name field still holds it, it follows the runs.
     */
    /*private*/ proposed: string;

    /**
     * 
     */
    public async init() {
        await super.init();
        await this.followRuns();
    }

    /**
     * The runs arrive after the form has been set up, and again whenever there are more of them.
     * @param {Simulation[]} simulations
     */
    public async setSimulations(simulations: Array<Simulation>) {
        await super.setSimulations(simulations);
        await this.followRuns();
    }

    /*private*/ async followRuns() {
        const last: string = this.proposed == null ? "" : this.proposed;
        const name: string = this.getSimulationName();
        if (name != null && (name === last)){
            this.propose((await this.runCount()));
        }
    }

    /*private*/ propose(numberOfRuns: number) {
        this.proposed = RunForm.defaultName(numberOfRuns);
        this.setSimulationName(this.proposed);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async speedOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (this.speeds == null){
            this.speeds = <any>([]);
            for(let i: number = 0; i < UiConstants.SPEED_PRESETS_$LI$().length; i++) {{
                const speed: string = "" + UiConstants.SPEED_PRESETS_$LI$()[i];
                /* add */(this.speeds.push(new Option(speed, speed))>0);
            };}
        }
        return this.speeds;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async modeOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (this.modes == null){
            this.modes = <any>([]);
            /* add */(this.modes.push(new Option(RunForm.PARTIAL, "partial"))>0);
            /* add */(this.modes.push(new Option(RunForm.FULL, "full"))>0);
        }
        return this.modes;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async orderOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (this.orders == null){
            this.orders = <any>([]);
            /* add */(this.orders.push(new Option("COLOR_SORTED", "COLOR_SORTED"))>0);
            /* add */(this.orders.push(new Option("RANDOM", "RANDOM"))>0);
        }
        return this.orders;
    }

    /**
     * 
     * @param {string} mode
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isPartial(mode: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return RunForm.PARTIAL === mode;
    }

    /**
     * 
     * @param {string} problem
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasProblem(problem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return problem != null && problem.length > 0;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async startRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => await this.start();
    }

    /**
     * Starts the configured run, or says what keeps it from starting.
     * @private
     */
    /*private*/ async start() {
        const partial: boolean = this.isPartial(this.getMode());
        const keys: string = RunForm.machineKeys(this.isSortingLineChosen(), this.isVacuumGripper1Chosen(), this.isConveyorBeltChosen(), this.isVacuumGripper2Chosen(), this.isMultiProcessingChosen(), this.isHighBayChosen());
        const found: string = RunForm.problem(this.getSimulationName(), this.getSpeed(), partial, keys, this.getErrorChance(), this.getNonRecoverableShare(), this.getRetries(), this.getRecoveryTime(), this.getRedCount(), this.getBlueCount(), this.getSeed());
        this.setProblem(found);
        if (found.length > 0){
            return;
        }
        const runsBefore: number = await this.runCount();
        await CommandManager.executeCommand<any>(new StartSimulation(this.getSimulationName(), RunForm.wholeNumber(this.getSpeed()), !partial, partial ? keys : "", RunForm.wholeNumber(this.getErrorChance()), RunForm.wholeNumber(this.getNonRecoverableShare()), RunForm.wholeNumber(this.getRetries()), RunForm.wholeNumber(this.getRecoveryTime()), RunForm.wholeNumber(this.getRedCount()), RunForm.wholeNumber(this.getBlueCount()), this.getPackageOrder(), RunForm.wholeNumber(this.getSeed()), this.isVerboseLog()));
        this.propose(runsBefore + 1);
    }

    /*private*/ async runCount(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<number> {
        return (await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimulations(__regObsToDomainObj, __regObsToStateVar), "_simulations"))) == null ? 0 : /* size */(<number>(await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))).length);
    }

    constructor() {
        super();
        if (this.speeds === undefined) { this.speeds = null; }
        if (this.modes === undefined) { this.modes = null; }
        if (this.orders === undefined) { this.orders = null; }
        if (this.proposed === undefined) { this.proposed = null; }
    }
}
NewRunForm["__class"] = "gui.simulation.NewRunForm";



