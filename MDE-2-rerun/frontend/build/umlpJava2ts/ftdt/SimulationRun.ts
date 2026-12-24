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

export class SimulationRun implements GemIdentifiable, GemBuildable {
    gemId: number;

    simulationRunObservers: IUMLPList<SimulationRunObserver>;

    _params: Gem<SimulationParameters>;

    _results: GemList<MachineResult>;

    _name: string;

    _timeCreated: Date;

    _timeEnded: (Date | null);

    _duration: number;

    _vectorG: number;

    _vectorMSortingLine01: number;

    _vectorMVacuumGripper02: number;

    _vectorMConveyorBelt01: number;

    _vectorMVacuumGripper01: number;

    _vectorMMultiProcessing01: number;

    _vectorMHighBay01: number;

    _expectedPackages: number;

    _generatedPackages: number;

    _estimatedThroughput: number;

    _realThroughput: number;

    _estimatedTimePerPackage: number;

    _realTimePerPackage: number;

    _packagesPerHour: IUMLPList<number>;

    _totalEnergy: number;

    _energySeries: IUMLPList<number>;

    _energySeriesMinutes: IUMLPList<number>;

    _running: boolean;

    constructor() {
        this.gemId = -32;
        this.simulationRunObservers = <any>(new UMLPArrayList());
        this._params = <any>(new Gem<any>());
        if (this._results === undefined) { this._results = null; }
        if (this._name === undefined) { this._name = null; }
        if (this._timeCreated === undefined) { this._timeCreated = null; }
        this._timeEnded = null;
        this._duration = 0;
        this._vectorG = 0.0;
        this._vectorMSortingLine01 = 0.0;
        this._vectorMVacuumGripper02 = 0.0;
        this._vectorMConveyorBelt01 = 0.0;
        this._vectorMVacuumGripper01 = 0.0;
        this._vectorMMultiProcessing01 = 0.0;
        this._vectorMHighBay01 = 0.0;
        this._expectedPackages = 0;
        this._generatedPackages = 0;
        this._estimatedThroughput = 0;
        this._realThroughput = 0.0;
        this._estimatedTimePerPackage = 0;
        this._realTimePerPackage = 0.0;
        this._packagesPerHour = <any>(new UMLPArrayList());
        this._totalEnergy = 0.0;
        this._energySeries = <any>(new UMLPArrayList());
        this._energySeriesMinutes = <any>(new UMLPArrayList());
        this._running = false;
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: SimulationRunObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimulationRun with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simulationRunObservers.add(o);
    }

    public async removeObserver(o: SimulationRunObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimulationRun with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simulationRunObservers.removeElement(o);
    }

    public async containsObserver(o: SimulationRunObserver): Promise<boolean> {
        return await this.simulationRunObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>SimulationRun){
            const simulationRun: SimulationRun = <SimulationRun>o;
            return (this.getGemId() === simulationRun.getGemId()) && (this._duration === simulationRun.getDuration()) && (this._vectorG === simulationRun.getVectorG()) && (this._vectorMSortingLine01 === simulationRun.getVectorMSortingLine01()) && (this._vectorMVacuumGripper02 === simulationRun.getVectorMVacuumGripper02()) && (this._vectorMConveyorBelt01 === simulationRun.getVectorMConveyorBelt01()) && (this._vectorMVacuumGripper01 === simulationRun.getVectorMVacuumGripper01()) && (this._vectorMMultiProcessing01 === simulationRun.getVectorMMultiProcessing01()) && (this._vectorMHighBay01 === simulationRun.getVectorMHighBay01()) && (this._expectedPackages === simulationRun.getExpectedPackages()) && (this._generatedPackages === simulationRun.getGeneratedPackages()) && (this._estimatedThroughput === simulationRun.getEstimatedThroughput()) && (this._realThroughput === simulationRun.getRealThroughput()) && (this._estimatedTimePerPackage === simulationRun.getEstimatedTimePerPackage()) && (this._realTimePerPackage === simulationRun.getRealTimePerPackage()) && (this._totalEnergy === simulationRun.getTotalEnergy()) && /* equals */JavaUtilUtils.equalsSync(this._name, simulationRun._name) && /* equals */((a, b) => { return a.getTime() === b.getTime(); }) (this._timeCreated, simulationRun._timeCreated) && /* equals */JavaUtilUtils.equalsSync(this._timeEnded, simulationRun._timeEnded) && /* equals */JavaUtilUtils.equalsSync(this._packagesPerHour, simulationRun._packagesPerHour) && /* equals */JavaUtilUtils.equalsSync(this._energySeries, simulationRun._energySeries) && /* equals */JavaUtilUtils.equalsSync(this._energySeriesMinutes, simulationRun._energySeriesMinutes) && this._running === simulationRun.isRunning() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getName(): string {
        return this._name;
    }

    public async setName$java_lang_String(_name: string) {
        await this.setName$java_lang_String$umlp_backendrte_common_NotificationScope(_name, NotificationScope.ALL);
    }

    public async setName$java_lang_String$umlp_backendrte_common_NotificationScope(_name: string, scope: NotificationScope) {
        const oldValue: string = this._name;
        this._name = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_name));
        this.setNamePresent(true);
        this.checkName();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetName(<SimulationRun><unknown>this, oldValue, _name, scope)
        })(oldValue));
    }

    public async setName(_name?: any, scope?: any) {
        if (((typeof _name === 'string') || _name === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setName$java_lang_String$umlp_backendrte_common_NotificationScope(_name, scope);
        } else if (((typeof _name === 'string') || _name === null) && scope === undefined) {
            return <any>await this.setName$java_lang_String(_name);
        } else throw new Error('invalid overload');
    }

    public setNamePresent(val: boolean) {
    }

    public getTimeCreated(): Date {
        return this._timeCreated;
    }

    public async setTimeCreated$java_time_LocalDateTime(_timeCreated: Date) {
        await this.setTimeCreated$java_time_LocalDateTime$umlp_backendrte_common_NotificationScope(_timeCreated, NotificationScope.ALL);
    }

    public async setTimeCreated$java_time_LocalDateTime$umlp_backendrte_common_NotificationScope(_timeCreated: Date, scope: NotificationScope) {
        const oldValue: Date = this._timeCreated;
        this._timeCreated = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_timeCreated));
        this.setTimeCreatedPresent(true);
        this.checkTimeCreated();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTimeCreated(<SimulationRun><unknown>this, oldValue, _timeCreated, scope)
        })(oldValue));
    }

    public async setTimeCreated(_timeCreated?: any, scope?: any) {
        if (((_timeCreated != null && _timeCreated instanceof <any>Date) || _timeCreated === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTimeCreated$java_time_LocalDateTime$umlp_backendrte_common_NotificationScope(_timeCreated, scope);
        } else if (((_timeCreated != null && _timeCreated instanceof <any>Date) || _timeCreated === null) && scope === undefined) {
            return <any>await this.setTimeCreated$java_time_LocalDateTime(_timeCreated);
        } else throw new Error('invalid overload');
    }

    public setTimeCreatedPresent(val: boolean) {
    }

    public getTimeEnded(): (Date | null) {
        return this._timeEnded;
    }

    public async setTimeEnded$java_util_Optional(_timeEnded: (Date | null)) {
        await this.setTimeEnded$java_util_Optional$umlp_backendrte_common_NotificationScope(_timeEnded, NotificationScope.ALL);
    }

    public async setTimeEnded$java_util_Optional$umlp_backendrte_common_NotificationScope(_timeEnded: (Date | null), scope: NotificationScope) {
        const oldValue: (Date | null) = this._timeEnded;
        this._timeEnded = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_timeEnded));
        this.setTimeEndedPresent(true);
        this.checkTimeEnded();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTimeEnded(<SimulationRun><unknown>this, oldValue, _timeEnded, scope)
        })(oldValue));
    }

    public async setTimeEnded(_timeEnded?: any, scope?: any) {
        if (((_timeEnded != null) || _timeEnded === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTimeEnded$java_util_Optional$umlp_backendrte_common_NotificationScope(_timeEnded, scope);
        } else if (((_timeEnded != null) || _timeEnded === null) && scope === undefined) {
            return <any>await this.setTimeEnded$java_util_Optional(_timeEnded);
        } else throw new Error('invalid overload');
    }

    public setTimeEndedPresent(val: boolean) {
    }

    public getDuration(): number {
        return this._duration;
    }

    public async setDuration$java_lang_Long(_duration: number) {
        await this.setDuration$java_lang_Long$umlp_backendrte_common_NotificationScope(_duration, NotificationScope.ALL);
    }

    public async setDuration$java_lang_Long$umlp_backendrte_common_NotificationScope(_duration: number, scope: NotificationScope) {
        const oldValue: number = this._duration;
        this._duration = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_duration));
        this.setDurationPresent(true);
        this.checkDuration();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetDuration(<SimulationRun><unknown>this, oldValue, _duration, scope)
        })(oldValue));
    }

    public async setDuration(_duration?: any, scope?: any) {
        if (((typeof _duration === 'number') || _duration === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setDuration$java_lang_Long$umlp_backendrte_common_NotificationScope(_duration, scope);
        } else if (((typeof _duration === 'number') || _duration === null) && scope === undefined) {
            return <any>await this.setDuration$java_lang_Long(_duration);
        } else throw new Error('invalid overload');
    }

    public setDurationPresent(val: boolean) {
    }

    public getVectorG(): number {
        return this._vectorG;
    }

    public async setVectorG$java_lang_Double(_vectorG: number) {
        await this.setVectorG$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorG, NotificationScope.ALL);
    }

    public async setVectorG$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorG: number, scope: NotificationScope) {
        const oldValue: number = this._vectorG;
        this._vectorG = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_vectorG));
        this.setVectorGPresent(true);
        this.checkVectorG();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetVectorG(<SimulationRun><unknown>this, oldValue, _vectorG, scope)
        })(oldValue));
    }

    public async setVectorG(_vectorG?: any, scope?: any) {
        if (((typeof _vectorG === 'number') || _vectorG === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setVectorG$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorG, scope);
        } else if (((typeof _vectorG === 'number') || _vectorG === null) && scope === undefined) {
            return <any>await this.setVectorG$java_lang_Double(_vectorG);
        } else throw new Error('invalid overload');
    }

    public setVectorGPresent(val: boolean) {
    }

    public getVectorMSortingLine01(): number {
        return this._vectorMSortingLine01;
    }

    public async setVectorMSortingLine01$java_lang_Double(_vectorMSortingLine01: number) {
        await this.setVectorMSortingLine01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMSortingLine01, NotificationScope.ALL);
    }

    public async setVectorMSortingLine01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMSortingLine01: number, scope: NotificationScope) {
        const oldValue: number = this._vectorMSortingLine01;
        this._vectorMSortingLine01 = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_vectorMSortingLine01));
        this.setVectorMSortingLine01Present(true);
        this.checkVectorMSortingLine01();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetVectorMSortingLine01(<SimulationRun><unknown>this, oldValue, _vectorMSortingLine01, scope)
        })(oldValue));
    }

    public async setVectorMSortingLine01(_vectorMSortingLine01?: any, scope?: any) {
        if (((typeof _vectorMSortingLine01 === 'number') || _vectorMSortingLine01 === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setVectorMSortingLine01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMSortingLine01, scope);
        } else if (((typeof _vectorMSortingLine01 === 'number') || _vectorMSortingLine01 === null) && scope === undefined) {
            return <any>await this.setVectorMSortingLine01$java_lang_Double(_vectorMSortingLine01);
        } else throw new Error('invalid overload');
    }

    public setVectorMSortingLine01Present(val: boolean) {
    }

    public getVectorMVacuumGripper02(): number {
        return this._vectorMVacuumGripper02;
    }

    public async setVectorMVacuumGripper02$java_lang_Double(_vectorMVacuumGripper02: number) {
        await this.setVectorMVacuumGripper02$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMVacuumGripper02, NotificationScope.ALL);
    }

    public async setVectorMVacuumGripper02$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMVacuumGripper02: number, scope: NotificationScope) {
        const oldValue: number = this._vectorMVacuumGripper02;
        this._vectorMVacuumGripper02 = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_vectorMVacuumGripper02));
        this.setVectorMVacuumGripper02Present(true);
        this.checkVectorMVacuumGripper02();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetVectorMVacuumGripper02(<SimulationRun><unknown>this, oldValue, _vectorMVacuumGripper02, scope)
        })(oldValue));
    }

    public async setVectorMVacuumGripper02(_vectorMVacuumGripper02?: any, scope?: any) {
        if (((typeof _vectorMVacuumGripper02 === 'number') || _vectorMVacuumGripper02 === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setVectorMVacuumGripper02$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMVacuumGripper02, scope);
        } else if (((typeof _vectorMVacuumGripper02 === 'number') || _vectorMVacuumGripper02 === null) && scope === undefined) {
            return <any>await this.setVectorMVacuumGripper02$java_lang_Double(_vectorMVacuumGripper02);
        } else throw new Error('invalid overload');
    }

    public setVectorMVacuumGripper02Present(val: boolean) {
    }

    public getVectorMConveyorBelt01(): number {
        return this._vectorMConveyorBelt01;
    }

    public async setVectorMConveyorBelt01$java_lang_Double(_vectorMConveyorBelt01: number) {
        await this.setVectorMConveyorBelt01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMConveyorBelt01, NotificationScope.ALL);
    }

    public async setVectorMConveyorBelt01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMConveyorBelt01: number, scope: NotificationScope) {
        const oldValue: number = this._vectorMConveyorBelt01;
        this._vectorMConveyorBelt01 = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_vectorMConveyorBelt01));
        this.setVectorMConveyorBelt01Present(true);
        this.checkVectorMConveyorBelt01();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetVectorMConveyorBelt01(<SimulationRun><unknown>this, oldValue, _vectorMConveyorBelt01, scope)
        })(oldValue));
    }

    public async setVectorMConveyorBelt01(_vectorMConveyorBelt01?: any, scope?: any) {
        if (((typeof _vectorMConveyorBelt01 === 'number') || _vectorMConveyorBelt01 === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setVectorMConveyorBelt01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMConveyorBelt01, scope);
        } else if (((typeof _vectorMConveyorBelt01 === 'number') || _vectorMConveyorBelt01 === null) && scope === undefined) {
            return <any>await this.setVectorMConveyorBelt01$java_lang_Double(_vectorMConveyorBelt01);
        } else throw new Error('invalid overload');
    }

    public setVectorMConveyorBelt01Present(val: boolean) {
    }

    public getVectorMVacuumGripper01(): number {
        return this._vectorMVacuumGripper01;
    }

    public async setVectorMVacuumGripper01$java_lang_Double(_vectorMVacuumGripper01: number) {
        await this.setVectorMVacuumGripper01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMVacuumGripper01, NotificationScope.ALL);
    }

    public async setVectorMVacuumGripper01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMVacuumGripper01: number, scope: NotificationScope) {
        const oldValue: number = this._vectorMVacuumGripper01;
        this._vectorMVacuumGripper01 = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_vectorMVacuumGripper01));
        this.setVectorMVacuumGripper01Present(true);
        this.checkVectorMVacuumGripper01();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetVectorMVacuumGripper01(<SimulationRun><unknown>this, oldValue, _vectorMVacuumGripper01, scope)
        })(oldValue));
    }

    public async setVectorMVacuumGripper01(_vectorMVacuumGripper01?: any, scope?: any) {
        if (((typeof _vectorMVacuumGripper01 === 'number') || _vectorMVacuumGripper01 === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setVectorMVacuumGripper01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMVacuumGripper01, scope);
        } else if (((typeof _vectorMVacuumGripper01 === 'number') || _vectorMVacuumGripper01 === null) && scope === undefined) {
            return <any>await this.setVectorMVacuumGripper01$java_lang_Double(_vectorMVacuumGripper01);
        } else throw new Error('invalid overload');
    }

    public setVectorMVacuumGripper01Present(val: boolean) {
    }

    public getVectorMMultiProcessing01(): number {
        return this._vectorMMultiProcessing01;
    }

    public async setVectorMMultiProcessing01$java_lang_Double(_vectorMMultiProcessing01: number) {
        await this.setVectorMMultiProcessing01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMMultiProcessing01, NotificationScope.ALL);
    }

    public async setVectorMMultiProcessing01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMMultiProcessing01: number, scope: NotificationScope) {
        const oldValue: number = this._vectorMMultiProcessing01;
        this._vectorMMultiProcessing01 = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_vectorMMultiProcessing01));
        this.setVectorMMultiProcessing01Present(true);
        this.checkVectorMMultiProcessing01();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetVectorMMultiProcessing01(<SimulationRun><unknown>this, oldValue, _vectorMMultiProcessing01, scope)
        })(oldValue));
    }

    public async setVectorMMultiProcessing01(_vectorMMultiProcessing01?: any, scope?: any) {
        if (((typeof _vectorMMultiProcessing01 === 'number') || _vectorMMultiProcessing01 === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setVectorMMultiProcessing01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMMultiProcessing01, scope);
        } else if (((typeof _vectorMMultiProcessing01 === 'number') || _vectorMMultiProcessing01 === null) && scope === undefined) {
            return <any>await this.setVectorMMultiProcessing01$java_lang_Double(_vectorMMultiProcessing01);
        } else throw new Error('invalid overload');
    }

    public setVectorMMultiProcessing01Present(val: boolean) {
    }

    public getVectorMHighBay01(): number {
        return this._vectorMHighBay01;
    }

    public async setVectorMHighBay01$java_lang_Double(_vectorMHighBay01: number) {
        await this.setVectorMHighBay01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMHighBay01, NotificationScope.ALL);
    }

    public async setVectorMHighBay01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMHighBay01: number, scope: NotificationScope) {
        const oldValue: number = this._vectorMHighBay01;
        this._vectorMHighBay01 = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_vectorMHighBay01));
        this.setVectorMHighBay01Present(true);
        this.checkVectorMHighBay01();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetVectorMHighBay01(<SimulationRun><unknown>this, oldValue, _vectorMHighBay01, scope)
        })(oldValue));
    }

    public async setVectorMHighBay01(_vectorMHighBay01?: any, scope?: any) {
        if (((typeof _vectorMHighBay01 === 'number') || _vectorMHighBay01 === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setVectorMHighBay01$java_lang_Double$umlp_backendrte_common_NotificationScope(_vectorMHighBay01, scope);
        } else if (((typeof _vectorMHighBay01 === 'number') || _vectorMHighBay01 === null) && scope === undefined) {
            return <any>await this.setVectorMHighBay01$java_lang_Double(_vectorMHighBay01);
        } else throw new Error('invalid overload');
    }

    public setVectorMHighBay01Present(val: boolean) {
    }

    public getExpectedPackages(): number {
        return this._expectedPackages;
    }

    public async setExpectedPackages$java_lang_Integer(_expectedPackages: number) {
        await this.setExpectedPackages$java_lang_Integer$umlp_backendrte_common_NotificationScope(_expectedPackages, NotificationScope.ALL);
    }

    public async setExpectedPackages$java_lang_Integer$umlp_backendrte_common_NotificationScope(_expectedPackages: number, scope: NotificationScope) {
        const oldValue: number = this._expectedPackages;
        this._expectedPackages = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_expectedPackages));
        this.setExpectedPackagesPresent(true);
        this.checkExpectedPackages();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetExpectedPackages(<SimulationRun><unknown>this, oldValue, _expectedPackages, scope)
        })(oldValue));
    }

    public async setExpectedPackages(_expectedPackages?: any, scope?: any) {
        if (((typeof _expectedPackages === 'number') || _expectedPackages === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setExpectedPackages$java_lang_Integer$umlp_backendrte_common_NotificationScope(_expectedPackages, scope);
        } else if (((typeof _expectedPackages === 'number') || _expectedPackages === null) && scope === undefined) {
            return <any>await this.setExpectedPackages$java_lang_Integer(_expectedPackages);
        } else throw new Error('invalid overload');
    }

    public setExpectedPackagesPresent(val: boolean) {
    }

    public getGeneratedPackages(): number {
        return this._generatedPackages;
    }

    public async setGeneratedPackages$java_lang_Integer(_generatedPackages: number) {
        await this.setGeneratedPackages$java_lang_Integer$umlp_backendrte_common_NotificationScope(_generatedPackages, NotificationScope.ALL);
    }

    public async setGeneratedPackages$java_lang_Integer$umlp_backendrte_common_NotificationScope(_generatedPackages: number, scope: NotificationScope) {
        const oldValue: number = this._generatedPackages;
        this._generatedPackages = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_generatedPackages));
        this.setGeneratedPackagesPresent(true);
        this.checkGeneratedPackages();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetGeneratedPackages(<SimulationRun><unknown>this, oldValue, _generatedPackages, scope)
        })(oldValue));
    }

    public async setGeneratedPackages(_generatedPackages?: any, scope?: any) {
        if (((typeof _generatedPackages === 'number') || _generatedPackages === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setGeneratedPackages$java_lang_Integer$umlp_backendrte_common_NotificationScope(_generatedPackages, scope);
        } else if (((typeof _generatedPackages === 'number') || _generatedPackages === null) && scope === undefined) {
            return <any>await this.setGeneratedPackages$java_lang_Integer(_generatedPackages);
        } else throw new Error('invalid overload');
    }

    public setGeneratedPackagesPresent(val: boolean) {
    }

    public getEstimatedThroughput(): number {
        return this._estimatedThroughput;
    }

    public async setEstimatedThroughput$java_lang_Integer(_estimatedThroughput: number) {
        await this.setEstimatedThroughput$java_lang_Integer$umlp_backendrte_common_NotificationScope(_estimatedThroughput, NotificationScope.ALL);
    }

    public async setEstimatedThroughput$java_lang_Integer$umlp_backendrte_common_NotificationScope(_estimatedThroughput: number, scope: NotificationScope) {
        const oldValue: number = this._estimatedThroughput;
        this._estimatedThroughput = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_estimatedThroughput));
        this.setEstimatedThroughputPresent(true);
        this.checkEstimatedThroughput();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetEstimatedThroughput(<SimulationRun><unknown>this, oldValue, _estimatedThroughput, scope)
        })(oldValue));
    }

    public async setEstimatedThroughput(_estimatedThroughput?: any, scope?: any) {
        if (((typeof _estimatedThroughput === 'number') || _estimatedThroughput === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setEstimatedThroughput$java_lang_Integer$umlp_backendrte_common_NotificationScope(_estimatedThroughput, scope);
        } else if (((typeof _estimatedThroughput === 'number') || _estimatedThroughput === null) && scope === undefined) {
            return <any>await this.setEstimatedThroughput$java_lang_Integer(_estimatedThroughput);
        } else throw new Error('invalid overload');
    }

    public setEstimatedThroughputPresent(val: boolean) {
    }

    public getRealThroughput(): number {
        return this._realThroughput;
    }

    public async setRealThroughput$java_lang_Double(_realThroughput: number) {
        await this.setRealThroughput$java_lang_Double$umlp_backendrte_common_NotificationScope(_realThroughput, NotificationScope.ALL);
    }

    public async setRealThroughput$java_lang_Double$umlp_backendrte_common_NotificationScope(_realThroughput: number, scope: NotificationScope) {
        const oldValue: number = this._realThroughput;
        this._realThroughput = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_realThroughput));
        this.setRealThroughputPresent(true);
        this.checkRealThroughput();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRealThroughput(<SimulationRun><unknown>this, oldValue, _realThroughput, scope)
        })(oldValue));
    }

    public async setRealThroughput(_realThroughput?: any, scope?: any) {
        if (((typeof _realThroughput === 'number') || _realThroughput === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRealThroughput$java_lang_Double$umlp_backendrte_common_NotificationScope(_realThroughput, scope);
        } else if (((typeof _realThroughput === 'number') || _realThroughput === null) && scope === undefined) {
            return <any>await this.setRealThroughput$java_lang_Double(_realThroughput);
        } else throw new Error('invalid overload');
    }

    public setRealThroughputPresent(val: boolean) {
    }

    public getEstimatedTimePerPackage(): number {
        return this._estimatedTimePerPackage;
    }

    public async setEstimatedTimePerPackage$java_lang_Integer(_estimatedTimePerPackage: number) {
        await this.setEstimatedTimePerPackage$java_lang_Integer$umlp_backendrte_common_NotificationScope(_estimatedTimePerPackage, NotificationScope.ALL);
    }

    public async setEstimatedTimePerPackage$java_lang_Integer$umlp_backendrte_common_NotificationScope(_estimatedTimePerPackage: number, scope: NotificationScope) {
        const oldValue: number = this._estimatedTimePerPackage;
        this._estimatedTimePerPackage = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_estimatedTimePerPackage));
        this.setEstimatedTimePerPackagePresent(true);
        this.checkEstimatedTimePerPackage();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetEstimatedTimePerPackage(<SimulationRun><unknown>this, oldValue, _estimatedTimePerPackage, scope)
        })(oldValue));
    }

    public async setEstimatedTimePerPackage(_estimatedTimePerPackage?: any, scope?: any) {
        if (((typeof _estimatedTimePerPackage === 'number') || _estimatedTimePerPackage === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setEstimatedTimePerPackage$java_lang_Integer$umlp_backendrte_common_NotificationScope(_estimatedTimePerPackage, scope);
        } else if (((typeof _estimatedTimePerPackage === 'number') || _estimatedTimePerPackage === null) && scope === undefined) {
            return <any>await this.setEstimatedTimePerPackage$java_lang_Integer(_estimatedTimePerPackage);
        } else throw new Error('invalid overload');
    }

    public setEstimatedTimePerPackagePresent(val: boolean) {
    }

    public getRealTimePerPackage(): number {
        return this._realTimePerPackage;
    }

    public async setRealTimePerPackage$java_lang_Double(_realTimePerPackage: number) {
        await this.setRealTimePerPackage$java_lang_Double$umlp_backendrte_common_NotificationScope(_realTimePerPackage, NotificationScope.ALL);
    }

    public async setRealTimePerPackage$java_lang_Double$umlp_backendrte_common_NotificationScope(_realTimePerPackage: number, scope: NotificationScope) {
        const oldValue: number = this._realTimePerPackage;
        this._realTimePerPackage = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_realTimePerPackage));
        this.setRealTimePerPackagePresent(true);
        this.checkRealTimePerPackage();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRealTimePerPackage(<SimulationRun><unknown>this, oldValue, _realTimePerPackage, scope)
        })(oldValue));
    }

    public async setRealTimePerPackage(_realTimePerPackage?: any, scope?: any) {
        if (((typeof _realTimePerPackage === 'number') || _realTimePerPackage === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRealTimePerPackage$java_lang_Double$umlp_backendrte_common_NotificationScope(_realTimePerPackage, scope);
        } else if (((typeof _realTimePerPackage === 'number') || _realTimePerPackage === null) && scope === undefined) {
            return <any>await this.setRealTimePerPackage$java_lang_Double(_realTimePerPackage);
        } else throw new Error('invalid overload');
    }

    public setRealTimePerPackagePresent(val: boolean) {
    }

    public async containsPackagesPerHour(element: any): Promise<boolean> {
        return await this.getPackagesPerHourList().contains(element);
    }

    public async containsAllPackagesPerHour(collection: Array<any>): Promise<boolean> {
        return await this.getPackagesPerHourList().containsAll(collection);
    }

    public isEmptyPackagesPerHour(): boolean {
        return this.getPackagesPerHourList().isEmpty();
    }

    public iteratorPackagesPerHour(): any {
        return this.getPackagesPerHourList().iterator();
    }

    public sizePackagesPerHour(): number {
        return this.getPackagesPerHourList().size();
    }

    public async getPackagesPerHour(index: number): Promise<number> {
        return await this.getPackagesPerHourList().get(index);
    }

    public async indexOfPackagesPerHour(element: any): Promise<number> {
        return await this.getPackagesPerHourList().indexOf(element);
    }

    public async lastIndexOfPackagesPerHour(element: any): Promise<number> {
        return await this.getPackagesPerHourList().lastIndexOf(element);
    }

    public async equalsPackagesPerHour(o: any): Promise<boolean> {
        return await this.getPackagesPerHourList().equals(o);
    }

    public listIteratorPackagesPerHour$(): any {
        return this.getPackagesPerHourList().listIterator();
    }

    public listIteratorPackagesPerHour$int(index: number): any {
        return this.getPackagesPerHourList().listIterator(index);
    }

    public listIteratorPackagesPerHour(index?: any): any {
        if (((typeof index === 'number') || index === null)) {
            return <any>this.listIteratorPackagesPerHour$int(index);
        } else if (index === undefined) {
            return <any>this.listIteratorPackagesPerHour$();
        } else throw new Error('invalid overload');
    }

    public subListPackagesPerHour(start: number, end: number): IUMLPList<number> {
        return this.getPackagesPerHourList().subList(start, end);
    }

    public getPackagesPerHourList(): IUMLPList<number> {
        return this._packagesPerHour;
    }

    public async addPackagesPerHour$int$java_lang_Integer(index: number, element: number) {
        await this.addPackagesPerHour$int$java_lang_Integer$umlp_backendrte_common_NotificationScope(index, element, NotificationScope.ALL);
    }

    public async removePackagesPerHour$int(index: number): Promise<number> {
        return await this.removePackagesPerHour$int$umlp_backendrte_common_NotificationScope(index, NotificationScope.ALL);
    }

    public async addPackagesPerHour$int$java_lang_Integer$umlp_backendrte_common_NotificationScope(index: number, element: number, scope: NotificationScope) {
        await this._packagesPerHour.add(index, element);
        this.setPackagesPerHourPresent(true);
        this.checkPackagesPerHour();
        this.simulationRunObservers.forEach(async (obs) => await obs.maybeNotifyAddPackagesPerHour(<SimulationRun><unknown>this, element, index, scope));
    }

    public async addPackagesPerHour(index?: any, element?: any, scope?: any) {
        if (((typeof index === 'number') || index === null) && ((typeof element === 'number') || element === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.addPackagesPerHour$int$java_lang_Integer$umlp_backendrte_common_NotificationScope(index, element, scope);
        } else if (((typeof index === 'number') || index === null) && ((typeof element === 'number') || element === null) && scope === undefined) {
            return <any>await this.addPackagesPerHour$int$java_lang_Integer(index, element);
        } else throw new Error('invalid overload');
    }

    public async removePackagesPerHour$int$umlp_backendrte_common_NotificationScope(index: number, scope: NotificationScope): Promise<number> {
        const element: number = await this._packagesPerHour.removeIndex(index);
        this.checkPackagesPerHour();
        this.simulationRunObservers.forEach(((element) => {
            return async (obs) => await obs.maybeNotifyRemovePackagesPerHour(<SimulationRun><unknown>this, element, index, scope)
        })(element));
        return element;
    }

    public async removePackagesPerHour(index?: any, scope?: any): Promise<number> {
        if (((typeof index === 'number') || index === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.removePackagesPerHour$int$umlp_backendrte_common_NotificationScope(index, scope);
        } else if (((typeof index === 'number') || index === null) && scope === undefined) {
            return <any>await this.removePackagesPerHour$int(index);
        } else throw new Error('invalid overload');
    }

    public setPackagesPerHourPresent(val: boolean) {
    }

    public getTotalEnergy(): number {
        return this._totalEnergy;
    }

    public async setTotalEnergy$java_lang_Double(_totalEnergy: number) {
        await this.setTotalEnergy$java_lang_Double$umlp_backendrte_common_NotificationScope(_totalEnergy, NotificationScope.ALL);
    }

    public async setTotalEnergy$java_lang_Double$umlp_backendrte_common_NotificationScope(_totalEnergy: number, scope: NotificationScope) {
        const oldValue: number = this._totalEnergy;
        this._totalEnergy = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_totalEnergy));
        this.setTotalEnergyPresent(true);
        this.checkTotalEnergy();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTotalEnergy(<SimulationRun><unknown>this, oldValue, _totalEnergy, scope)
        })(oldValue));
    }

    public async setTotalEnergy(_totalEnergy?: any, scope?: any) {
        if (((typeof _totalEnergy === 'number') || _totalEnergy === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTotalEnergy$java_lang_Double$umlp_backendrte_common_NotificationScope(_totalEnergy, scope);
        } else if (((typeof _totalEnergy === 'number') || _totalEnergy === null) && scope === undefined) {
            return <any>await this.setTotalEnergy$java_lang_Double(_totalEnergy);
        } else throw new Error('invalid overload');
    }

    public setTotalEnergyPresent(val: boolean) {
    }

    public async containsEnergySeries(element: any): Promise<boolean> {
        return await this.getEnergySeriesList().contains(element);
    }

    public async containsAllEnergySeries(collection: Array<any>): Promise<boolean> {
        return await this.getEnergySeriesList().containsAll(collection);
    }

    public isEmptyEnergySeries(): boolean {
        return this.getEnergySeriesList().isEmpty();
    }

    public iteratorEnergySeries(): any {
        return this.getEnergySeriesList().iterator();
    }

    public sizeEnergySeries(): number {
        return this.getEnergySeriesList().size();
    }

    public async getEnergySeries(index: number): Promise<number> {
        return await this.getEnergySeriesList().get(index);
    }

    public async indexOfEnergySeries(element: any): Promise<number> {
        return await this.getEnergySeriesList().indexOf(element);
    }

    public async lastIndexOfEnergySeries(element: any): Promise<number> {
        return await this.getEnergySeriesList().lastIndexOf(element);
    }

    public async equalsEnergySeries(o: any): Promise<boolean> {
        return await this.getEnergySeriesList().equals(o);
    }

    public listIteratorEnergySeries$(): any {
        return this.getEnergySeriesList().listIterator();
    }

    public listIteratorEnergySeries$int(index: number): any {
        return this.getEnergySeriesList().listIterator(index);
    }

    public listIteratorEnergySeries(index?: any): any {
        if (((typeof index === 'number') || index === null)) {
            return <any>this.listIteratorEnergySeries$int(index);
        } else if (index === undefined) {
            return <any>this.listIteratorEnergySeries$();
        } else throw new Error('invalid overload');
    }

    public subListEnergySeries(start: number, end: number): IUMLPList<number> {
        return this.getEnergySeriesList().subList(start, end);
    }

    public getEnergySeriesList(): IUMLPList<number> {
        return this._energySeries;
    }

    public async addEnergySeries$int$java_lang_Double(index: number, element: number) {
        await this.addEnergySeries$int$java_lang_Double$umlp_backendrte_common_NotificationScope(index, element, NotificationScope.ALL);
    }

    public async removeEnergySeries$int(index: number): Promise<number> {
        return await this.removeEnergySeries$int$umlp_backendrte_common_NotificationScope(index, NotificationScope.ALL);
    }

    public async addEnergySeries$int$java_lang_Double$umlp_backendrte_common_NotificationScope(index: number, element: number, scope: NotificationScope) {
        await this._energySeries.add(index, element);
        this.setEnergySeriesPresent(true);
        this.checkEnergySeries();
        this.simulationRunObservers.forEach(async (obs) => await obs.maybeNotifyAddEnergySeries(<SimulationRun><unknown>this, element, index, scope));
    }

    public async addEnergySeries(index?: any, element?: any, scope?: any) {
        if (((typeof index === 'number') || index === null) && ((typeof element === 'number') || element === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.addEnergySeries$int$java_lang_Double$umlp_backendrte_common_NotificationScope(index, element, scope);
        } else if (((typeof index === 'number') || index === null) && ((typeof element === 'number') || element === null) && scope === undefined) {
            return <any>await this.addEnergySeries$int$java_lang_Double(index, element);
        } else throw new Error('invalid overload');
    }

    public async removeEnergySeries$int$umlp_backendrte_common_NotificationScope(index: number, scope: NotificationScope): Promise<number> {
        const element: number = await this._energySeries.removeIndex(index);
        this.checkEnergySeries();
        this.simulationRunObservers.forEach(((element) => {
            return async (obs) => await obs.maybeNotifyRemoveEnergySeries(<SimulationRun><unknown>this, element, index, scope)
        })(element));
        return element;
    }

    public async removeEnergySeries(index?: any, scope?: any): Promise<number> {
        if (((typeof index === 'number') || index === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.removeEnergySeries$int$umlp_backendrte_common_NotificationScope(index, scope);
        } else if (((typeof index === 'number') || index === null) && scope === undefined) {
            return <any>await this.removeEnergySeries$int(index);
        } else throw new Error('invalid overload');
    }

    public setEnergySeriesPresent(val: boolean) {
    }

    public async containsEnergySeriesMinutes(element: any): Promise<boolean> {
        return await this.getEnergySeriesMinutesList().contains(element);
    }

    public async containsAllEnergySeriesMinutes(collection: Array<any>): Promise<boolean> {
        return await this.getEnergySeriesMinutesList().containsAll(collection);
    }

    public isEmptyEnergySeriesMinutes(): boolean {
        return this.getEnergySeriesMinutesList().isEmpty();
    }

    public iteratorEnergySeriesMinutes(): any {
        return this.getEnergySeriesMinutesList().iterator();
    }

    public sizeEnergySeriesMinutes(): number {
        return this.getEnergySeriesMinutesList().size();
    }

    public async getEnergySeriesMinutes(index: number): Promise<number> {
        return await this.getEnergySeriesMinutesList().get(index);
    }

    public async indexOfEnergySeriesMinutes(element: any): Promise<number> {
        return await this.getEnergySeriesMinutesList().indexOf(element);
    }

    public async lastIndexOfEnergySeriesMinutes(element: any): Promise<number> {
        return await this.getEnergySeriesMinutesList().lastIndexOf(element);
    }

    public async equalsEnergySeriesMinutes(o: any): Promise<boolean> {
        return await this.getEnergySeriesMinutesList().equals(o);
    }

    public listIteratorEnergySeriesMinutes$(): any {
        return this.getEnergySeriesMinutesList().listIterator();
    }

    public listIteratorEnergySeriesMinutes$int(index: number): any {
        return this.getEnergySeriesMinutesList().listIterator(index);
    }

    public listIteratorEnergySeriesMinutes(index?: any): any {
        if (((typeof index === 'number') || index === null)) {
            return <any>this.listIteratorEnergySeriesMinutes$int(index);
        } else if (index === undefined) {
            return <any>this.listIteratorEnergySeriesMinutes$();
        } else throw new Error('invalid overload');
    }

    public subListEnergySeriesMinutes(start: number, end: number): IUMLPList<number> {
        return this.getEnergySeriesMinutesList().subList(start, end);
    }

    public getEnergySeriesMinutesList(): IUMLPList<number> {
        return this._energySeriesMinutes;
    }

    public async addEnergySeriesMinutes$int$java_lang_Double(index: number, element: number) {
        await this.addEnergySeriesMinutes$int$java_lang_Double$umlp_backendrte_common_NotificationScope(index, element, NotificationScope.ALL);
    }

    public async removeEnergySeriesMinutes$int(index: number): Promise<number> {
        return await this.removeEnergySeriesMinutes$int$umlp_backendrte_common_NotificationScope(index, NotificationScope.ALL);
    }

    public async addEnergySeriesMinutes$int$java_lang_Double$umlp_backendrte_common_NotificationScope(index: number, element: number, scope: NotificationScope) {
        await this._energySeriesMinutes.add(index, element);
        this.setEnergySeriesMinutesPresent(true);
        this.checkEnergySeriesMinutes();
        this.simulationRunObservers.forEach(async (obs) => await obs.maybeNotifyAddEnergySeriesMinutes(<SimulationRun><unknown>this, element, index, scope));
    }

    public async addEnergySeriesMinutes(index?: any, element?: any, scope?: any) {
        if (((typeof index === 'number') || index === null) && ((typeof element === 'number') || element === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.addEnergySeriesMinutes$int$java_lang_Double$umlp_backendrte_common_NotificationScope(index, element, scope);
        } else if (((typeof index === 'number') || index === null) && ((typeof element === 'number') || element === null) && scope === undefined) {
            return <any>await this.addEnergySeriesMinutes$int$java_lang_Double(index, element);
        } else throw new Error('invalid overload');
    }

    public async removeEnergySeriesMinutes$int$umlp_backendrte_common_NotificationScope(index: number, scope: NotificationScope): Promise<number> {
        const element: number = await this._energySeriesMinutes.removeIndex(index);
        this.checkEnergySeriesMinutes();
        this.simulationRunObservers.forEach(((element) => {
            return async (obs) => await obs.maybeNotifyRemoveEnergySeriesMinutes(<SimulationRun><unknown>this, element, index, scope)
        })(element));
        return element;
    }

    public async removeEnergySeriesMinutes(index?: any, scope?: any): Promise<number> {
        if (((typeof index === 'number') || index === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.removeEnergySeriesMinutes$int$umlp_backendrte_common_NotificationScope(index, scope);
        } else if (((typeof index === 'number') || index === null) && scope === undefined) {
            return <any>await this.removeEnergySeriesMinutes$int(index);
        } else throw new Error('invalid overload');
    }

    public setEnergySeriesMinutesPresent(val: boolean) {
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
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRunning(<SimulationRun><unknown>this, oldValue, _running, scope)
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

    checkName(): boolean {
        let res: boolean = true;
        if (this._name == null){
            res = false;
            SimulationRunErrorCollector.reportNameInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkTimeCreated(): boolean {
        let res: boolean = true;
        if (this._timeCreated == null){
            res = false;
            SimulationRunErrorCollector.reportTimeCreatedInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkTimeEnded(): boolean {
        const res: boolean = true;
        return res;
    }

    checkDuration(): boolean {
        let res: boolean = true;
        if (this._duration == null){
            res = false;
            SimulationRunErrorCollector.reportDurationInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkVectorG(): boolean {
        let res: boolean = true;
        if (this._vectorG == null){
            res = false;
            SimulationRunErrorCollector.reportVectorGInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkVectorMSortingLine01(): boolean {
        let res: boolean = true;
        if (this._vectorMSortingLine01 == null){
            res = false;
            SimulationRunErrorCollector.reportVectorMSortingLine01Invalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkVectorMVacuumGripper02(): boolean {
        let res: boolean = true;
        if (this._vectorMVacuumGripper02 == null){
            res = false;
            SimulationRunErrorCollector.reportVectorMVacuumGripper02Invalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkVectorMConveyorBelt01(): boolean {
        let res: boolean = true;
        if (this._vectorMConveyorBelt01 == null){
            res = false;
            SimulationRunErrorCollector.reportVectorMConveyorBelt01Invalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkVectorMVacuumGripper01(): boolean {
        let res: boolean = true;
        if (this._vectorMVacuumGripper01 == null){
            res = false;
            SimulationRunErrorCollector.reportVectorMVacuumGripper01Invalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkVectorMMultiProcessing01(): boolean {
        let res: boolean = true;
        if (this._vectorMMultiProcessing01 == null){
            res = false;
            SimulationRunErrorCollector.reportVectorMMultiProcessing01Invalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkVectorMHighBay01(): boolean {
        let res: boolean = true;
        if (this._vectorMHighBay01 == null){
            res = false;
            SimulationRunErrorCollector.reportVectorMHighBay01Invalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkExpectedPackages(): boolean {
        let res: boolean = true;
        if (this._expectedPackages == null){
            res = false;
            SimulationRunErrorCollector.reportExpectedPackagesInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkGeneratedPackages(): boolean {
        let res: boolean = true;
        if (this._generatedPackages == null){
            res = false;
            SimulationRunErrorCollector.reportGeneratedPackagesInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkEstimatedThroughput(): boolean {
        let res: boolean = true;
        if (this._estimatedThroughput == null){
            res = false;
            SimulationRunErrorCollector.reportEstimatedThroughputInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkRealThroughput(): boolean {
        let res: boolean = true;
        if (this._realThroughput == null){
            res = false;
            SimulationRunErrorCollector.reportRealThroughputInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkEstimatedTimePerPackage(): boolean {
        let res: boolean = true;
        if (this._estimatedTimePerPackage == null){
            res = false;
            SimulationRunErrorCollector.reportEstimatedTimePerPackageInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkRealTimePerPackage(): boolean {
        let res: boolean = true;
        if (this._realTimePerPackage == null){
            res = false;
            SimulationRunErrorCollector.reportRealTimePerPackageInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkPackagesPerHour(): boolean {
        const res: boolean = true;
        return res;
    }

    checkTotalEnergy(): boolean {
        let res: boolean = true;
        if (this._totalEnergy == null){
            res = false;
            SimulationRunErrorCollector.reportTotalEnergyInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkEnergySeries(): boolean {
        const res: boolean = true;
        return res;
    }

    checkEnergySeriesMinutes(): boolean {
        const res: boolean = true;
        return res;
    }

    checkRunning(): boolean {
        let res: boolean = true;
        if (this._running == null){
            res = false;
            SimulationRunErrorCollector.reportRunningInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkParams(): boolean {
        let res: boolean = true;
        if (this._params == null){
            res = false;
            SimulationRunErrorCollector.reportParamsInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    checkResults(): boolean {
        let res: boolean = true;
        if (this._internal_getResultsGemList() == null){
            res = false;
            SimulationRunErrorCollector.reportResultsInvalid(<SimulationRun><unknown>this);
        }
        return res;
    }

    public async getParams(): Promise<SimulationParameters> {
        return await this.getParamsGem().get();
    }

    public getParamsGem(): Gem<SimulationParameters> {
        return this._params;
    }

    public async setParams$ftdt_SimulationParameters(_params: SimulationParameters) {
        await this.setParams$ftdt_SimulationParameters$umlp_backendrte_common_NotificationScope(_params, NotificationScope.ALL);
    }

    public async setParams$ftdt_SimulationParameters$umlp_backendrte_common_NotificationScope(_params: SimulationParameters, scope: NotificationScope) {
        await this._internal_setParams$ftdt_SimulationParameters$umlp_backendrte_common_NotificationScope(_params, scope);
        this.setParamsPresent(true);
        this.checkParams();
    }

    public async setParams(_params?: any, scope?: any) {
        if (((_params != null && _params instanceof <any>SimulationParameters) || _params === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setParams$ftdt_SimulationParameters$umlp_backendrte_common_NotificationScope(_params, scope);
        } else if (((_params != null && _params instanceof <any>SimulationParameters) || _params === null) && scope === undefined) {
            return <any>await this.setParams$ftdt_SimulationParameters(_params);
        } else throw new Error('invalid overload');
    }

    public async setParamsGem$umlp_backendrte_common_Gem(_params: Gem<SimulationParameters>) {
        await this.setParamsGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope(_params, NotificationScope.ALL);
    }

    public async setParamsGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope(_params: Gem<SimulationParameters>, scope: NotificationScope) {
        const oldValue: Gem<SimulationParameters> = this._params;
        this._params = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_params));
        this.setParamsPresent(true);
        this.checkParams();
        this.simulationRunObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetParams(<SimulationRun><unknown>this, oldValue.getGemId(), _params.getGemId(), scope)
        })(oldValue));
    }

    public async setParamsGem(_params?: any, scope?: any) {
        if (((_params != null && _params instanceof <any>Gem) || _params === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setParamsGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope(_params, scope);
        } else if (((_params != null && _params instanceof <any>Gem) || _params === null) && scope === undefined) {
            return <any>await this.setParamsGem$umlp_backendrte_common_Gem(_params);
        } else throw new Error('invalid overload');
    }

    public async _internal_setParams$ftdt_SimulationParameters$umlp_backendrte_common_NotificationScope(o: SimulationParameters, scope: NotificationScope) {
        const oldValue: number = await this._params.isPresent() ? this._params.getGemId() : -1;
        if (oldValue === o.getGemId()){
            return;
        }
        this._params = <any>(new Gem<SimulationParameters>(o));
        for await(let obs of (await this.simulationRunObservers)) {
                        {
                await obs.maybeNotifySetParams(<SimulationRun><unknown>this, oldValue, o.getGemId(), scope);
            }
        }
    }

    public async _internal_setParams(o?: any, scope?: any) {
        if (((o != null && o instanceof <any>SimulationParameters) || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_setParams$ftdt_SimulationParameters$umlp_backendrte_common_NotificationScope(o, scope);
        } else if (((typeof o === 'number') || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_setParams$long$umlp_backendrte_common_NotificationScope(o, scope);
        } else throw new Error('invalid overload');
    }

    public async _internal_setParams$long$umlp_backendrte_common_NotificationScope(gemID: number, scope: NotificationScope) {
        const oldValue: number = await this._params.isPresent() ? this._params.getGemId() : -1;
        if (oldValue === gemID){
            return;
        }
        this._params = await FtdtManager.createSimulationParametersGem(gemID);
        for await(let obs of (await this.simulationRunObservers)) {
                        {
                await obs.maybeNotifySetParams(<SimulationRun><unknown>this, oldValue, gemID, scope);
            }
        }
    }

    public setParamsPresent(val: boolean) {
    }

    public async containsResults(o: MachineResult): Promise<boolean> {
        return await this._internal_getResultsGemList().contains(o.getGemId());
    }

    public async containsAllResults(o: Array<MachineResult>): Promise<boolean> {
        return await this._internal_getResultsGemList().containsAll(o);
    }

    public iteratorResults(): any {
        return /* unmodifiableList */new UMLPArrayList(this._internal_getResultsGemList()).listIterator();
    }

    public sizeResultss(): number {
        return this._internal_getResultsGemList().size();
    }

    public getResultsList(): IUMLPList<MachineResult> {
        return this._internal_getResultsGemList();
    }

    public subListResults(startIdxIncl: number, endIdxExcl: number): IUMLPList<MachineResult> {
        return /* unmodifiableList */new UMLPArrayList(this._internal_getResultsGemList()).subList(startIdxIncl, endIdxExcl);
    }

    public async getResults(index: number): Promise<MachineResult> {
        return await this._internal_getResultsGemList().get(index);
    }

    public _internal_getResultsGemList(): GemList<MachineResult> {
        return this._results;
    }

    public async addResults$ftdt_MachineResult$umlp_backendrte_common_NotificationScope(o: MachineResult, scope: NotificationScope) {
        await this.addResults$int$ftdt_MachineResult$umlp_backendrte_common_NotificationScope(this._results.size(), o, scope);
    }

    public async addResults$int$ftdt_MachineResult$umlp_backendrte_common_NotificationScope(index: number, o: MachineResult, scope: NotificationScope) {
        if (o == null){
            throw Object.defineProperty(new Error("Null argument not allowed here"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        if (!await this._results.contains(o.getGemId())){
            await this._internal_addResults$int$java_util_List$umlp_backendrte_common_NotificationScope(index, /* singletonList */new UMLPArrayList([o.getGemId()]), scope);
        }
    }

    public async addResults(index?: any, o?: any, scope?: any) {
        if (((typeof index === 'number') || index === null) && ((o != null && o instanceof <any>MachineResult) || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.addResults$int$ftdt_MachineResult$umlp_backendrte_common_NotificationScope(index, o, scope);
        } else if (((index != null && index instanceof <any>MachineResult) || index === null) && ((typeof o === 'number') || o === null) && scope === undefined) {
            return <any>await this.addResults$ftdt_MachineResult$umlp_backendrte_common_NotificationScope(index, o);
        } else if (((typeof index === 'number') || index === null) && ((o != null && o instanceof <any>MachineResult) || o === null) && scope === undefined) {
            return <any>await this.addResults$int$ftdt_MachineResult(index, o);
        } else if (((index != null && index instanceof <any>MachineResult) || index === null) && o === undefined && scope === undefined) {
            return <any>await this.addResults$ftdt_MachineResult(index);
        } else throw new Error('invalid overload');
    }

    public async addAllResultss$java_util_Collection$umlp_backendrte_common_NotificationScope(l: Array<MachineResult>, scope: NotificationScope) {
        if (l == null){
            throw Object.defineProperty(new Error("Null argument not allowed here"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        for(let index = 0; index < l.length; index++) {
            let o = l[index];
            {
                await this.addResults$ftdt_MachineResult$umlp_backendrte_common_NotificationScope(o, scope);
            }
        }
    }

    public async addAllResultss$int$java_util_List$umlp_backendrte_common_NotificationScope(idx: number, l: IUMLPList<MachineResult>, scope: NotificationScope) {
        if (idx < 0){
            throw Object.defineProperty(new Error("idx must be 0 or higher"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        if (idx > this._results.size()){
            throw Object.defineProperty(new Error("idx must be at most owns.size"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        const list: IUMLPList<number> = <any>(new UMLPArrayList());
        for await(let s of (await l)) {
                        {
                const id: number = s.getGemId();
                await list.add(id);
            }
        }
        await this._internal_addResults$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, list, scope);
    }

    public async addAllResultss(idx?: any, l?: any, scope?: any) {
        if (((typeof idx === 'number') || idx === null) && (((l != null && (l instanceof UMLPArrayList || l instanceof GemList || l instanceof Array))) || l === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.addAllResultss$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, l, scope);
        } else if (((idx != null && (idx instanceof Array)) || idx === null) && ((typeof l === 'number') || l === null) && scope === undefined) {
            return <any>await this.addAllResultss$java_util_Collection$umlp_backendrte_common_NotificationScope(idx, l);
        } else if (((typeof idx === 'number') || idx === null) && (((l != null && (l instanceof UMLPArrayList || l instanceof GemList || l instanceof Array))) || l === null) && scope === undefined) {
            return <any>await this.addAllResultss$int$java_util_List(idx, l);
        } else if (((idx != null && (idx instanceof Array)) || idx === null) && l === undefined && scope === undefined) {
            return <any>await this.addAllResultss$java_util_Collection(idx);
        } else throw new Error('invalid overload');
    }

    public async _internal_addResults$int$java_util_List$umlp_backendrte_common_NotificationScope(idx: number, gemIDs: IUMLPList<number>, scope: NotificationScope) {
        if (idx < 0){
            throw Object.defineProperty(new Error("idx must be 0 or higher"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        if (idx > this._results.size()){
            throw Object.defineProperty(new Error("idx must be at most results.size"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        await this._results._internal_add(idx, gemIDs);
        let currentIdx: number = idx;
        for await(let gemID of (await gemIDs)) {
                        {
                this.checkResults();
                for await(let obs of (await this.simulationRunObservers)) {
                                        {
                        await obs.maybeNotifyAddResults(<SimulationRun><unknown>this, gemID, currentIdx, scope);
                    }
                }
                currentIdx++;
            }
        }
    }

    public async _internal_addResults(idx?: any, gemIDs?: any, scope?: any) {
        if (((typeof idx === 'number') || idx === null) && (((gemIDs != null && (gemIDs instanceof UMLPArrayList || gemIDs instanceof GemList || gemIDs instanceof Array))) || gemIDs === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_addResults$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, gemIDs, scope);
        } else if (((typeof idx === 'number') || idx === null) && (((gemIDs != null && (gemIDs instanceof UMLPArrayList || gemIDs instanceof GemList || gemIDs instanceof Array))) || gemIDs === null) && scope === undefined) {
            return <any>await this._internal_addResults$int$java_util_List(idx, gemIDs);
        } else throw new Error('invalid overload');
    }

    public async INTERNAL_addResultsId$int$long$umlp_backendrte_common_NotificationScope(idx: number, gemID: number, scope: NotificationScope) {
        await this._results._internal_add(idx, /* asList */new UMLPArrayList([gemID]));
        this.simulationRunObservers.forEach(async (obs) => await obs.maybeNotifyAddResults(<SimulationRun><unknown>this, gemID, idx, scope));
    }

    public async INTERNAL_addResultsId(idx?: any, gemID?: any, scope?: any) {
        if (((typeof idx === 'number') || idx === null) && ((typeof gemID === 'number') || gemID === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.INTERNAL_addResultsId$int$long$umlp_backendrte_common_NotificationScope(idx, gemID, scope);
        } else if (((typeof idx === 'number') || idx === null) && ((typeof gemID === 'number') || gemID === null) && scope === undefined) {
            return <any>await this.INTERNAL_addResultsId$int$long(idx, gemID);
        } else throw new Error('invalid overload');
    }

    public async _internal_setResults$int$long$umlp_backendrte_common_NotificationScope(idx: number, gemID: number, scope: NotificationScope) {
        if (idx < 0){
            throw Object.defineProperty(new Error("idx must be 0 or higher"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        if (idx > this._results.size()){
            throw Object.defineProperty(new Error("idx must be at most results.size"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        let oldValue: number;
        if (this._results.size() > idx){
            oldValue = await this._results.getID(idx);
        } else {
            oldValue = -1;
        }
        if (oldValue === gemID){
            return;
        }
        this._results._internal_set(idx, gemID);
        this.checkResults();
        this.simulationRunObservers.forEach(((oldValue) => {
            return (obs) => obs.maybeNotifySetResults(<SimulationRun><unknown>this, idx, oldValue, gemID, scope)
        })(oldValue));
    }

    public async _internal_setResults(idx?: any, gemID?: any, scope?: any) {
        if (((typeof idx === 'number') || idx === null) && ((typeof gemID === 'number') || gemID === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_setResults$int$long$umlp_backendrte_common_NotificationScope(idx, gemID, scope);
        } else if (((typeof idx === 'number') || idx === null) && ((typeof gemID === 'number') || gemID === null) && scope === undefined) {
            return <any>await this._internal_setResults$int$long(idx, gemID);
        } else throw new Error('invalid overload');
    }

    public async removeResults$ftdt_MachineResult$umlp_backendrte_common_NotificationScope(o: MachineResult, scope: NotificationScope): Promise<boolean> {
        if (await this._results.contains(o.getGemId())){
            await this._internal_removeResults$java_util_Set$umlp_backendrte_common_NotificationScope(/* singleton */[(await this._results.indexOfId(o.getGemId()))], scope);
            return true;
        }
        return false;
    }

    public async removeResults(o?: any, scope?: any): Promise<any> {
        if (((o != null && o instanceof <any>MachineResult) || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.removeResults$ftdt_MachineResult$umlp_backendrte_common_NotificationScope(o, scope);
        } else if (((typeof o === 'number') || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.removeResults$int$umlp_backendrte_common_NotificationScope(o, scope);
        } else if (((o != null && o instanceof <any>MachineResult) || o === null) && scope === undefined) {
            return <any>await this.removeResults$ftdt_MachineResult(o);
        } else if (((typeof o === 'number') || o === null) && scope === undefined) {
            return <any>await this.removeResults$int(o);
        } else throw new Error('invalid overload');
    }

    public async removeResults$int$umlp_backendrte_common_NotificationScope(idx: number, scope: NotificationScope): Promise<MachineResult> {
        const c: MachineResult = await this._results.get(idx);
        await this._internal_removeResults$java_util_Set$umlp_backendrte_common_NotificationScope(/* singleton */[idx], scope);
        return c;
    }

    public async _internal_removeResults$java_util_Set$umlp_backendrte_common_NotificationScope(idxs: Array<number>, scope: NotificationScope) {
        const idxToId: Map<number, number> = <any>(new Map());
        for(let index = 0; index < idxs.length; index++) {
            let idx = idxs[index];
            {
                /* put */idxToId.set(idx, (await this._results.getID(idx)));
            }
        }
        await this._results._internal_remove(idxs);
        this.checkResults();
        {
            let array = /* entrySet */([...idxToId.entries()]);
            for(let index = 0; index < array.length; index++) {
                let e = array[index];
                {
                    this.simulationRunObservers.forEach(((e) => {
                        return async (obs) => await obs.maybeNotifyRemoveResults(<SimulationRun><unknown>this, /* getValue */e[1], /* getKey */e[0], scope)
                    })(e));
                }
            }
        }
    }

    public async _internal_removeResults(idxs?: any, scope?: any) {
        if (((idxs != null && (idxs instanceof Array)) || idxs === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_removeResults$java_util_Set$umlp_backendrte_common_NotificationScope(idxs, scope);
        } else if (((idxs != null && (idxs instanceof Array)) || idxs === null) && scope === undefined) {
            return <any>await this._internal_removeResults$java_util_Set(idxs);
        } else throw new Error('invalid overload');
    }

    public async addResults$ftdt_MachineResult(o: MachineResult) {
        await this.addResults$ftdt_MachineResult$umlp_backendrte_common_NotificationScope(o, NotificationScope.ALL);
    }

    public async addResults$int$ftdt_MachineResult(index: number, o: MachineResult) {
        await this.addResults$int$ftdt_MachineResult$umlp_backendrte_common_NotificationScope(index, o, NotificationScope.ALL);
    }

    public async addAllResultss$java_util_Collection(l: Array<MachineResult>) {
        await this.addAllResultss$java_util_Collection$umlp_backendrte_common_NotificationScope(l, NotificationScope.ALL);
    }

    public async addAllResultss$int$java_util_List(idx: number, l: IUMLPList<MachineResult>) {
        await this.addAllResultss$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, l, NotificationScope.ALL);
    }

    public async _internal_addResults$int$java_util_List(idx: number, gemIDs: IUMLPList<number>) {
        await this._internal_addResults$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, gemIDs, NotificationScope.ALL);
    }

    public async INTERNAL_addResultsId$int$long(idx: number, gemID: number) {
        await this.INTERNAL_addResultsId$int$long$umlp_backendrte_common_NotificationScope(idx, gemID, NotificationScope.ALL);
    }

    public async _internal_setResults$int$long(idx: number, gemID: number) {
        await this._internal_setResults$int$long$umlp_backendrte_common_NotificationScope(idx, gemID, NotificationScope.ALL);
    }

    public async removeResults$ftdt_MachineResult(o: MachineResult): Promise<boolean> {
        return await this.removeResults$ftdt_MachineResult$umlp_backendrte_common_NotificationScope(o, NotificationScope.ALL);
    }

    public async removeResults$int(idx: number): Promise<MachineResult> {
        return await this.removeResults$int$umlp_backendrte_common_NotificationScope(idx, NotificationScope.ALL);
    }

    public async _internal_removeResults$java_util_Set(idxs: Array<number>) {
        await this._internal_removeResults$java_util_Set$umlp_backendrte_common_NotificationScope(idxs, NotificationScope.ALL);
    }

    public async removeResultsByIdSure(gemId: number) {
        await this._results.removeIdSure(gemId);
    }

    public async clearResultss() {
        const var1: any = new UMLPArrayList(this._results).iterator();
        while((var1.hasNext())) {{
            const element: MachineResult = <MachineResult>var1.next();
            await this.removeResults$ftdt_MachineResult(element);
        }};
    }

    public async retainAllResultss(o: Array<MachineResult>) {
        if (o == null){
            throw Object.defineProperty(new Error("Null argument not allowed here"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        for(let index = 0; index < o.length; index++) {
            let s = o[index];
            {
                await this.removeResults$ftdt_MachineResult(s);
            }
        }
    }

    public setResultsPresent(val: boolean) {
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getExpectedPackagesValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getVectorMHighBay01ValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getVectorGValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getTotalEnergyValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getEstimatedTimePerPackageValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getVectorMConveyorBelt01ValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRealThroughputValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getParamsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getDurationValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getVectorMSortingLine01ValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRunningValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getVectorMMultiProcessing01ValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getTimeEndedValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getVectorMVacuumGripper02ValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getVectorMVacuumGripper01ValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getEstimatedThroughputValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getPackagesPerHourValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getTimeCreatedValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getGeneratedPackagesValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRealTimePerPackageValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getResultsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getEnergySeriesMinutesValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getEnergySeriesValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "SimulationRun";
}
SimulationRun["__class"] = "ftdt.SimulationRun";
SimulationRun["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SimulationRunErrorCollector } from 'ftdt/SimulationRunErrorCollector';


import { SimulationRunObserver } from 'ftdt/SimulationRunObserver';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { MachineResult } from 'ftdt/MachineResult';

