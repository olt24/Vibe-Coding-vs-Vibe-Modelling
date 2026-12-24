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

export class SimulatedTwin implements GemIdentifiable, GemBuildable {
    gemId: number;

    simulatedTwinObservers: IUMLPList<SimulatedTwinObserver>;

    _machineName: string;

    _state: MachineState;

    _stateName: string;

    _heatLevel: number;

    _overloadPercent: number;

    _overheatingCounter: number;

    constructor() {
        this.gemId = -32;
        this.simulatedTwinObservers = <any>(new UMLPArrayList());
        if (this._machineName === undefined) { this._machineName = null; }
        this._state = MachineState.IDLE;
        if (this._stateName === undefined) { this._stateName = null; }
        if (this._heatLevel === undefined) { this._heatLevel = null; }
        if (this._overloadPercent === undefined) { this._overloadPercent = null; }
        if (this._overheatingCounter === undefined) { this._overheatingCounter = null; }
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: SimulatedTwinObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimulatedTwin with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simulatedTwinObservers.add(o);
    }

    public async removeObserver(o: SimulatedTwinObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimulatedTwin with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simulatedTwinObservers.removeElement(o);
    }

    public async containsObserver(o: SimulatedTwinObserver): Promise<boolean> {
        return await this.simulatedTwinObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>SimulatedTwin){
            const simulatedTwin: SimulatedTwin = <SimulatedTwin>o;
            return (this.getGemId() === simulatedTwin.getGemId()) && (this._heatLevel === simulatedTwin.getHeatLevel()) && (this._overloadPercent === simulatedTwin.getOverloadPercent()) && (this._overheatingCounter === simulatedTwin.getOverheatingCounter()) && /* equals */JavaUtilUtils.equalsSync(this._machineName, simulatedTwin._machineName) && /* equals */JavaUtilUtils.equalsSync(this._state, simulatedTwin._state) && /* equals */JavaUtilUtils.equalsSync(this._stateName, simulatedTwin._stateName) && true;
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
        this.simulatedTwinObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachineName(<SimulatedTwin><unknown>this, oldValue, _machineName, scope)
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

    public getState(): MachineState {
        return this._state;
    }

    public async setState$ftdt_MachineState(_state: MachineState) {
        await this.setState$ftdt_MachineState$umlp_backendrte_common_NotificationScope(_state, NotificationScope.ALL);
    }

    public async setState$ftdt_MachineState$umlp_backendrte_common_NotificationScope(_state: MachineState, scope: NotificationScope) {
        const oldValue: MachineState = this._state;
        this._state = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_state));
        this.setStatePresent(true);
        this.checkState();
        this.simulatedTwinObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetState(<SimulatedTwin><unknown>this, oldValue, _state, scope)
        })(oldValue));
    }

    public async setState(_state?: any, scope?: any) {
        if (((typeof _state === 'number') || _state === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setState$ftdt_MachineState$umlp_backendrte_common_NotificationScope(_state, scope);
        } else if (((typeof _state === 'number') || _state === null) && scope === undefined) {
            return <any>await this.setState$ftdt_MachineState(_state);
        } else throw new Error('invalid overload');
    }

    public setStatePresent(val: boolean) {
    }

    public getStateName(): string {
        return this._stateName;
    }

    public async setStateName$java_lang_String(_stateName: string) {
        await this.setStateName$java_lang_String$umlp_backendrte_common_NotificationScope(_stateName, NotificationScope.ALL);
    }

    public async setStateName$java_lang_String$umlp_backendrte_common_NotificationScope(_stateName: string, scope: NotificationScope) {
        const oldValue: string = this._stateName;
        this._stateName = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_stateName));
        this.setStateNamePresent(true);
        this.checkStateName();
        this.simulatedTwinObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetStateName(<SimulatedTwin><unknown>this, oldValue, _stateName, scope)
        })(oldValue));
    }

    public async setStateName(_stateName?: any, scope?: any) {
        if (((typeof _stateName === 'string') || _stateName === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setStateName$java_lang_String$umlp_backendrte_common_NotificationScope(_stateName, scope);
        } else if (((typeof _stateName === 'string') || _stateName === null) && scope === undefined) {
            return <any>await this.setStateName$java_lang_String(_stateName);
        } else throw new Error('invalid overload');
    }

    public setStateNamePresent(val: boolean) {
    }

    public getHeatLevel(): number {
        return this._heatLevel;
    }

    public async setHeatLevel$java_lang_Integer(_heatLevel: number) {
        await this.setHeatLevel$java_lang_Integer$umlp_backendrte_common_NotificationScope(_heatLevel, NotificationScope.ALL);
    }

    public async setHeatLevel$java_lang_Integer$umlp_backendrte_common_NotificationScope(_heatLevel: number, scope: NotificationScope) {
        const oldValue: number = this._heatLevel;
        this._heatLevel = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_heatLevel));
        this.setHeatLevelPresent(true);
        this.checkHeatLevel();
        this.simulatedTwinObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetHeatLevel(<SimulatedTwin><unknown>this, oldValue, _heatLevel, scope)
        })(oldValue));
    }

    public async setHeatLevel(_heatLevel?: any, scope?: any) {
        if (((typeof _heatLevel === 'number') || _heatLevel === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setHeatLevel$java_lang_Integer$umlp_backendrte_common_NotificationScope(_heatLevel, scope);
        } else if (((typeof _heatLevel === 'number') || _heatLevel === null) && scope === undefined) {
            return <any>await this.setHeatLevel$java_lang_Integer(_heatLevel);
        } else throw new Error('invalid overload');
    }

    public setHeatLevelPresent(val: boolean) {
    }

    public getOverloadPercent(): number {
        return this._overloadPercent;
    }

    public async setOverloadPercent$java_lang_Integer(_overloadPercent: number) {
        await this.setOverloadPercent$java_lang_Integer$umlp_backendrte_common_NotificationScope(_overloadPercent, NotificationScope.ALL);
    }

    public async setOverloadPercent$java_lang_Integer$umlp_backendrte_common_NotificationScope(_overloadPercent: number, scope: NotificationScope) {
        const oldValue: number = this._overloadPercent;
        this._overloadPercent = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_overloadPercent));
        this.setOverloadPercentPresent(true);
        this.checkOverloadPercent();
        this.simulatedTwinObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetOverloadPercent(<SimulatedTwin><unknown>this, oldValue, _overloadPercent, scope)
        })(oldValue));
    }

    public async setOverloadPercent(_overloadPercent?: any, scope?: any) {
        if (((typeof _overloadPercent === 'number') || _overloadPercent === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setOverloadPercent$java_lang_Integer$umlp_backendrte_common_NotificationScope(_overloadPercent, scope);
        } else if (((typeof _overloadPercent === 'number') || _overloadPercent === null) && scope === undefined) {
            return <any>await this.setOverloadPercent$java_lang_Integer(_overloadPercent);
        } else throw new Error('invalid overload');
    }

    public setOverloadPercentPresent(val: boolean) {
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
        this.simulatedTwinObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetOverheatingCounter(<SimulatedTwin><unknown>this, oldValue, _overheatingCounter, scope)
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

    checkMachineName(): boolean {
        let res: boolean = true;
        if (this._machineName == null){
            res = false;
            SimulatedTwinErrorCollector.reportMachineNameInvalid(<SimulatedTwin><unknown>this);
        }
        return res;
    }

    checkState(): boolean {
        let res: boolean = true;
        if (this._state == null){
            res = false;
            SimulatedTwinErrorCollector.reportStateInvalid(<SimulatedTwin><unknown>this);
        }
        return res;
    }

    checkStateName(): boolean {
        let res: boolean = true;
        if (this._stateName == null){
            res = false;
            SimulatedTwinErrorCollector.reportStateNameInvalid(<SimulatedTwin><unknown>this);
        }
        return res;
    }

    checkHeatLevel(): boolean {
        let res: boolean = true;
        if (this._heatLevel == null){
            res = false;
            SimulatedTwinErrorCollector.reportHeatLevelInvalid(<SimulatedTwin><unknown>this);
        }
        return res;
    }

    checkOverloadPercent(): boolean {
        let res: boolean = true;
        if (this._overloadPercent == null){
            res = false;
            SimulatedTwinErrorCollector.reportOverloadPercentInvalid(<SimulatedTwin><unknown>this);
        }
        return res;
    }

    checkOverheatingCounter(): boolean {
        let res: boolean = true;
        if (this._overheatingCounter == null){
            res = false;
            SimulatedTwinErrorCollector.reportOverheatingCounterInvalid(<SimulatedTwin><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getStateNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getHeatLevelValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getOverheatingCounterValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getOverloadPercentValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getStateValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getMachineNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "SimulatedTwin";
}
SimulatedTwin["__class"] = "ftdt.SimulatedTwin";
SimulatedTwin["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimulatedTwinErrorCollector } from 'ftdt/SimulatedTwinErrorCollector';


import { SimulatedTwinObserver } from 'ftdt/SimulatedTwinObserver';


import { MachineState } from 'ftdt/MachineState';

