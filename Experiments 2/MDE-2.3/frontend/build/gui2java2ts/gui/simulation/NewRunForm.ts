/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { RunEstimate } from '../logic/RunEstimate';
import { RunForm } from '../logic/RunForm';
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

    /**
     * Proposes a name once the runs are loaded.
     */
    public async init() {
        await super.init();
        this.setRunName(RunForm.defaultName(/* size */(<number>(await GemListUtil.toArraySync((await this.getSimulations()))).length)));
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getSpeedOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return (await GemListUtil.toArraySync(await this.options((await GemListUtil.toArraySync((await RunForm.speedPresets()))), __regObsToDomainObj, __regObsToStateVar)));
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getOrderOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        const orders: Array<string> = <any>([]);
        /* add */(orders.push(RunForm.COLOR_SORTED)>0);
        /* add */(orders.push(RunForm.RANDOM)>0);
        return (await GemListUtil.toArraySync(await this.options(orders, __regObsToDomainObj, __regObsToStateVar)));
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
        return !(RunForm.FULL_RUN === mode);
    }

    /**
     * 
     * @param {string} formMessage
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasMessage(formMessage: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return formMessage != null && !/* isEmpty */(formMessage.length === 0);
    }

    /**
     * 
     * @param {string} speed
     * @param {string} mode
     * @param {boolean} useSortingLine
     * @param {boolean} useGripper1
     * @param {boolean} useConveyorBelt
     * @param {boolean} useGripper2
     * @param {boolean} useMultiProcessing
     * @param {boolean} useHighBay
     * @param {string} errorChance
     * @param {string} recoveryTime
     * @param {string} redCount
     * @param {string} blueCount
     * @param {string} packageOrder
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async hasEstimate(speed: string, mode: string, useSortingLine: boolean, useGripper1: boolean, useConveyorBelt: boolean, useGripper2: boolean, useMultiProcessing: boolean, useHighBay: boolean, errorChance: string, recoveryTime: string, redCount: string, blueCount: string, packageOrder: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.estimate(speed, mode, useSortingLine, useGripper1, useConveyorBelt, useGripper2, useMultiProcessing, useHighBay, errorChance, recoveryTime, redCount, blueCount, packageOrder, __regObsToDomainObj, __regObsToStateVar) != null;
    }

    /**
     * 
     * @param {string} speed
     * @param {string} mode
     * @param {boolean} useSortingLine
     * @param {boolean} useGripper1
     * @param {boolean} useConveyorBelt
     * @param {boolean} useGripper2
     * @param {boolean} useMultiProcessing
     * @param {boolean} useHighBay
     * @param {string} errorChance
     * @param {string} recoveryTime
     * @param {string} redCount
     * @param {string} blueCount
     * @param {string} packageOrder
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getEstimateText(speed: string, mode: string, useSortingLine: boolean, useGripper1: boolean, useConveyorBelt: boolean, useGripper2: boolean, useMultiProcessing: boolean, useHighBay: boolean, errorChance: string, recoveryTime: string, redCount: string, blueCount: string, packageOrder: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const estimate: RunEstimate = await this.estimate(speed, mode, useSortingLine, useGripper1, useConveyorBelt, useGripper2, useMultiProcessing, useHighBay, errorChance, recoveryTime, redCount, blueCount, packageOrder, __regObsToDomainObj, __regObsToStateVar);
        return estimate == null ? "" : estimate.text();
    }

    /**
     * 
     * @param {string} speed
     * @param {string} mode
     * @param {boolean} useSortingLine
     * @param {boolean} useGripper1
     * @param {boolean} useConveyorBelt
     * @param {boolean} useGripper2
     * @param {boolean} useMultiProcessing
     * @param {boolean} useHighBay
     * @param {string} errorChance
     * @param {string} recoveryTime
     * @param {string} redCount
     * @param {string} blueCount
     * @param {string} packageOrder
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async isLongRun(speed: string, mode: string, useSortingLine: boolean, useGripper1: boolean, useConveyorBelt: boolean, useGripper2: boolean, useMultiProcessing: boolean, useHighBay: boolean, errorChance: string, recoveryTime: string, redCount: string, blueCount: string, packageOrder: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        const estimate: RunEstimate = await this.estimate(speed, mode, useSortingLine, useGripper1, useConveyorBelt, useGripper2, useMultiProcessing, useHighBay, errorChance, recoveryTime, redCount, blueCount, packageOrder, __regObsToDomainObj, __regObsToStateVar);
        return estimate != null && estimate.isLong();
    }

    /*private*/ async estimate(speed: string, mode: string, useSortingLine: boolean, useGripper1: boolean, useConveyorBelt: boolean, useGripper2: boolean, useMultiProcessing: boolean, useHighBay: boolean, errorChance: string, recoveryTime: string, redCount: string, blueCount: string, packageOrder: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<RunEstimate> {
        const form: RunForm = new RunForm();
        form.speed = speed;
        form.mode = mode;
        form.selectedKeys = (await GemListUtil.toArraySync(await this.keysOf(useSortingLine, useGripper1, useConveyorBelt, useGripper2, useMultiProcessing, useHighBay, __regObsToDomainObj, __regObsToStateVar)));
        form.errorChance = errorChance;
        form.recoveryTime = recoveryTime;
        form.redCount = redCount;
        form.blueCount = blueCount;
        form.packageOrder = packageOrder;
        return await RunEstimate.of(form);
    }

    /**
     * Starts a run from the values of the form, or says why none can be created.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async start(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => {
            const form: RunForm = await this.values(__regObsToDomainObj, __regObsToStateVar);
            const problem: string = await form.problem();
            this.setFormMessage(problem);
            if (/* isEmpty */(problem.length === 0)){
                const runsBefore: number = /* size */(<number>(await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))).length);
                await CommandManager.executeCommand<any>((await form.startCommand()));
                this.setRunName(RunForm.defaultName(runsBefore + 1));
            }
        };
    }

    /*private*/ async values(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<RunForm> {
        const form: RunForm = new RunForm();
        form.name = __regObsToStateVar(this.getRunName(__regObsToDomainObj, __regObsToStateVar), "_runName");
        form.speed = __regObsToStateVar(this.getSpeed(__regObsToDomainObj, __regObsToStateVar), "_speed");
        form.mode = __regObsToStateVar(this.getMode(__regObsToDomainObj, __regObsToStateVar), "_mode");
        form.selectedKeys = (await GemListUtil.toArraySync(await this.selectedKeys(__regObsToDomainObj, __regObsToStateVar)));
        form.errorChance = __regObsToStateVar(this.getErrorChance(__regObsToDomainObj, __regObsToStateVar), "_errorChance");
        form.nonRecoverableShare = __regObsToStateVar(this.getNonRecoverableShare(__regObsToDomainObj, __regObsToStateVar), "_nonRecoverableShare");
        form.retries = __regObsToStateVar(this.getRetries(__regObsToDomainObj, __regObsToStateVar), "_retries");
        form.recoveryTime = __regObsToStateVar(this.getRecoveryTime(__regObsToDomainObj, __regObsToStateVar), "_recoveryTime");
        form.redCount = __regObsToStateVar(this.getRedCount(__regObsToDomainObj, __regObsToStateVar), "_redCount");
        form.blueCount = __regObsToStateVar(this.getBlueCount(__regObsToDomainObj, __regObsToStateVar), "_blueCount");
        form.packageOrder = __regObsToStateVar(this.getPackageOrder(__regObsToDomainObj, __regObsToStateVar), "_packageOrder");
        form.seed = __regObsToStateVar(this.getSeed(__regObsToDomainObj, __regObsToStateVar), "_seed");
        form.verboseLog = this.isChecked(__regObsToStateVar(this.isVerboseLog(__regObsToDomainObj, __regObsToStateVar), "_verboseLog"), __regObsToDomainObj, __regObsToStateVar);
        return form;
    }

    /*private*/ async selectedKeys(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await this.keysOf(__regObsToStateVar(this.isUseSortingLine(__regObsToDomainObj, __regObsToStateVar), "_useSortingLine"), __regObsToStateVar(this.isUseGripper1(__regObsToDomainObj, __regObsToStateVar), "_useGripper1"), __regObsToStateVar(this.isUseConveyorBelt(__regObsToDomainObj, __regObsToStateVar), "_useConveyorBelt"), __regObsToStateVar(this.isUseGripper2(__regObsToDomainObj, __regObsToStateVar), "_useGripper2"), __regObsToStateVar(this.isUseMultiProcessing(__regObsToDomainObj, __regObsToStateVar), "_useMultiProcessing"), __regObsToStateVar(this.isUseHighBay(__regObsToDomainObj, __regObsToStateVar), "_useHighBay"), __regObsToDomainObj, __regObsToStateVar)));
    }

    /**
     * The keys of the slots whose boxes are checked, given in line order.
     * @param {boolean} sortingLine
     * @param {boolean} gripper1
     * @param {boolean} conveyorBelt
     * @param {boolean} gripper2
     * @param {boolean} multiProcessing
     * @param {boolean} highBay
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     * @private
     */
    /*private*/ async keysOf(sortingLine: boolean, gripper1: boolean, conveyorBelt: boolean, gripper2: boolean, multiProcessing: boolean, highBay: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const checked: Array<boolean> = <any>([]);
        /* add */(checked.push(this.isChecked(sortingLine, __regObsToDomainObj, __regObsToStateVar))>0);
        /* add */(checked.push(this.isChecked(gripper1, __regObsToDomainObj, __regObsToStateVar))>0);
        /* add */(checked.push(this.isChecked(conveyorBelt, __regObsToDomainObj, __regObsToStateVar))>0);
        /* add */(checked.push(this.isChecked(gripper2, __regObsToDomainObj, __regObsToStateVar))>0);
        /* add */(checked.push(this.isChecked(multiProcessing, __regObsToDomainObj, __regObsToStateVar))>0);
        /* add */(checked.push(this.isChecked(highBay, __regObsToDomainObj, __regObsToStateVar))>0);
        const keys: Array<string> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>checked.length); i++) {{
            if (/* get */checked[i]){
                /* add */(keys.push(/* get */(await GemListUtil.toArraySync((await RunForm.slotKeys())))[i])>0);
            }
        };}
        return keys;
    }

    /*private*/ isChecked(value: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return value != null && value;
    }

    /*private*/ async options(values: Array<string>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        const options: Array<Option> = <any>([]);
        for(let index = 0; index < values.length; index++) {
            let value = values[index];
            {
                /* add */(options.push(new Option(value, value))>0);
            }
        }
        return options;
    }
}
NewRunForm["__class"] = "gui.simulation.NewRunForm";



