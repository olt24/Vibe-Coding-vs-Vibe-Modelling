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

export class SimMachineResult implements GemIdentifiable, GemBuildable {
    gemId: number;

    simMachineResultObservers: IUMLPList<SimMachineResultObserver>;

    _simMachineResultId: string;

    _machineName: string;

    _processedPackagesCount: number;

    _errorCount: number;

    _downtimeMs: number;

    _simulatedDurationMs: number;

    _realDurationMs: number;

    _duration: number;

    _consumption: number;

    _throughput: number;

    constructor() {
        this.gemId = -32;
        this.simMachineResultObservers = <any>(new UMLPArrayList());
        if (this._simMachineResultId === undefined) { this._simMachineResultId = null; }
        if (this._machineName === undefined) { this._machineName = null; }
        if (this._processedPackagesCount === undefined) { this._processedPackagesCount = null; }
        if (this._errorCount === undefined) { this._errorCount = null; }
        if (this._downtimeMs === undefined) { this._downtimeMs = null; }
        if (this._simulatedDurationMs === undefined) { this._simulatedDurationMs = null; }
        if (this._realDurationMs === undefined) { this._realDurationMs = null; }
        if (this._duration === undefined) { this._duration = null; }
        if (this._consumption === undefined) { this._consumption = null; }
        if (this._throughput === undefined) { this._throughput = null; }
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: SimMachineResultObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimMachineResult with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simMachineResultObservers.add(o);
    }

    public async removeObserver(o: SimMachineResultObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimMachineResult with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simMachineResultObservers.removeElement(o);
    }

    public async containsObserver(o: SimMachineResultObserver): Promise<boolean> {
        return await this.simMachineResultObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>SimMachineResult){
            const simMachineResult: SimMachineResult = <SimMachineResult>o;
            return (this.getGemId() === simMachineResult.getGemId()) && (this._processedPackagesCount === simMachineResult.getProcessedPackagesCount()) && (this._errorCount === simMachineResult.getErrorCount()) && (this._downtimeMs === simMachineResult.getDowntimeMs()) && (this._simulatedDurationMs === simMachineResult.getSimulatedDurationMs()) && (this._realDurationMs === simMachineResult.getRealDurationMs()) && (this._duration === simMachineResult.getDuration()) && (this._consumption === simMachineResult.getConsumption()) && (this._throughput === simMachineResult.getThroughput()) && /* equals */JavaUtilUtils.equalsSync(this._simMachineResultId, simMachineResult._simMachineResultId) && /* equals */JavaUtilUtils.equalsSync(this._machineName, simMachineResult._machineName) && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getSimMachineResultId(): string {
        return this._simMachineResultId;
    }

    public async setSimMachineResultId$java_lang_String(_simMachineResultId: string) {
        await this.setSimMachineResultId$java_lang_String$umlp_backendrte_common_NotificationScope(_simMachineResultId, NotificationScope.ALL);
    }

    public async setSimMachineResultId$java_lang_String$umlp_backendrte_common_NotificationScope(_simMachineResultId: string, scope: NotificationScope) {
        const oldValue: string = this._simMachineResultId;
        this._simMachineResultId = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_simMachineResultId));
        this.setSimMachineResultIdPresent(true);
        this.checkSimMachineResultId();
        this.simMachineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSimMachineResultId(<SimMachineResult><unknown>this, oldValue, _simMachineResultId, scope)
        })(oldValue));
    }

    public async setSimMachineResultId(_simMachineResultId?: any, scope?: any) {
        if (((typeof _simMachineResultId === 'string') || _simMachineResultId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setSimMachineResultId$java_lang_String$umlp_backendrte_common_NotificationScope(_simMachineResultId, scope);
        } else if (((typeof _simMachineResultId === 'string') || _simMachineResultId === null) && scope === undefined) {
            return <any>await this.setSimMachineResultId$java_lang_String(_simMachineResultId);
        } else throw new Error('invalid overload');
    }

    public setSimMachineResultIdPresent(val: boolean) {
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
        this.simMachineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachineName(<SimMachineResult><unknown>this, oldValue, _machineName, scope)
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

    public getProcessedPackagesCount(): number {
        return this._processedPackagesCount;
    }

    public async setProcessedPackagesCount$java_lang_Integer(_processedPackagesCount: number) {
        await this.setProcessedPackagesCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(_processedPackagesCount, NotificationScope.ALL);
    }

    public async setProcessedPackagesCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(_processedPackagesCount: number, scope: NotificationScope) {
        const oldValue: number = this._processedPackagesCount;
        this._processedPackagesCount = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_processedPackagesCount));
        this.setProcessedPackagesCountPresent(true);
        this.checkProcessedPackagesCount();
        this.simMachineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetProcessedPackagesCount(<SimMachineResult><unknown>this, oldValue, _processedPackagesCount, scope)
        })(oldValue));
    }

    public async setProcessedPackagesCount(_processedPackagesCount?: any, scope?: any) {
        if (((typeof _processedPackagesCount === 'number') || _processedPackagesCount === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setProcessedPackagesCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(_processedPackagesCount, scope);
        } else if (((typeof _processedPackagesCount === 'number') || _processedPackagesCount === null) && scope === undefined) {
            return <any>await this.setProcessedPackagesCount$java_lang_Integer(_processedPackagesCount);
        } else throw new Error('invalid overload');
    }

    public setProcessedPackagesCountPresent(val: boolean) {
    }

    public getErrorCount(): number {
        return this._errorCount;
    }

    public async setErrorCount$java_lang_Integer(_errorCount: number) {
        await this.setErrorCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(_errorCount, NotificationScope.ALL);
    }

    public async setErrorCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(_errorCount: number, scope: NotificationScope) {
        const oldValue: number = this._errorCount;
        this._errorCount = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_errorCount));
        this.setErrorCountPresent(true);
        this.checkErrorCount();
        this.simMachineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetErrorCount(<SimMachineResult><unknown>this, oldValue, _errorCount, scope)
        })(oldValue));
    }

    public async setErrorCount(_errorCount?: any, scope?: any) {
        if (((typeof _errorCount === 'number') || _errorCount === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setErrorCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(_errorCount, scope);
        } else if (((typeof _errorCount === 'number') || _errorCount === null) && scope === undefined) {
            return <any>await this.setErrorCount$java_lang_Integer(_errorCount);
        } else throw new Error('invalid overload');
    }

    public setErrorCountPresent(val: boolean) {
    }

    public getDowntimeMs(): number {
        return this._downtimeMs;
    }

    public async setDowntimeMs$java_lang_Long(_downtimeMs: number) {
        await this.setDowntimeMs$java_lang_Long$umlp_backendrte_common_NotificationScope(_downtimeMs, NotificationScope.ALL);
    }

    public async setDowntimeMs$java_lang_Long$umlp_backendrte_common_NotificationScope(_downtimeMs: number, scope: NotificationScope) {
        const oldValue: number = this._downtimeMs;
        this._downtimeMs = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_downtimeMs));
        this.setDowntimeMsPresent(true);
        this.checkDowntimeMs();
        this.simMachineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetDowntimeMs(<SimMachineResult><unknown>this, oldValue, _downtimeMs, scope)
        })(oldValue));
    }

    public async setDowntimeMs(_downtimeMs?: any, scope?: any) {
        if (((typeof _downtimeMs === 'number') || _downtimeMs === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setDowntimeMs$java_lang_Long$umlp_backendrte_common_NotificationScope(_downtimeMs, scope);
        } else if (((typeof _downtimeMs === 'number') || _downtimeMs === null) && scope === undefined) {
            return <any>await this.setDowntimeMs$java_lang_Long(_downtimeMs);
        } else throw new Error('invalid overload');
    }

    public setDowntimeMsPresent(val: boolean) {
    }

    public getSimulatedDurationMs(): number {
        return this._simulatedDurationMs;
    }

    public async setSimulatedDurationMs$java_lang_Long(_simulatedDurationMs: number) {
        await this.setSimulatedDurationMs$java_lang_Long$umlp_backendrte_common_NotificationScope(_simulatedDurationMs, NotificationScope.ALL);
    }

    public async setSimulatedDurationMs$java_lang_Long$umlp_backendrte_common_NotificationScope(_simulatedDurationMs: number, scope: NotificationScope) {
        const oldValue: number = this._simulatedDurationMs;
        this._simulatedDurationMs = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_simulatedDurationMs));
        this.setSimulatedDurationMsPresent(true);
        this.checkSimulatedDurationMs();
        this.simMachineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSimulatedDurationMs(<SimMachineResult><unknown>this, oldValue, _simulatedDurationMs, scope)
        })(oldValue));
    }

    public async setSimulatedDurationMs(_simulatedDurationMs?: any, scope?: any) {
        if (((typeof _simulatedDurationMs === 'number') || _simulatedDurationMs === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setSimulatedDurationMs$java_lang_Long$umlp_backendrte_common_NotificationScope(_simulatedDurationMs, scope);
        } else if (((typeof _simulatedDurationMs === 'number') || _simulatedDurationMs === null) && scope === undefined) {
            return <any>await this.setSimulatedDurationMs$java_lang_Long(_simulatedDurationMs);
        } else throw new Error('invalid overload');
    }

    public setSimulatedDurationMsPresent(val: boolean) {
    }

    public getRealDurationMs(): number {
        return this._realDurationMs;
    }

    public async setRealDurationMs$java_lang_Long(_realDurationMs: number) {
        await this.setRealDurationMs$java_lang_Long$umlp_backendrte_common_NotificationScope(_realDurationMs, NotificationScope.ALL);
    }

    public async setRealDurationMs$java_lang_Long$umlp_backendrte_common_NotificationScope(_realDurationMs: number, scope: NotificationScope) {
        const oldValue: number = this._realDurationMs;
        this._realDurationMs = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_realDurationMs));
        this.setRealDurationMsPresent(true);
        this.checkRealDurationMs();
        this.simMachineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRealDurationMs(<SimMachineResult><unknown>this, oldValue, _realDurationMs, scope)
        })(oldValue));
    }

    public async setRealDurationMs(_realDurationMs?: any, scope?: any) {
        if (((typeof _realDurationMs === 'number') || _realDurationMs === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRealDurationMs$java_lang_Long$umlp_backendrte_common_NotificationScope(_realDurationMs, scope);
        } else if (((typeof _realDurationMs === 'number') || _realDurationMs === null) && scope === undefined) {
            return <any>await this.setRealDurationMs$java_lang_Long(_realDurationMs);
        } else throw new Error('invalid overload');
    }

    public setRealDurationMsPresent(val: boolean) {
    }

    public getDuration(): number {
        return this._duration;
    }

    public async setDuration$java_lang_Integer(_duration: number) {
        await this.setDuration$java_lang_Integer$umlp_backendrte_common_NotificationScope(_duration, NotificationScope.ALL);
    }

    public async setDuration$java_lang_Integer$umlp_backendrte_common_NotificationScope(_duration: number, scope: NotificationScope) {
        const oldValue: number = this._duration;
        this._duration = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_duration));
        this.setDurationPresent(true);
        this.checkDuration();
        this.simMachineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetDuration(<SimMachineResult><unknown>this, oldValue, _duration, scope)
        })(oldValue));
    }

    public async setDuration(_duration?: any, scope?: any) {
        if (((typeof _duration === 'number') || _duration === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setDuration$java_lang_Integer$umlp_backendrte_common_NotificationScope(_duration, scope);
        } else if (((typeof _duration === 'number') || _duration === null) && scope === undefined) {
            return <any>await this.setDuration$java_lang_Integer(_duration);
        } else throw new Error('invalid overload');
    }

    public setDurationPresent(val: boolean) {
    }

    public getConsumption(): number {
        return this._consumption;
    }

    public async setConsumption$java_lang_Integer(_consumption: number) {
        await this.setConsumption$java_lang_Integer$umlp_backendrte_common_NotificationScope(_consumption, NotificationScope.ALL);
    }

    public async setConsumption$java_lang_Integer$umlp_backendrte_common_NotificationScope(_consumption: number, scope: NotificationScope) {
        const oldValue: number = this._consumption;
        this._consumption = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_consumption));
        this.setConsumptionPresent(true);
        this.checkConsumption();
        this.simMachineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetConsumption(<SimMachineResult><unknown>this, oldValue, _consumption, scope)
        })(oldValue));
    }

    public async setConsumption(_consumption?: any, scope?: any) {
        if (((typeof _consumption === 'number') || _consumption === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setConsumption$java_lang_Integer$umlp_backendrte_common_NotificationScope(_consumption, scope);
        } else if (((typeof _consumption === 'number') || _consumption === null) && scope === undefined) {
            return <any>await this.setConsumption$java_lang_Integer(_consumption);
        } else throw new Error('invalid overload');
    }

    public setConsumptionPresent(val: boolean) {
    }

    public getThroughput(): number {
        return this._throughput;
    }

    public async setThroughput$java_lang_Double(_throughput: number) {
        await this.setThroughput$java_lang_Double$umlp_backendrte_common_NotificationScope(_throughput, NotificationScope.ALL);
    }

    public async setThroughput$java_lang_Double$umlp_backendrte_common_NotificationScope(_throughput: number, scope: NotificationScope) {
        const oldValue: number = this._throughput;
        this._throughput = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_throughput));
        this.setThroughputPresent(true);
        this.checkThroughput();
        this.simMachineResultObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetThroughput(<SimMachineResult><unknown>this, oldValue, _throughput, scope)
        })(oldValue));
    }

    public async setThroughput(_throughput?: any, scope?: any) {
        if (((typeof _throughput === 'number') || _throughput === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setThroughput$java_lang_Double$umlp_backendrte_common_NotificationScope(_throughput, scope);
        } else if (((typeof _throughput === 'number') || _throughput === null) && scope === undefined) {
            return <any>await this.setThroughput$java_lang_Double(_throughput);
        } else throw new Error('invalid overload');
    }

    public setThroughputPresent(val: boolean) {
    }

    checkSimMachineResultId(): boolean {
        let res: boolean = true;
        if (this._simMachineResultId == null){
            res = false;
            SimMachineResultErrorCollector.reportSimMachineResultIdInvalid(<SimMachineResult><unknown>this);
        }
        return res;
    }

    checkMachineName(): boolean {
        let res: boolean = true;
        if (this._machineName == null){
            res = false;
            SimMachineResultErrorCollector.reportMachineNameInvalid(<SimMachineResult><unknown>this);
        }
        return res;
    }

    checkProcessedPackagesCount(): boolean {
        let res: boolean = true;
        if (this._processedPackagesCount == null){
            res = false;
            SimMachineResultErrorCollector.reportProcessedPackagesCountInvalid(<SimMachineResult><unknown>this);
        }
        return res;
    }

    checkErrorCount(): boolean {
        let res: boolean = true;
        if (this._errorCount == null){
            res = false;
            SimMachineResultErrorCollector.reportErrorCountInvalid(<SimMachineResult><unknown>this);
        }
        return res;
    }

    checkDowntimeMs(): boolean {
        let res: boolean = true;
        if (this._downtimeMs == null){
            res = false;
            SimMachineResultErrorCollector.reportDowntimeMsInvalid(<SimMachineResult><unknown>this);
        }
        return res;
    }

    checkSimulatedDurationMs(): boolean {
        let res: boolean = true;
        if (this._simulatedDurationMs == null){
            res = false;
            SimMachineResultErrorCollector.reportSimulatedDurationMsInvalid(<SimMachineResult><unknown>this);
        }
        return res;
    }

    checkRealDurationMs(): boolean {
        let res: boolean = true;
        if (this._realDurationMs == null){
            res = false;
            SimMachineResultErrorCollector.reportRealDurationMsInvalid(<SimMachineResult><unknown>this);
        }
        return res;
    }

    checkDuration(): boolean {
        let res: boolean = true;
        if (this._duration == null){
            res = false;
            SimMachineResultErrorCollector.reportDurationInvalid(<SimMachineResult><unknown>this);
        }
        return res;
    }

    checkConsumption(): boolean {
        let res: boolean = true;
        if (this._consumption == null){
            res = false;
            SimMachineResultErrorCollector.reportConsumptionInvalid(<SimMachineResult><unknown>this);
        }
        return res;
    }

    checkThroughput(): boolean {
        let res: boolean = true;
        if (this._throughput == null){
            res = false;
            SimMachineResultErrorCollector.reportThroughputInvalid(<SimMachineResult><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getDurationValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getSimulatedDurationMsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRealDurationMsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getDowntimeMsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getSimMachineResultIdValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getConsumptionValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getThroughputValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getProcessedPackagesCountValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getMachineNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getErrorCountValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "SimMachineResult";
}
SimMachineResult["__class"] = "dtps.SimMachineResult";
SimMachineResult["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimMachineResultErrorCollector } from 'dtps/SimMachineResultErrorCollector';


import { SimMachineResultObserver } from 'dtps/SimMachineResultObserver';

