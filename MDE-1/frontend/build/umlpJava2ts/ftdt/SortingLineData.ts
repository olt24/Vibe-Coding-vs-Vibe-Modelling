/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { MachineData } from 'ftdt/MachineData';
import { StringHelper } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { JavaUtilUtils } from '@umlp/commonj2ts';

export abstract class SortingLineData extends MachineData implements GemIdentifiable, GemBuildable {
    sortingLineDataObservers: IUMLPList<SortingLineDataObserver>;

    _conveyorRunning: boolean;

    _colorPresent: Colour;

    _ejectedToBranch: Branch;

    _machineName: string;

    _state: MachineState;

    _timestamp: Date;

    constructor() {
        super();
        this.sortingLineDataObservers = <any>(new UMLPArrayList());
        this._conveyorRunning = false;
        this._colorPresent = Colour.NONE;
        this._ejectedToBranch = Branch.NONE;
        if (this._machineName === undefined) { this._machineName = null; }
        this._state = MachineState.IDLE;
        if (this._timestamp === undefined) { this._timestamp = null; }
    }

    public async addObserver$ftdt_SortingLineDataObserver(o: SortingLineDataObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SortingLineData with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await super.addObserver(o);
        await this.sortingLineDataObservers.add(o);
    }

    public async addObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.SortingLineDataObserver") >= 0)) || o === null)) {
            return <any>await this.addObserver$ftdt_SortingLineDataObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else throw new Error('invalid overload');
    }

    public async removeObserver$ftdt_SortingLineDataObserver(o: SortingLineDataObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SortingLineData with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.sortingLineDataObservers.removeElement(o);
    }

    public async removeObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.SortingLineDataObserver") >= 0)) || o === null)) {
            return <any>await this.removeObserver$ftdt_SortingLineDataObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else throw new Error('invalid overload');
    }

    public async containsObserver$ftdt_SortingLineDataObserver(o: SortingLineDataObserver): Promise<boolean> {
        return await this.sortingLineDataObservers.contains(o);
    }

    public async containsObserver(o?: any): Promise<boolean> {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.SortingLineDataObserver") >= 0)) || o === null)) {
            return <any>await this.containsObserver$ftdt_SortingLineDataObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("ftdt.MachineDataObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else throw new Error('invalid overload');
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>SortingLineData){
            const sortingLineData: SortingLineData = <SortingLineData>o;
            return (this.getGemId() === sortingLineData.getGemId()) && /* equals */JavaUtilUtils.equalsSync(this._colorPresent, sortingLineData._colorPresent) && /* equals */JavaUtilUtils.equalsSync(this._ejectedToBranch, sortingLineData._ejectedToBranch) && /* equals */JavaUtilUtils.equalsSync(this._machineName, sortingLineData._machineName) && /* equals */JavaUtilUtils.equalsSync(this._state, sortingLineData._state) && /* equals */((a, b) => { return a.getTime() === b.getTime(); }) (this._timestamp, sortingLineData._timestamp) && this._conveyorRunning === sortingLineData.isConveyorRunning() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public isConveyorRunning(): boolean {
        return this._conveyorRunning;
    }

    public async setConveyorRunning$java_lang_Boolean(_conveyorRunning: boolean) {
        await this.setConveyorRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_conveyorRunning, NotificationScope.ALL);
    }

    public async setConveyorRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_conveyorRunning: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._conveyorRunning;
        this._conveyorRunning = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_conveyorRunning));
        this.setConveyorRunningPresent(true);
        this.checkConveyorRunning();
        this.sortingLineDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetConveyorRunning(<SortingLineData><unknown>this, oldValue, _conveyorRunning, scope)
        })(oldValue));
    }

    public async setConveyorRunning(_conveyorRunning?: any, scope?: any) {
        if (((typeof _conveyorRunning === 'boolean') || _conveyorRunning === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setConveyorRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_conveyorRunning, scope);
        } else if (((typeof _conveyorRunning === 'boolean') || _conveyorRunning === null) && scope === undefined) {
            return <any>await this.setConveyorRunning$java_lang_Boolean(_conveyorRunning);
        } else throw new Error('invalid overload');
    }

    public setConveyorRunningPresent(val: boolean) {
    }

    public getColorPresent(): Colour {
        return this._colorPresent;
    }

    public async setColorPresent$ftdt_Colour(_colorPresent: Colour) {
        await this.setColorPresent$ftdt_Colour$umlp_backendrte_common_NotificationScope(_colorPresent, NotificationScope.ALL);
    }

    public async setColorPresent$ftdt_Colour$umlp_backendrte_common_NotificationScope(_colorPresent: Colour, scope: NotificationScope) {
        const oldValue: Colour = this._colorPresent;
        this._colorPresent = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_colorPresent));
        this.setColorPresentPresent(true);
        this.checkColorPresent();
        this.sortingLineDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetColorPresent(<SortingLineData><unknown>this, oldValue, _colorPresent, scope)
        })(oldValue));
    }

    public async setColorPresent(_colorPresent?: any, scope?: any) {
        if (((typeof _colorPresent === 'number') || _colorPresent === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setColorPresent$ftdt_Colour$umlp_backendrte_common_NotificationScope(_colorPresent, scope);
        } else if (((typeof _colorPresent === 'number') || _colorPresent === null) && scope === undefined) {
            return <any>await this.setColorPresent$ftdt_Colour(_colorPresent);
        } else throw new Error('invalid overload');
    }

    public setColorPresentPresent(val: boolean) {
    }

    public getEjectedToBranch(): Branch {
        return this._ejectedToBranch;
    }

    public async setEjectedToBranch$ftdt_Branch(_ejectedToBranch: Branch) {
        await this.setEjectedToBranch$ftdt_Branch$umlp_backendrte_common_NotificationScope(_ejectedToBranch, NotificationScope.ALL);
    }

    public async setEjectedToBranch$ftdt_Branch$umlp_backendrte_common_NotificationScope(_ejectedToBranch: Branch, scope: NotificationScope) {
        const oldValue: Branch = this._ejectedToBranch;
        this._ejectedToBranch = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_ejectedToBranch));
        this.setEjectedToBranchPresent(true);
        this.checkEjectedToBranch();
        this.sortingLineDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetEjectedToBranch(<SortingLineData><unknown>this, oldValue, _ejectedToBranch, scope)
        })(oldValue));
    }

    public async setEjectedToBranch(_ejectedToBranch?: any, scope?: any) {
        if (((typeof _ejectedToBranch === 'number') || _ejectedToBranch === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setEjectedToBranch$ftdt_Branch$umlp_backendrte_common_NotificationScope(_ejectedToBranch, scope);
        } else if (((typeof _ejectedToBranch === 'number') || _ejectedToBranch === null) && scope === undefined) {
            return <any>await this.setEjectedToBranch$ftdt_Branch(_ejectedToBranch);
        } else throw new Error('invalid overload');
    }

    public setEjectedToBranchPresent(val: boolean) {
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
        this.sortingLineDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachineName(<SortingLineData><unknown>this, oldValue, _machineName, scope)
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
        this.sortingLineDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetState(<SortingLineData><unknown>this, oldValue, _state, scope)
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
        this.sortingLineDataObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTimestamp(<SortingLineData><unknown>this, oldValue, _timestamp, scope)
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

    checkConveyorRunning(): boolean {
        let res: boolean = true;
        if (this._conveyorRunning == null){
            res = false;
            SortingLineDataErrorCollector.reportConveyorRunningInvalid(<SortingLineData><unknown>this);
        }
        return res;
    }

    checkColorPresent(): boolean {
        let res: boolean = true;
        if (this._colorPresent == null){
            res = false;
            SortingLineDataErrorCollector.reportColorPresentInvalid(<SortingLineData><unknown>this);
        }
        return res;
    }

    checkEjectedToBranch(): boolean {
        let res: boolean = true;
        if (this._ejectedToBranch == null){
            res = false;
            SortingLineDataErrorCollector.reportEjectedToBranchInvalid(<SortingLineData><unknown>this);
        }
        return res;
    }

    checkMachineName(): boolean {
        let res: boolean = true;
        if (this._machineName == null){
            res = false;
            SortingLineDataErrorCollector.reportMachineNameInvalid(<SortingLineData><unknown>this);
        }
        return res;
    }

    checkState(): boolean {
        let res: boolean = true;
        if (this._state == null){
            res = false;
            SortingLineDataErrorCollector.reportStateInvalid(<SortingLineData><unknown>this);
        }
        return res;
    }

    checkTimestamp(): boolean {
        let res: boolean = true;
        if (this._timestamp == null){
            res = false;
            SortingLineDataErrorCollector.reportTimestampInvalid(<SortingLineData><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getColorPresentValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getEjectedToBranchValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getConveyorRunningValidationError(): (ValidationError | null) {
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

    public getTimestampValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "SortingLineData";
}
SortingLineData["__class"] = "ftdt.SortingLineData";
SortingLineData["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MachineDataObserver } from 'ftdt/MachineDataObserver';


import { SortingLineDataErrorCollector } from 'ftdt/SortingLineDataErrorCollector';


import { SortingLineDataObserver } from 'ftdt/SortingLineDataObserver';


import { MachineState } from 'ftdt/MachineState';


import { Colour } from 'ftdt/Colour';


import { Branch } from 'ftdt/Branch';

