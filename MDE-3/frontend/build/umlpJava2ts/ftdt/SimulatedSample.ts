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

export class SimulatedSample implements GemIdentifiable, GemBuildable {
    gemId: number;

    simulatedSampleObservers: IUMLPList<SimulatedSampleObserver>;

    _machineName: string;

    _timestamp: Date;

    _running: boolean;

    constructor() {
        this.gemId = -32;
        this.simulatedSampleObservers = <any>(new UMLPArrayList());
        if (this._machineName === undefined) { this._machineName = null; }
        if (this._timestamp === undefined) { this._timestamp = null; }
        this._running = false;
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: SimulatedSampleObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimulatedSample with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simulatedSampleObservers.add(o);
    }

    public async removeObserver(o: SimulatedSampleObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimulatedSample with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simulatedSampleObservers.removeElement(o);
    }

    public async containsObserver(o: SimulatedSampleObserver): Promise<boolean> {
        return await this.simulatedSampleObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>SimulatedSample){
            const simulatedSample: SimulatedSample = <SimulatedSample>o;
            return (this.getGemId() === simulatedSample.getGemId()) && /* equals */JavaUtilUtils.equalsSync(this._machineName, simulatedSample._machineName) && /* equals */((a, b) => { return a.getTime() === b.getTime(); }) (this._timestamp, simulatedSample._timestamp) && this._running === simulatedSample.isRunning() && true;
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
        this.simulatedSampleObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachineName(<SimulatedSample><unknown>this, oldValue, _machineName, scope)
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

    public getTimestamp(): Date {
        return this._timestamp;
    }

    public async setTimestamp$java_time_LocalDateTime(_timestamp: Date) {
        await this.setTimestamp$java_time_LocalDateTime$umlp_backendrte_common_NotificationScope(_timestamp, NotificationScope.ALL);
    }

    public async setTimestamp$java_time_LocalDateTime$umlp_backendrte_common_NotificationScope(_timestamp: Date, scope: NotificationScope) {
        const oldValue: Date = this._timestamp;
        this._timestamp = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_timestamp));
        this.setTimestampPresent(true);
        this.checkTimestamp();
        this.simulatedSampleObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTimestamp(<SimulatedSample><unknown>this, oldValue, _timestamp, scope)
        })(oldValue));
    }

    public async setTimestamp(_timestamp?: any, scope?: any) {
        if (((_timestamp != null && _timestamp instanceof <any>Date) || _timestamp === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTimestamp$java_time_LocalDateTime$umlp_backendrte_common_NotificationScope(_timestamp, scope);
        } else if (((_timestamp != null && _timestamp instanceof <any>Date) || _timestamp === null) && scope === undefined) {
            return <any>await this.setTimestamp$java_time_LocalDateTime(_timestamp);
        } else throw new Error('invalid overload');
    }

    public setTimestampPresent(val: boolean) {
    }

    public isRunning(): boolean {
        return this._running;
    }

    public async setRunning$java_lang_Boolean(_running: boolean) {
        await this.setRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_running, NotificationScope.ALL);
    }

    public async setRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_running: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._running;
        this._running = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_running));
        this.setRunningPresent(true);
        this.checkRunning();
        this.simulatedSampleObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRunning(<SimulatedSample><unknown>this, oldValue, _running, scope)
        })(oldValue));
    }

    public async setRunning(_running?: any, scope?: any) {
        if (((typeof _running === 'boolean') || _running === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_running, scope);
        } else if (((typeof _running === 'boolean') || _running === null) && scope === undefined) {
            return <any>await this.setRunning$java_lang_Boolean(_running);
        } else throw new Error('invalid overload');
    }

    public setRunningPresent(val: boolean) {
    }

    checkMachineName(): boolean {
        let res: boolean = true;
        if (this._machineName == null){
            res = false;
            SimulatedSampleErrorCollector.reportMachineNameInvalid(<SimulatedSample><unknown>this);
        }
        return res;
    }

    checkTimestamp(): boolean {
        let res: boolean = true;
        if (this._timestamp == null){
            res = false;
            SimulatedSampleErrorCollector.reportTimestampInvalid(<SimulatedSample><unknown>this);
        }
        return res;
    }

    checkRunning(): boolean {
        let res: boolean = true;
        if (this._running == null){
            res = false;
            SimulatedSampleErrorCollector.reportRunningInvalid(<SimulatedSample><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getRunningValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getMachineNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getTimestampValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "SimulatedSample";
}
SimulatedSample["__class"] = "ftdt.SimulatedSample";
SimulatedSample["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimulatedSampleErrorCollector } from 'ftdt/SimulatedSampleErrorCollector';


import { SimulatedSampleObserver } from 'ftdt/SimulatedSampleObserver';

