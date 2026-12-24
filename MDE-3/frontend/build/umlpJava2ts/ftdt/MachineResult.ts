/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { JavaUtilUtils } from '@umlp/commonj2ts';

export class MachineResult implements GemIdentifiable, GemBuildable {
    gemId: number;

    machineResultObservers: IUMLPList<MachineResultObserver>;

    _machineName: string;

    _energy: number;

    _overheatingCounter: number;

    _processedSteps: number;

    constructor() {
        this.gemId = -32;
        this.machineResultObservers = <any>(new UMLPArrayList());
        if (this._machineName === undefined) { this._machineName = null; }
        if (this._energy === undefined) { this._energy = null; }
        if (this._overheatingCounter === undefined) { this._overheatingCounter = null; }
        if (this._processedSteps === undefined) { this._processedSteps = null; }
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: MachineResultObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MachineResult with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.machineResultObservers.add(o);
    }

    public async removeObserver(o: MachineResultObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on MachineResult with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.machineResultObservers.removeElement(o);
    }

    public async containsObserver(o: MachineResultObserver): Promise<boolean> {
        return await this.machineResultObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>MachineResult){
            const machineResult: MachineResult = <MachineResult>o;
            return (this.getGemId() === machineResult.getGemId()) && (this._energy === machineResult.getEnergy()) && (this._overheatingCounter === machineResult.getOverheatingCounter()) && (this._processedSteps === machineResult.getProcessedSteps()) && /* equals */JavaUtilUtils.equalsSync(this._machineName, machineResult._machineName) && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getMachineName(): string {
        return this._machineName;
    }

    public async setMachineName$java_lang_String(_machineName: string) {
        await this.setMachineName$java_lang_String$umlp_backendrte_common_NotificationScope(_machineName, NotificationScope.ALL);
    }

    public async setMachineName$java_lang_String$umlp_backendrte_common_NotificationScope(_machineName: string, scope: NotificationScope) {
        const oldValue: string = this._machineName;
        this._machineName = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_machineName));
        this.setMachineNamePresent(true);
        this.checkMachineName();
        this.machineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachineName(<MachineResult><unknown>this, oldValue, _machineName, scope)
        })(oldValue));
    }

    public async setMachineName(_machineName?: any, scope?: any) {
        if (((typeof _machineName === 'string') || _machineName === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setMachineName$java_lang_String$umlp_backendrte_common_NotificationScope(_machineName, scope);
        } else if (((typeof _machineName === 'string') || _machineName === null) && scope === undefined) {
            return <any>await this.setMachineName$java_lang_String(_machineName);
        } else throw new Error('invalid overload');
    }

    public setMachineNamePresent(val: boolean) {
    }

    public getEnergy(): number {
        return this._energy;
    }

    public async setEnergy$java_lang_Double(_energy: number) {
        await this.setEnergy$java_lang_Double$umlp_backendrte_common_NotificationScope(_energy, NotificationScope.ALL);
    }

    public async setEnergy$java_lang_Double$umlp_backendrte_common_NotificationScope(_energy: number, scope: NotificationScope) {
        const oldValue: number = this._energy;
        this._energy = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_energy));
        this.setEnergyPresent(true);
        this.checkEnergy();
        this.machineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetEnergy(<MachineResult><unknown>this, oldValue, _energy, scope)
        })(oldValue));
    }

    public async setEnergy(_energy?: any, scope?: any) {
        if (((typeof _energy === 'number') || _energy === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setEnergy$java_lang_Double$umlp_backendrte_common_NotificationScope(_energy, scope);
        } else if (((typeof _energy === 'number') || _energy === null) && scope === undefined) {
            return <any>await this.setEnergy$java_lang_Double(_energy);
        } else throw new Error('invalid overload');
    }

    public setEnergyPresent(val: boolean) {
    }

    public getOverheatingCounter(): number {
        return this._overheatingCounter;
    }

    public async setOverheatingCounter$java_lang_Integer(_overheatingCounter: number) {
        await this.setOverheatingCounter$java_lang_Integer$umlp_backendrte_common_NotificationScope(_overheatingCounter, NotificationScope.ALL);
    }

    public async setOverheatingCounter$java_lang_Integer$umlp_backendrte_common_NotificationScope(_overheatingCounter: number, scope: NotificationScope) {
        const oldValue: number = this._overheatingCounter;
        this._overheatingCounter = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_overheatingCounter));
        this.setOverheatingCounterPresent(true);
        this.checkOverheatingCounter();
        this.machineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetOverheatingCounter(<MachineResult><unknown>this, oldValue, _overheatingCounter, scope)
        })(oldValue));
    }

    public async setOverheatingCounter(_overheatingCounter?: any, scope?: any) {
        if (((typeof _overheatingCounter === 'number') || _overheatingCounter === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setOverheatingCounter$java_lang_Integer$umlp_backendrte_common_NotificationScope(_overheatingCounter, scope);
        } else if (((typeof _overheatingCounter === 'number') || _overheatingCounter === null) && scope === undefined) {
            return <any>await this.setOverheatingCounter$java_lang_Integer(_overheatingCounter);
        } else throw new Error('invalid overload');
    }

    public setOverheatingCounterPresent(val: boolean) {
    }

    public getProcessedSteps(): number {
        return this._processedSteps;
    }

    public async setProcessedSteps$java_lang_Integer(_processedSteps: number) {
        await this.setProcessedSteps$java_lang_Integer$umlp_backendrte_common_NotificationScope(_processedSteps, NotificationScope.ALL);
    }

    public async setProcessedSteps$java_lang_Integer$umlp_backendrte_common_NotificationScope(_processedSteps: number, scope: NotificationScope) {
        const oldValue: number = this._processedSteps;
        this._processedSteps = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_processedSteps));
        this.setProcessedStepsPresent(true);
        this.checkProcessedSteps();
        this.machineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetProcessedSteps(<MachineResult><unknown>this, oldValue, _processedSteps, scope)
        })(oldValue));
    }

    public async setProcessedSteps(_processedSteps?: any, scope?: any) {
        if (((typeof _processedSteps === 'number') || _processedSteps === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setProcessedSteps$java_lang_Integer$umlp_backendrte_common_NotificationScope(_processedSteps, scope);
        } else if (((typeof _processedSteps === 'number') || _processedSteps === null) && scope === undefined) {
            return <any>await this.setProcessedSteps$java_lang_Integer(_processedSteps);
        } else throw new Error('invalid overload');
    }

    public setProcessedStepsPresent(val: boolean) {
    }

    checkMachineName(): boolean {
        let res: boolean = true;
        if (this._machineName == null){
            res = false;
            MachineResultErrorCollector.reportMachineNameInvalid(<MachineResult><unknown>this);
        }
        return res;
    }

    checkEnergy(): boolean {
        let res: boolean = true;
        if (this._energy == null){
            res = false;
            MachineResultErrorCollector.reportEnergyInvalid(<MachineResult><unknown>this);
        }
        return res;
    }

    checkOverheatingCounter(): boolean {
        let res: boolean = true;
        if (this._overheatingCounter == null){
            res = false;
            MachineResultErrorCollector.reportOverheatingCounterInvalid(<MachineResult><unknown>this);
        }
        return res;
    }

    checkProcessedSteps(): boolean {
        let res: boolean = true;
        if (this._processedSteps == null){
            res = false;
            MachineResultErrorCollector.reportProcessedStepsInvalid(<MachineResult><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getProcessedStepsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getOverheatingCounterValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getMachineNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getEnergyValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "MachineResult";
}
MachineResult["__class"] = "ftdt.MachineResult";
MachineResult["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MachineResultErrorCollector } from 'ftdt/MachineResultErrorCollector';


import { MachineResultObserver } from 'ftdt/MachineResultObserver';

