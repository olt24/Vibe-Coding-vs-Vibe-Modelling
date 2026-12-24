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

export class SimPackage implements GemIdentifiable, GemBuildable {
    gemId: number;

    simPackageObservers: IUMLPList<SimPackageObserver>;

    _packageId: number;

    _colour: Colour;

    _machineName: string;

    _progressPercent: number;

    _completed: boolean;

    constructor() {
        this.gemId = -32;
        this.simPackageObservers = <any>(new UMLPArrayList());
        if (this._packageId === undefined) { this._packageId = null; }
        if (this._colour === undefined) { this._colour = null; }
        if (this._machineName === undefined) { this._machineName = null; }
        if (this._progressPercent === undefined) { this._progressPercent = null; }
        this._completed = false;
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: SimPackageObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimPackage with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simPackageObservers.add(o);
    }

    public async removeObserver(o: SimPackageObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimPackage with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simPackageObservers.removeElement(o);
    }

    public async containsObserver(o: SimPackageObserver): Promise<boolean> {
        return await this.simPackageObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>SimPackage){
            const simPackage: SimPackage = <SimPackage>o;
            return (this.getGemId() === simPackage.getGemId()) && (this._packageId === simPackage.getPackageId()) && (this._progressPercent === simPackage.getProgressPercent()) && /* equals */JavaUtilUtils.equalsSync(this._colour, simPackage._colour) && /* equals */JavaUtilUtils.equalsSync(this._machineName, simPackage._machineName) && this._completed === simPackage.isCompleted() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getPackageId(): number {
        return this._packageId;
    }

    public async setPackageId$java_lang_Long(_packageId: number) {
        await this.setPackageId$java_lang_Long$umlp_backendrte_common_NotificationScope(_packageId, NotificationScope.ALL);
    }

    public async setPackageId$java_lang_Long$umlp_backendrte_common_NotificationScope(_packageId: number, scope: NotificationScope) {
        const oldValue: number = this._packageId;
        this._packageId = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_packageId));
        this.setPackageIdPresent(true);
        this.checkPackageId();
        this.simPackageObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetPackageId(<SimPackage><unknown>this, oldValue, _packageId, scope)
        })(oldValue));
    }

    public async setPackageId(_packageId?: any, scope?: any) {
        if (((typeof _packageId === 'number') || _packageId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setPackageId$java_lang_Long$umlp_backendrte_common_NotificationScope(_packageId, scope);
        } else if (((typeof _packageId === 'number') || _packageId === null) && scope === undefined) {
            return <any>await this.setPackageId$java_lang_Long(_packageId);
        } else throw new Error('invalid overload');
    }

    public setPackageIdPresent(val: boolean) {
    }

    public getColour(): Colour {
        return this._colour;
    }

    public async setColour$ftdt_Colour(_colour: Colour) {
        await this.setColour$ftdt_Colour$umlp_backendrte_common_NotificationScope(_colour, NotificationScope.ALL);
    }

    public async setColour$ftdt_Colour$umlp_backendrte_common_NotificationScope(_colour: Colour, scope: NotificationScope) {
        const oldValue: Colour = this._colour;
        this._colour = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_colour));
        this.setColourPresent(true);
        this.checkColour();
        this.simPackageObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetColour(<SimPackage><unknown>this, oldValue, _colour, scope)
        })(oldValue));
    }

    public async setColour(_colour?: any, scope?: any) {
        if (((typeof _colour === 'number') || _colour === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setColour$ftdt_Colour$umlp_backendrte_common_NotificationScope(_colour, scope);
        } else if (((typeof _colour === 'number') || _colour === null) && scope === undefined) {
            return <any>await this.setColour$ftdt_Colour(_colour);
        } else throw new Error('invalid overload');
    }

    public setColourPresent(val: boolean) {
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
        this.simPackageObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachineName(<SimPackage><unknown>this, oldValue, _machineName, scope)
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

    public getProgressPercent(): number {
        return this._progressPercent;
    }

    public async setProgressPercent$java_lang_Integer(_progressPercent: number) {
        await this.setProgressPercent$java_lang_Integer$umlp_backendrte_common_NotificationScope(_progressPercent, NotificationScope.ALL);
    }

    public async setProgressPercent$java_lang_Integer$umlp_backendrte_common_NotificationScope(_progressPercent: number, scope: NotificationScope) {
        const oldValue: number = this._progressPercent;
        this._progressPercent = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_progressPercent));
        this.setProgressPercentPresent(true);
        this.checkProgressPercent();
        this.simPackageObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetProgressPercent(<SimPackage><unknown>this, oldValue, _progressPercent, scope)
        })(oldValue));
    }

    public async setProgressPercent(_progressPercent?: any, scope?: any) {
        if (((typeof _progressPercent === 'number') || _progressPercent === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setProgressPercent$java_lang_Integer$umlp_backendrte_common_NotificationScope(_progressPercent, scope);
        } else if (((typeof _progressPercent === 'number') || _progressPercent === null) && scope === undefined) {
            return <any>await this.setProgressPercent$java_lang_Integer(_progressPercent);
        } else throw new Error('invalid overload');
    }

    public setProgressPercentPresent(val: boolean) {
    }

    public isCompleted(): boolean {
        return this._completed;
    }

    public async setCompleted$java_lang_Boolean(_completed: boolean) {
        await this.setCompleted$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_completed, NotificationScope.ALL);
    }

    public async setCompleted$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_completed: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._completed;
        this._completed = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_completed));
        this.setCompletedPresent(true);
        this.checkCompleted();
        this.simPackageObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCompleted(<SimPackage><unknown>this, oldValue, _completed, scope)
        })(oldValue));
    }

    public async setCompleted(_completed?: any, scope?: any) {
        if (((typeof _completed === 'boolean') || _completed === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCompleted$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_completed, scope);
        } else if (((typeof _completed === 'boolean') || _completed === null) && scope === undefined) {
            return <any>await this.setCompleted$java_lang_Boolean(_completed);
        } else throw new Error('invalid overload');
    }

    public setCompletedPresent(val: boolean) {
    }

    checkPackageId(): boolean {
        let res: boolean = true;
        if (this._packageId == null){
            res = false;
            SimPackageErrorCollector.reportPackageIdInvalid(<SimPackage><unknown>this);
        }
        return res;
    }

    checkColour(): boolean {
        let res: boolean = true;
        if (this._colour == null){
            res = false;
            SimPackageErrorCollector.reportColourInvalid(<SimPackage><unknown>this);
        }
        return res;
    }

    checkMachineName(): boolean {
        let res: boolean = true;
        if (this._machineName == null){
            res = false;
            SimPackageErrorCollector.reportMachineNameInvalid(<SimPackage><unknown>this);
        }
        return res;
    }

    checkProgressPercent(): boolean {
        let res: boolean = true;
        if (this._progressPercent == null){
            res = false;
            SimPackageErrorCollector.reportProgressPercentInvalid(<SimPackage><unknown>this);
        }
        return res;
    }

    checkCompleted(): boolean {
        let res: boolean = true;
        if (this._completed == null){
            res = false;
            SimPackageErrorCollector.reportCompletedInvalid(<SimPackage><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getColourValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getPackageIdValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getProgressPercentValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCompletedValidationError(): (ValidationError | null) {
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

    public  __className: string = "SimPackage";
}
SimPackage["__class"] = "ftdt.SimPackage";
SimPackage["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimPackageErrorCollector } from 'ftdt/SimPackageErrorCollector';


import { SimPackageObserver } from 'ftdt/SimPackageObserver';


import { Colour } from 'ftdt/Colour';

