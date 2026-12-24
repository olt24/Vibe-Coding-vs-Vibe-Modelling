/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { JavaUtilUtils } from '@umlp/commonj2ts';

export class SimulationParameters implements GemIdentifiable, GemBuildable {
    gemId: number;

    simulationParametersObservers: IUMLPList<SimulationParametersObserver>;

    _simulationDays: number;

    _simulationHours: number;

    _simulationMinutes: number;

    _speedMultiplier: number;

    _packageGenerationInterval: number;

    _machinePowerMultipliers: IUMLPList<number>;

    constructor() {
        this.gemId = -32;
        this.simulationParametersObservers = <any>(new UMLPArrayList());
        if (this._simulationDays === undefined) { this._simulationDays = null; }
        if (this._simulationHours === undefined) { this._simulationHours = null; }
        if (this._simulationMinutes === undefined) { this._simulationMinutes = null; }
        if (this._speedMultiplier === undefined) { this._speedMultiplier = null; }
        if (this._packageGenerationInterval === undefined) { this._packageGenerationInterval = null; }
        this._machinePowerMultipliers = <any>(new UMLPArrayList());
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: SimulationParametersObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimulationParameters with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simulationParametersObservers.add(o);
    }

    public async removeObserver(o: SimulationParametersObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimulationParameters with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simulationParametersObservers.removeElement(o);
    }

    public async containsObserver(o: SimulationParametersObserver): Promise<boolean> {
        return await this.simulationParametersObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>SimulationParameters){
            const simulationParameters: SimulationParameters = <SimulationParameters>o;
            return (this.getGemId() === simulationParameters.getGemId()) && (this._simulationDays === simulationParameters.getSimulationDays()) && (this._simulationHours === simulationParameters.getSimulationHours()) && (this._simulationMinutes === simulationParameters.getSimulationMinutes()) && (this._speedMultiplier === simulationParameters.getSpeedMultiplier()) && (this._packageGenerationInterval === simulationParameters.getPackageGenerationInterval()) && /* equals */JavaUtilUtils.equalsSync(this._machinePowerMultipliers, simulationParameters._machinePowerMultipliers) && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getSimulationDays(): number {
        return this._simulationDays;
    }

    public async setSimulationDays$java_lang_Integer(_simulationDays: number) {
        await this.setSimulationDays$java_lang_Integer$umlp_backendrte_common_NotificationScope(_simulationDays, NotificationScope.ALL);
    }

    public async setSimulationDays$java_lang_Integer$umlp_backendrte_common_NotificationScope(_simulationDays: number, scope: NotificationScope) {
        const oldValue: number = this._simulationDays;
        this._simulationDays = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_simulationDays));
        this.setSimulationDaysPresent(true);
        this.checkSimulationDays();
        this.simulationParametersObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSimulationDays(<SimulationParameters><unknown>this, oldValue, _simulationDays, scope)
        })(oldValue));
    }

    public async setSimulationDays(_simulationDays?: any, scope?: any) {
        if (((typeof _simulationDays === 'number') || _simulationDays === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setSimulationDays$java_lang_Integer$umlp_backendrte_common_NotificationScope(_simulationDays, scope);
        } else if (((typeof _simulationDays === 'number') || _simulationDays === null) && scope === undefined) {
            return <any>await this.setSimulationDays$java_lang_Integer(_simulationDays);
        } else throw new Error('invalid overload');
    }

    public setSimulationDaysPresent(val: boolean) {
    }

    public getSimulationHours(): number {
        return this._simulationHours;
    }

    public async setSimulationHours$java_lang_Integer(_simulationHours: number) {
        await this.setSimulationHours$java_lang_Integer$umlp_backendrte_common_NotificationScope(_simulationHours, NotificationScope.ALL);
    }

    public async setSimulationHours$java_lang_Integer$umlp_backendrte_common_NotificationScope(_simulationHours: number, scope: NotificationScope) {
        const oldValue: number = this._simulationHours;
        this._simulationHours = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_simulationHours));
        this.setSimulationHoursPresent(true);
        this.checkSimulationHours();
        this.simulationParametersObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSimulationHours(<SimulationParameters><unknown>this, oldValue, _simulationHours, scope)
        })(oldValue));
    }

    public async setSimulationHours(_simulationHours?: any, scope?: any) {
        if (((typeof _simulationHours === 'number') || _simulationHours === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setSimulationHours$java_lang_Integer$umlp_backendrte_common_NotificationScope(_simulationHours, scope);
        } else if (((typeof _simulationHours === 'number') || _simulationHours === null) && scope === undefined) {
            return <any>await this.setSimulationHours$java_lang_Integer(_simulationHours);
        } else throw new Error('invalid overload');
    }

    public setSimulationHoursPresent(val: boolean) {
    }

    public getSimulationMinutes(): number {
        return this._simulationMinutes;
    }

    public async setSimulationMinutes$java_lang_Integer(_simulationMinutes: number) {
        await this.setSimulationMinutes$java_lang_Integer$umlp_backendrte_common_NotificationScope(_simulationMinutes, NotificationScope.ALL);
    }

    public async setSimulationMinutes$java_lang_Integer$umlp_backendrte_common_NotificationScope(_simulationMinutes: number, scope: NotificationScope) {
        const oldValue: number = this._simulationMinutes;
        this._simulationMinutes = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_simulationMinutes));
        this.setSimulationMinutesPresent(true);
        this.checkSimulationMinutes();
        this.simulationParametersObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSimulationMinutes(<SimulationParameters><unknown>this, oldValue, _simulationMinutes, scope)
        })(oldValue));
    }

    public async setSimulationMinutes(_simulationMinutes?: any, scope?: any) {
        if (((typeof _simulationMinutes === 'number') || _simulationMinutes === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setSimulationMinutes$java_lang_Integer$umlp_backendrte_common_NotificationScope(_simulationMinutes, scope);
        } else if (((typeof _simulationMinutes === 'number') || _simulationMinutes === null) && scope === undefined) {
            return <any>await this.setSimulationMinutes$java_lang_Integer(_simulationMinutes);
        } else throw new Error('invalid overload');
    }

    public setSimulationMinutesPresent(val: boolean) {
    }

    public getSpeedMultiplier(): number {
        return this._speedMultiplier;
    }

    public async setSpeedMultiplier$java_lang_Integer(_speedMultiplier: number) {
        await this.setSpeedMultiplier$java_lang_Integer$umlp_backendrte_common_NotificationScope(_speedMultiplier, NotificationScope.ALL);
    }

    public async setSpeedMultiplier$java_lang_Integer$umlp_backendrte_common_NotificationScope(_speedMultiplier: number, scope: NotificationScope) {
        const oldValue: number = this._speedMultiplier;
        this._speedMultiplier = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_speedMultiplier));
        this.setSpeedMultiplierPresent(true);
        this.checkSpeedMultiplier();
        this.simulationParametersObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSpeedMultiplier(<SimulationParameters><unknown>this, oldValue, _speedMultiplier, scope)
        })(oldValue));
    }

    public async setSpeedMultiplier(_speedMultiplier?: any, scope?: any) {
        if (((typeof _speedMultiplier === 'number') || _speedMultiplier === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setSpeedMultiplier$java_lang_Integer$umlp_backendrte_common_NotificationScope(_speedMultiplier, scope);
        } else if (((typeof _speedMultiplier === 'number') || _speedMultiplier === null) && scope === undefined) {
            return <any>await this.setSpeedMultiplier$java_lang_Integer(_speedMultiplier);
        } else throw new Error('invalid overload');
    }

    public setSpeedMultiplierPresent(val: boolean) {
    }

    public getPackageGenerationInterval(): number {
        return this._packageGenerationInterval;
    }

    public async setPackageGenerationInterval$java_lang_Double(_packageGenerationInterval: number) {
        await this.setPackageGenerationInterval$java_lang_Double$umlp_backendrte_common_NotificationScope(_packageGenerationInterval, NotificationScope.ALL);
    }

    public async setPackageGenerationInterval$java_lang_Double$umlp_backendrte_common_NotificationScope(_packageGenerationInterval: number, scope: NotificationScope) {
        const oldValue: number = this._packageGenerationInterval;
        this._packageGenerationInterval = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_packageGenerationInterval));
        this.setPackageGenerationIntervalPresent(true);
        this.checkPackageGenerationInterval();
        this.simulationParametersObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetPackageGenerationInterval(<SimulationParameters><unknown>this, oldValue, _packageGenerationInterval, scope)
        })(oldValue));
    }

    public async setPackageGenerationInterval(_packageGenerationInterval?: any, scope?: any) {
        if (((typeof _packageGenerationInterval === 'number') || _packageGenerationInterval === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setPackageGenerationInterval$java_lang_Double$umlp_backendrte_common_NotificationScope(_packageGenerationInterval, scope);
        } else if (((typeof _packageGenerationInterval === 'number') || _packageGenerationInterval === null) && scope === undefined) {
            return <any>await this.setPackageGenerationInterval$java_lang_Double(_packageGenerationInterval);
        } else throw new Error('invalid overload');
    }

    public setPackageGenerationIntervalPresent(val: boolean) {
    }

    public async containsMachinePowerMultipliers(element: any): Promise<boolean> {
        return await this.getMachinePowerMultipliersList().contains(element);
    }

    public async containsAllMachinePowerMultipliers(collection: Array<any>): Promise<boolean> {
        return await this.getMachinePowerMultipliersList().containsAll(collection);
    }

    public isEmptyMachinePowerMultipliers(): boolean {
        return this.getMachinePowerMultipliersList().isEmpty();
    }

    public iteratorMachinePowerMultipliers(): any {
        return this.getMachinePowerMultipliersList().iterator();
    }

    public sizeMachinePowerMultipliers(): number {
        return this.getMachinePowerMultipliersList().size();
    }

    public async getMachinePowerMultipliers(index: number): Promise<number> {
        return await this.getMachinePowerMultipliersList().get(index);
    }

    public async indexOfMachinePowerMultipliers(element: any): Promise<number> {
        return await this.getMachinePowerMultipliersList().indexOf(element);
    }

    public async lastIndexOfMachinePowerMultipliers(element: any): Promise<number> {
        return await this.getMachinePowerMultipliersList().lastIndexOf(element);
    }

    public async equalsMachinePowerMultipliers(o: any): Promise<boolean> {
        return await this.getMachinePowerMultipliersList().equals(o);
    }

    public listIteratorMachinePowerMultipliers$(): any {
        return this.getMachinePowerMultipliersList().listIterator();
    }

    public listIteratorMachinePowerMultipliers$int(index: number): any {
        return this.getMachinePowerMultipliersList().listIterator(index);
    }

    public listIteratorMachinePowerMultipliers(index?: any): any {
        if (((typeof index === 'number') || index === null)) {
            return <any>this.listIteratorMachinePowerMultipliers$int(index);
        } else if (index === undefined) {
            return <any>this.listIteratorMachinePowerMultipliers$();
        } else throw new Error('invalid overload');
    }

    public subListMachinePowerMultipliers(start: number, end: number): IUMLPList<number> {
        return this.getMachinePowerMultipliersList().subList(start, end);
    }

    public getMachinePowerMultipliersList(): IUMLPList<number> {
        return this._machinePowerMultipliers;
    }

    public async addMachinePowerMultipliers$int$java_lang_Double(index: number, element: number) {
        await this.addMachinePowerMultipliers$int$java_lang_Double$umlp_backendrte_common_NotificationScope(index, element, NotificationScope.ALL);
    }

    public async removeMachinePowerMultipliers$int(index: number): Promise<number> {
        return await this.removeMachinePowerMultipliers$int$umlp_backendrte_common_NotificationScope(index, NotificationScope.ALL);
    }

    public async addMachinePowerMultipliers$int$java_lang_Double$umlp_backendrte_common_NotificationScope(index: number, element: number, scope: NotificationScope) {
        await this._machinePowerMultipliers.add(index, element);
        this.setMachinePowerMultipliersPresent(true);
        this.checkMachinePowerMultipliers();
        this.simulationParametersObservers.forEach(async (obs) => await obs.maybeNotifyAddMachinePowerMultipliers(<SimulationParameters><unknown>this, element, index, scope));
    }

    public async addMachinePowerMultipliers(index?: any, element?: any, scope?: any) {
        if (((typeof index === 'number') || index === null) && ((typeof element === 'number') || element === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.addMachinePowerMultipliers$int$java_lang_Double$umlp_backendrte_common_NotificationScope(index, element, scope);
        } else if (((typeof index === 'number') || index === null) && ((typeof element === 'number') || element === null) && scope === undefined) {
            return <any>await this.addMachinePowerMultipliers$int$java_lang_Double(index, element);
        } else throw new Error('invalid overload');
    }

    public async removeMachinePowerMultipliers$int$umlp_backendrte_common_NotificationScope(index: number, scope: NotificationScope): Promise<number> {
        const element: number = await this._machinePowerMultipliers.removeIndex(index);
        this.checkMachinePowerMultipliers();
        this.simulationParametersObservers.forEach(((element) => {
            return async (obs) => await obs.maybeNotifyRemoveMachinePowerMultipliers(<SimulationParameters><unknown>this, element, index, scope)
        })(element));
        return element;
    }

    public async removeMachinePowerMultipliers(index?: any, scope?: any): Promise<number> {
        if (((typeof index === 'number') || index === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.removeMachinePowerMultipliers$int$umlp_backendrte_common_NotificationScope(index, scope);
        } else if (((typeof index === 'number') || index === null) && scope === undefined) {
            return <any>await this.removeMachinePowerMultipliers$int(index);
        } else throw new Error('invalid overload');
    }

    public setMachinePowerMultipliersPresent(val: boolean) {
    }

    checkSimulationDays(): boolean {
        let res: boolean = true;
        if (this._simulationDays == null){
            res = false;
            SimulationParametersErrorCollector.reportSimulationDaysInvalid(<SimulationParameters><unknown>this);
        }
        return res;
    }

    checkSimulationHours(): boolean {
        let res: boolean = true;
        if (this._simulationHours == null){
            res = false;
            SimulationParametersErrorCollector.reportSimulationHoursInvalid(<SimulationParameters><unknown>this);
        }
        return res;
    }

    checkSimulationMinutes(): boolean {
        let res: boolean = true;
        if (this._simulationMinutes == null){
            res = false;
            SimulationParametersErrorCollector.reportSimulationMinutesInvalid(<SimulationParameters><unknown>this);
        }
        return res;
    }

    checkSpeedMultiplier(): boolean {
        let res: boolean = true;
        if (this._speedMultiplier == null){
            res = false;
            SimulationParametersErrorCollector.reportSpeedMultiplierInvalid(<SimulationParameters><unknown>this);
        }
        return res;
    }

    checkPackageGenerationInterval(): boolean {
        let res: boolean = true;
        if (this._packageGenerationInterval == null){
            res = false;
            SimulationParametersErrorCollector.reportPackageGenerationIntervalInvalid(<SimulationParameters><unknown>this);
        }
        return res;
    }

    checkMachinePowerMultipliers(): boolean {
        const res: boolean = true;
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getMachinePowerMultipliersValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getSpeedMultiplierValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getSimulationMinutesValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getSimulationHoursValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getPackageGenerationIntervalValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getSimulationDaysValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "SimulationParameters";
}
SimulationParameters["__class"] = "ftdt.SimulationParameters";
SimulationParameters["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimulationParametersErrorCollector } from 'ftdt/SimulationParametersErrorCollector';


import { SimulationParametersObserver } from 'ftdt/SimulationParametersObserver';

