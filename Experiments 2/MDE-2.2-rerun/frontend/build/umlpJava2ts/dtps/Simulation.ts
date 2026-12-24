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

export class Simulation implements GemIdentifiable, GemBuildable {
    gemId: number;

    simulationObservers: IUMLPList<SimulationObserver>;

    _config: Gem<SimConfig>;

    _slots: GemList<SimMachine>;

    _simulationId: string;

    _name: string;

    _state: SimulationState;

    _failureReason: string;

    _fullSimulation: boolean;

    _machineKeys: string;

    _startTime: string;

    _duration: number;

    _totalConsumption: number;

    _avgConsumption: number;

    _countMachines: number;

    constructor() {
        this.gemId = -32;
        this.simulationObservers = <any>(new UMLPArrayList());
        this._config = <any>(new Gem<any>());
        if (this._slots === undefined) { this._slots = null; }
        if (this._simulationId === undefined) { this._simulationId = null; }
        if (this._name === undefined) { this._name = null; }
        if (this._state === undefined) { this._state = null; }
        if (this._failureReason === undefined) { this._failureReason = null; }
        this._fullSimulation = false;
        if (this._machineKeys === undefined) { this._machineKeys = null; }
        if (this._startTime === undefined) { this._startTime = null; }
        if (this._duration === undefined) { this._duration = null; }
        if (this._totalConsumption === undefined) { this._totalConsumption = null; }
        if (this._avgConsumption === undefined) { this._avgConsumption = null; }
        if (this._countMachines === undefined) { this._countMachines = null; }
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: SimulationObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on Simulation with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simulationObservers.add(o);
    }

    public async removeObserver(o: SimulationObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on Simulation with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simulationObservers.removeElement(o);
    }

    public async containsObserver(o: SimulationObserver): Promise<boolean> {
        return await this.simulationObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>Simulation){
            const simulation: Simulation = <Simulation>o;
            return (this.getGemId() === simulation.getGemId()) && (this._duration === simulation.getDuration()) && (this._totalConsumption === simulation.getTotalConsumption()) && (this._avgConsumption === simulation.getAvgConsumption()) && (this._countMachines === simulation.getCountMachines()) && /* equals */JavaUtilUtils.equalsSync(this._simulationId, simulation._simulationId) && /* equals */JavaUtilUtils.equalsSync(this._name, simulation._name) && /* equals */JavaUtilUtils.equalsSync(this._state, simulation._state) && /* equals */JavaUtilUtils.equalsSync(this._failureReason, simulation._failureReason) && /* equals */JavaUtilUtils.equalsSync(this._machineKeys, simulation._machineKeys) && /* equals */JavaUtilUtils.equalsSync(this._startTime, simulation._startTime) && this._fullSimulation === simulation.isFullSimulation() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getSimulationId(): string {
        return this._simulationId;
    }

    public async setSimulationId$java_lang_String(_simulationId: string) {
        await this.setSimulationId$java_lang_String$umlp_backendrte_common_NotificationScope(_simulationId, NotificationScope.ALL);
    }

    public async setSimulationId$java_lang_String$umlp_backendrte_common_NotificationScope(_simulationId: string, scope: NotificationScope) {
        const oldValue: string = this._simulationId;
        this._simulationId = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_simulationId));
        this.setSimulationIdPresent(true);
        this.checkSimulationId();
        this.simulationObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSimulationId(<Simulation><unknown>this, oldValue, _simulationId, scope)
        })(oldValue));
    }

    public async setSimulationId(_simulationId?: any, scope?: any) {
        if (((typeof _simulationId === 'string') || _simulationId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setSimulationId$java_lang_String$umlp_backendrte_common_NotificationScope(_simulationId, scope);
        } else if (((typeof _simulationId === 'string') || _simulationId === null) && scope === undefined) {
            return <any>await this.setSimulationId$java_lang_String(_simulationId);
        } else throw new Error('invalid overload');
    }

    public setSimulationIdPresent(val: boolean) {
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
        this.simulationObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetName(<Simulation><unknown>this, oldValue, _name, scope)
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

    public getState(): SimulationState {
        return this._state;
    }

    public async setState$dtps_SimulationState(_state: SimulationState) {
        await this.setState$dtps_SimulationState$umlp_backendrte_common_NotificationScope(_state, NotificationScope.ALL);
    }

    public async setState$dtps_SimulationState$umlp_backendrte_common_NotificationScope(_state: SimulationState, scope: NotificationScope) {
        const oldValue: SimulationState = this._state;
        this._state = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_state));
        this.setStatePresent(true);
        this.checkState();
        this.simulationObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetState(<Simulation><unknown>this, oldValue, _state, scope)
        })(oldValue));
    }

    public async setState(_state?: any, scope?: any) {
        if (((typeof _state === 'number') || _state === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setState$dtps_SimulationState$umlp_backendrte_common_NotificationScope(_state, scope);
        } else if (((typeof _state === 'number') || _state === null) && scope === undefined) {
            return <any>await this.setState$dtps_SimulationState(_state);
        } else throw new Error('invalid overload');
    }

    public setStatePresent(val: boolean) {
    }

    public getFailureReason(): string {
        return this._failureReason;
    }

    public async setFailureReason$java_lang_String(_failureReason: string) {
        await this.setFailureReason$java_lang_String$umlp_backendrte_common_NotificationScope(_failureReason, NotificationScope.ALL);
    }

    public async setFailureReason$java_lang_String$umlp_backendrte_common_NotificationScope(_failureReason: string, scope: NotificationScope) {
        const oldValue: string = this._failureReason;
        this._failureReason = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_failureReason));
        this.setFailureReasonPresent(true);
        this.checkFailureReason();
        this.simulationObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetFailureReason(<Simulation><unknown>this, oldValue, _failureReason, scope)
        })(oldValue));
    }

    public async setFailureReason(_failureReason?: any, scope?: any) {
        if (((typeof _failureReason === 'string') || _failureReason === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setFailureReason$java_lang_String$umlp_backendrte_common_NotificationScope(_failureReason, scope);
        } else if (((typeof _failureReason === 'string') || _failureReason === null) && scope === undefined) {
            return <any>await this.setFailureReason$java_lang_String(_failureReason);
        } else throw new Error('invalid overload');
    }

    public setFailureReasonPresent(val: boolean) {
    }

    public isFullSimulation(): boolean {
        return this._fullSimulation;
    }

    public async setFullSimulation$java_lang_Boolean(_fullSimulation: boolean) {
        await this.setFullSimulation$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fullSimulation, NotificationScope.ALL);
    }

    public async setFullSimulation$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fullSimulation: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._fullSimulation;
        this._fullSimulation = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_fullSimulation));
        this.setFullSimulationPresent(true);
        this.checkFullSimulation();
        this.simulationObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetFullSimulation(<Simulation><unknown>this, oldValue, _fullSimulation, scope)
        })(oldValue));
    }

    public async setFullSimulation(_fullSimulation?: any, scope?: any) {
        if (((typeof _fullSimulation === 'boolean') || _fullSimulation === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setFullSimulation$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_fullSimulation, scope);
        } else if (((typeof _fullSimulation === 'boolean') || _fullSimulation === null) && scope === undefined) {
            return <any>await this.setFullSimulation$java_lang_Boolean(_fullSimulation);
        } else throw new Error('invalid overload');
    }

    public setFullSimulationPresent(val: boolean) {
    }

    public getMachineKeys(): string {
        return this._machineKeys;
    }

    public async setMachineKeys$java_lang_String(_machineKeys: string) {
        await this.setMachineKeys$java_lang_String$umlp_backendrte_common_NotificationScope(_machineKeys, NotificationScope.ALL);
    }

    public async setMachineKeys$java_lang_String$umlp_backendrte_common_NotificationScope(_machineKeys: string, scope: NotificationScope) {
        const oldValue: string = this._machineKeys;
        this._machineKeys = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_machineKeys));
        this.setMachineKeysPresent(true);
        this.checkMachineKeys();
        this.simulationObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachineKeys(<Simulation><unknown>this, oldValue, _machineKeys, scope)
        })(oldValue));
    }

    public async setMachineKeys(_machineKeys?: any, scope?: any) {
        if (((typeof _machineKeys === 'string') || _machineKeys === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setMachineKeys$java_lang_String$umlp_backendrte_common_NotificationScope(_machineKeys, scope);
        } else if (((typeof _machineKeys === 'string') || _machineKeys === null) && scope === undefined) {
            return <any>await this.setMachineKeys$java_lang_String(_machineKeys);
        } else throw new Error('invalid overload');
    }

    public setMachineKeysPresent(val: boolean) {
    }

    public getStartTime(): string {
        return this._startTime;
    }

    public async setStartTime$java_lang_String(_startTime: string) {
        await this.setStartTime$java_lang_String$umlp_backendrte_common_NotificationScope(_startTime, NotificationScope.ALL);
    }

    public async setStartTime$java_lang_String$umlp_backendrte_common_NotificationScope(_startTime: string, scope: NotificationScope) {
        const oldValue: string = this._startTime;
        this._startTime = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_startTime));
        this.setStartTimePresent(true);
        this.checkStartTime();
        this.simulationObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetStartTime(<Simulation><unknown>this, oldValue, _startTime, scope)
        })(oldValue));
    }

    public async setStartTime(_startTime?: any, scope?: any) {
        if (((typeof _startTime === 'string') || _startTime === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setStartTime$java_lang_String$umlp_backendrte_common_NotificationScope(_startTime, scope);
        } else if (((typeof _startTime === 'string') || _startTime === null) && scope === undefined) {
            return <any>await this.setStartTime$java_lang_String(_startTime);
        } else throw new Error('invalid overload');
    }

    public setStartTimePresent(val: boolean) {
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
        this.simulationObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetDuration(<Simulation><unknown>this, oldValue, _duration, scope)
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

    public getTotalConsumption(): number {
        return this._totalConsumption;
    }

    public async setTotalConsumption$java_lang_Integer(_totalConsumption: number) {
        await this.setTotalConsumption$java_lang_Integer$umlp_backendrte_common_NotificationScope(_totalConsumption, NotificationScope.ALL);
    }

    public async setTotalConsumption$java_lang_Integer$umlp_backendrte_common_NotificationScope(_totalConsumption: number, scope: NotificationScope) {
        const oldValue: number = this._totalConsumption;
        this._totalConsumption = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_totalConsumption));
        this.setTotalConsumptionPresent(true);
        this.checkTotalConsumption();
        this.simulationObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTotalConsumption(<Simulation><unknown>this, oldValue, _totalConsumption, scope)
        })(oldValue));
    }

    public async setTotalConsumption(_totalConsumption?: any, scope?: any) {
        if (((typeof _totalConsumption === 'number') || _totalConsumption === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTotalConsumption$java_lang_Integer$umlp_backendrte_common_NotificationScope(_totalConsumption, scope);
        } else if (((typeof _totalConsumption === 'number') || _totalConsumption === null) && scope === undefined) {
            return <any>await this.setTotalConsumption$java_lang_Integer(_totalConsumption);
        } else throw new Error('invalid overload');
    }

    public setTotalConsumptionPresent(val: boolean) {
    }

    public getAvgConsumption(): number {
        return this._avgConsumption;
    }

    public async setAvgConsumption$java_lang_Integer(_avgConsumption: number) {
        await this.setAvgConsumption$java_lang_Integer$umlp_backendrte_common_NotificationScope(_avgConsumption, NotificationScope.ALL);
    }

    public async setAvgConsumption$java_lang_Integer$umlp_backendrte_common_NotificationScope(_avgConsumption: number, scope: NotificationScope) {
        const oldValue: number = this._avgConsumption;
        this._avgConsumption = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_avgConsumption));
        this.setAvgConsumptionPresent(true);
        this.checkAvgConsumption();
        this.simulationObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetAvgConsumption(<Simulation><unknown>this, oldValue, _avgConsumption, scope)
        })(oldValue));
    }

    public async setAvgConsumption(_avgConsumption?: any, scope?: any) {
        if (((typeof _avgConsumption === 'number') || _avgConsumption === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setAvgConsumption$java_lang_Integer$umlp_backendrte_common_NotificationScope(_avgConsumption, scope);
        } else if (((typeof _avgConsumption === 'number') || _avgConsumption === null) && scope === undefined) {
            return <any>await this.setAvgConsumption$java_lang_Integer(_avgConsumption);
        } else throw new Error('invalid overload');
    }

    public setAvgConsumptionPresent(val: boolean) {
    }

    public getCountMachines(): number {
        return this._countMachines;
    }

    public async setCountMachines$java_lang_Integer(_countMachines: number) {
        await this.setCountMachines$java_lang_Integer$umlp_backendrte_common_NotificationScope(_countMachines, NotificationScope.ALL);
    }

    public async setCountMachines$java_lang_Integer$umlp_backendrte_common_NotificationScope(_countMachines: number, scope: NotificationScope) {
        const oldValue: number = this._countMachines;
        this._countMachines = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_countMachines));
        this.setCountMachinesPresent(true);
        this.checkCountMachines();
        this.simulationObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCountMachines(<Simulation><unknown>this, oldValue, _countMachines, scope)
        })(oldValue));
    }

    public async setCountMachines(_countMachines?: any, scope?: any) {
        if (((typeof _countMachines === 'number') || _countMachines === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCountMachines$java_lang_Integer$umlp_backendrte_common_NotificationScope(_countMachines, scope);
        } else if (((typeof _countMachines === 'number') || _countMachines === null) && scope === undefined) {
            return <any>await this.setCountMachines$java_lang_Integer(_countMachines);
        } else throw new Error('invalid overload');
    }

    public setCountMachinesPresent(val: boolean) {
    }

    checkSimulationId(): boolean {
        let res: boolean = true;
        if (this._simulationId == null){
            res = false;
            SimulationErrorCollector.reportSimulationIdInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    checkName(): boolean {
        let res: boolean = true;
        if (this._name == null){
            res = false;
            SimulationErrorCollector.reportNameInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    checkState(): boolean {
        let res: boolean = true;
        if (this._state == null){
            res = false;
            SimulationErrorCollector.reportStateInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    checkFailureReason(): boolean {
        let res: boolean = true;
        if (this._failureReason == null){
            res = false;
            SimulationErrorCollector.reportFailureReasonInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    checkFullSimulation(): boolean {
        let res: boolean = true;
        if (this._fullSimulation == null){
            res = false;
            SimulationErrorCollector.reportFullSimulationInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    checkMachineKeys(): boolean {
        let res: boolean = true;
        if (this._machineKeys == null){
            res = false;
            SimulationErrorCollector.reportMachineKeysInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    checkStartTime(): boolean {
        let res: boolean = true;
        if (this._startTime == null){
            res = false;
            SimulationErrorCollector.reportStartTimeInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    checkDuration(): boolean {
        let res: boolean = true;
        if (this._duration == null){
            res = false;
            SimulationErrorCollector.reportDurationInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    checkTotalConsumption(): boolean {
        let res: boolean = true;
        if (this._totalConsumption == null){
            res = false;
            SimulationErrorCollector.reportTotalConsumptionInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    checkAvgConsumption(): boolean {
        let res: boolean = true;
        if (this._avgConsumption == null){
            res = false;
            SimulationErrorCollector.reportAvgConsumptionInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    checkCountMachines(): boolean {
        let res: boolean = true;
        if (this._countMachines == null){
            res = false;
            SimulationErrorCollector.reportCountMachinesInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    checkConfig(): boolean {
        let res: boolean = true;
        if (this._config == null){
            res = false;
            SimulationErrorCollector.reportConfigInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    checkSlots(): boolean {
        let res: boolean = true;
        if (this._internal_getSlotsGemList() == null){
            res = false;
            SimulationErrorCollector.reportSlotsInvalid(<Simulation><unknown>this);
        }
        return res;
    }

    public async getConfig(): Promise<SimConfig> {
        return await this.getConfigGem().get();
    }

    public getConfigGem(): Gem<SimConfig> {
        return this._config;
    }

    public async setConfig$dtps_SimConfig(_config: SimConfig) {
        await this.setConfig$dtps_SimConfig$umlp_backendrte_common_NotificationScope(_config, NotificationScope.ALL);
    }

    public async setConfig$dtps_SimConfig$umlp_backendrte_common_NotificationScope(_config: SimConfig, scope: NotificationScope) {
        await this._internal_setConfig$dtps_SimConfig$umlp_backendrte_common_NotificationScope(_config, scope);
        this.setConfigPresent(true);
        this.checkConfig();
    }

    public async setConfig(_config?: any, scope?: any) {
        if (((_config != null && _config instanceof <any>SimConfig) || _config === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setConfig$dtps_SimConfig$umlp_backendrte_common_NotificationScope(_config, scope);
        } else if (((_config != null && _config instanceof <any>SimConfig) || _config === null) && scope === undefined) {
            return <any>await this.setConfig$dtps_SimConfig(_config);
        } else throw new Error('invalid overload');
    }

    public async setConfigGem$umlp_backendrte_common_Gem(_config: Gem<SimConfig>) {
        await this.setConfigGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope(_config, NotificationScope.ALL);
    }

    public async setConfigGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope(_config: Gem<SimConfig>, scope: NotificationScope) {
        const oldValue: Gem<SimConfig> = this._config;
        this._config = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_config));
        this.setConfigPresent(true);
        this.checkConfig();
        this.simulationObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetConfig(<Simulation><unknown>this, oldValue.getGemId(), _config.getGemId(), scope)
        })(oldValue));
    }

    public async setConfigGem(_config?: any, scope?: any) {
        if (((_config != null && _config instanceof <any>Gem) || _config === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setConfigGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope(_config, scope);
        } else if (((_config != null && _config instanceof <any>Gem) || _config === null) && scope === undefined) {
            return <any>await this.setConfigGem$umlp_backendrte_common_Gem(_config);
        } else throw new Error('invalid overload');
    }

    public async _internal_setConfig$dtps_SimConfig$umlp_backendrte_common_NotificationScope(o: SimConfig, scope: NotificationScope) {
        const oldValue: number = await this._config.isPresent() ? this._config.getGemId() : -1;
        if (oldValue === o.getGemId()){
            return;
        }
        this._config = <any>(new Gem<SimConfig>(o));
        for await(let obs of (await this.simulationObservers)) {
                        {
                await obs.maybeNotifySetConfig(<Simulation><unknown>this, oldValue, o.getGemId(), scope);
            }
        }
    }

    public async _internal_setConfig(o?: any, scope?: any) {
        if (((o != null && o instanceof <any>SimConfig) || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_setConfig$dtps_SimConfig$umlp_backendrte_common_NotificationScope(o, scope);
        } else if (((typeof o === 'number') || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_setConfig$long$umlp_backendrte_common_NotificationScope(o, scope);
        } else throw new Error('invalid overload');
    }

    public async _internal_setConfig$long$umlp_backendrte_common_NotificationScope(gemID: number, scope: NotificationScope) {
        const oldValue: number = await this._config.isPresent() ? this._config.getGemId() : -1;
        if (oldValue === gemID){
            return;
        }
        this._config = await DtpsManager.createSimConfigGem(gemID);
        for await(let obs of (await this.simulationObservers)) {
                        {
                await obs.maybeNotifySetConfig(<Simulation><unknown>this, oldValue, gemID, scope);
            }
        }
    }

    public setConfigPresent(val: boolean) {
    }

    public async containsSlots(o: SimMachine): Promise<boolean> {
        return await this._internal_getSlotsGemList().contains(o.getGemId());
    }

    public async containsAllSlots(o: Array<SimMachine>): Promise<boolean> {
        return await this._internal_getSlotsGemList().containsAll(o);
    }

    public iteratorSlots(): any {
        return /* unmodifiableList */new UMLPArrayList(this._internal_getSlotsGemList()).listIterator();
    }

    public sizeSlotss(): number {
        return this._internal_getSlotsGemList().size();
    }

    public getSlotsList(): IUMLPList<SimMachine> {
        return this._internal_getSlotsGemList();
    }

    public subListSlots(startIdxIncl: number, endIdxExcl: number): IUMLPList<SimMachine> {
        return /* unmodifiableList */new UMLPArrayList(this._internal_getSlotsGemList()).subList(startIdxIncl, endIdxExcl);
    }

    public async getSlots(index: number): Promise<SimMachine> {
        return await this._internal_getSlotsGemList().get(index);
    }

    public _internal_getSlotsGemList(): GemList<SimMachine> {
        return this._slots;
    }

    public async addSlots$dtps_SimMachine$umlp_backendrte_common_NotificationScope(o: SimMachine, scope: NotificationScope) {
        await this.addSlots$int$dtps_SimMachine$umlp_backendrte_common_NotificationScope(this._slots.size(), o, scope);
    }

    public async addSlots$int$dtps_SimMachine$umlp_backendrte_common_NotificationScope(index: number, o: SimMachine, scope: NotificationScope) {
        if (o == null){
            throw Object.defineProperty(new Error("Null argument not allowed here"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        if (!await this._slots.contains(o.getGemId())){
            await this._internal_addSlots$int$java_util_List$umlp_backendrte_common_NotificationScope(index, /* singletonList */new UMLPArrayList([o.getGemId()]), scope);
        }
    }

    public async addSlots(index?: any, o?: any, scope?: any) {
        if (((typeof index === 'number') || index === null) && ((o != null && o instanceof <any>SimMachine) || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.addSlots$int$dtps_SimMachine$umlp_backendrte_common_NotificationScope(index, o, scope);
        } else if (((index != null && index instanceof <any>SimMachine) || index === null) && ((typeof o === 'number') || o === null) && scope === undefined) {
            return <any>await this.addSlots$dtps_SimMachine$umlp_backendrte_common_NotificationScope(index, o);
        } else if (((typeof index === 'number') || index === null) && ((o != null && o instanceof <any>SimMachine) || o === null) && scope === undefined) {
            return <any>await this.addSlots$int$dtps_SimMachine(index, o);
        } else if (((index != null && index instanceof <any>SimMachine) || index === null) && o === undefined && scope === undefined) {
            return <any>await this.addSlots$dtps_SimMachine(index);
        } else throw new Error('invalid overload');
    }

    public async addAllSlotss$java_util_Collection$umlp_backendrte_common_NotificationScope(l: Array<SimMachine>, scope: NotificationScope) {
        if (l == null){
            throw Object.defineProperty(new Error("Null argument not allowed here"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        for(let index = 0; index < l.length; index++) {
            let o = l[index];
            {
                await this.addSlots$dtps_SimMachine$umlp_backendrte_common_NotificationScope(o, scope);
            }
        }
    }

    public async addAllSlotss$int$java_util_List$umlp_backendrte_common_NotificationScope(idx: number, l: IUMLPList<SimMachine>, scope: NotificationScope) {
        if (idx < 0){
            throw Object.defineProperty(new Error("idx must be 0 or higher"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        if (idx > this._slots.size()){
            throw Object.defineProperty(new Error("idx must be at most owns.size"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        const list: IUMLPList<number> = <any>(new UMLPArrayList());
        for await(let s of (await l)) {
                        {
                const id: number = s.getGemId();
                await list.add(id);
            }
        }
        await this._internal_addSlots$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, list, scope);
    }

    public async addAllSlotss(idx?: any, l?: any, scope?: any) {
        if (((typeof idx === 'number') || idx === null) && (((l != null && (l instanceof UMLPArrayList || l instanceof GemList || l instanceof Array))) || l === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.addAllSlotss$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, l, scope);
        } else if (((idx != null && (idx instanceof Array)) || idx === null) && ((typeof l === 'number') || l === null) && scope === undefined) {
            return <any>await this.addAllSlotss$java_util_Collection$umlp_backendrte_common_NotificationScope(idx, l);
        } else if (((typeof idx === 'number') || idx === null) && (((l != null && (l instanceof UMLPArrayList || l instanceof GemList || l instanceof Array))) || l === null) && scope === undefined) {
            return <any>await this.addAllSlotss$int$java_util_List(idx, l);
        } else if (((idx != null && (idx instanceof Array)) || idx === null) && l === undefined && scope === undefined) {
            return <any>await this.addAllSlotss$java_util_Collection(idx);
        } else throw new Error('invalid overload');
    }

    public async _internal_addSlots$int$java_util_List$umlp_backendrte_common_NotificationScope(idx: number, gemIDs: IUMLPList<number>, scope: NotificationScope) {
        if (idx < 0){
            throw Object.defineProperty(new Error("idx must be 0 or higher"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        if (idx > this._slots.size()){
            throw Object.defineProperty(new Error("idx must be at most slots.size"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        await this._slots._internal_add(idx, gemIDs);
        let currentIdx: number = idx;
        for await(let gemID of (await gemIDs)) {
                        {
                this.checkSlots();
                for await(let obs of (await this.simulationObservers)) {
                                        {
                        await obs.maybeNotifyAddSlots(<Simulation><unknown>this, gemID, currentIdx, scope);
                    }
                }
                currentIdx++;
            }
        }
    }

    public async _internal_addSlots(idx?: any, gemIDs?: any, scope?: any) {
        if (((typeof idx === 'number') || idx === null) && (((gemIDs != null && (gemIDs instanceof UMLPArrayList || gemIDs instanceof GemList || gemIDs instanceof Array))) || gemIDs === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_addSlots$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, gemIDs, scope);
        } else if (((typeof idx === 'number') || idx === null) && (((gemIDs != null && (gemIDs instanceof UMLPArrayList || gemIDs instanceof GemList || gemIDs instanceof Array))) || gemIDs === null) && scope === undefined) {
            return <any>await this._internal_addSlots$int$java_util_List(idx, gemIDs);
        } else throw new Error('invalid overload');
    }

    public async INTERNAL_addSlotsId$int$long$umlp_backendrte_common_NotificationScope(idx: number, gemID: number, scope: NotificationScope) {
        await this._slots._internal_add(idx, /* asList */new UMLPArrayList([gemID]));
        this.simulationObservers.forEach(async (obs) => await obs.maybeNotifyAddSlots(<Simulation><unknown>this, gemID, idx, scope));
    }

    public async INTERNAL_addSlotsId(idx?: any, gemID?: any, scope?: any) {
        if (((typeof idx === 'number') || idx === null) && ((typeof gemID === 'number') || gemID === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.INTERNAL_addSlotsId$int$long$umlp_backendrte_common_NotificationScope(idx, gemID, scope);
        } else if (((typeof idx === 'number') || idx === null) && ((typeof gemID === 'number') || gemID === null) && scope === undefined) {
            return <any>await this.INTERNAL_addSlotsId$int$long(idx, gemID);
        } else throw new Error('invalid overload');
    }

    public async _internal_setSlots$int$long$umlp_backendrte_common_NotificationScope(idx: number, gemID: number, scope: NotificationScope) {
        if (idx < 0){
            throw Object.defineProperty(new Error("idx must be 0 or higher"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        if (idx > this._slots.size()){
            throw Object.defineProperty(new Error("idx must be at most slots.size"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        let oldValue: number;
        if (this._slots.size() > idx){
            oldValue = await this._slots.getID(idx);
        } else {
            oldValue = -1;
        }
        if (oldValue === gemID){
            return;
        }
        this._slots._internal_set(idx, gemID);
        this.checkSlots();
        this.simulationObservers.forEach(((oldValue) => {
            return (obs) => obs.maybeNotifySetSlots(<Simulation><unknown>this, idx, oldValue, gemID, scope)
        })(oldValue));
    }

    public async _internal_setSlots(idx?: any, gemID?: any, scope?: any) {
        if (((typeof idx === 'number') || idx === null) && ((typeof gemID === 'number') || gemID === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_setSlots$int$long$umlp_backendrte_common_NotificationScope(idx, gemID, scope);
        } else if (((typeof idx === 'number') || idx === null) && ((typeof gemID === 'number') || gemID === null) && scope === undefined) {
            return <any>await this._internal_setSlots$int$long(idx, gemID);
        } else throw new Error('invalid overload');
    }

    public async removeSlots$dtps_SimMachine$umlp_backendrte_common_NotificationScope(o: SimMachine, scope: NotificationScope): Promise<boolean> {
        if (await this._slots.contains(o.getGemId())){
            await this._internal_removeSlots$java_util_Set$umlp_backendrte_common_NotificationScope(/* singleton */[(await this._slots.indexOfId(o.getGemId()))], scope);
            return true;
        }
        return false;
    }

    public async removeSlots(o?: any, scope?: any): Promise<any> {
        if (((o != null && o instanceof <any>SimMachine) || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.removeSlots$dtps_SimMachine$umlp_backendrte_common_NotificationScope(o, scope);
        } else if (((typeof o === 'number') || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.removeSlots$int$umlp_backendrte_common_NotificationScope(o, scope);
        } else if (((o != null && o instanceof <any>SimMachine) || o === null) && scope === undefined) {
            return <any>await this.removeSlots$dtps_SimMachine(o);
        } else if (((typeof o === 'number') || o === null) && scope === undefined) {
            return <any>await this.removeSlots$int(o);
        } else throw new Error('invalid overload');
    }

    public async removeSlots$int$umlp_backendrte_common_NotificationScope(idx: number, scope: NotificationScope): Promise<SimMachine> {
        const c: SimMachine = await this._slots.get(idx);
        await this._internal_removeSlots$java_util_Set$umlp_backendrte_common_NotificationScope(/* singleton */[idx], scope);
        return c;
    }

    public async _internal_removeSlots$java_util_Set$umlp_backendrte_common_NotificationScope(idxs: Array<number>, scope: NotificationScope) {
        const idxToId: Map<number, number> = <any>(new Map());
        for(let index = 0; index < idxs.length; index++) {
            let idx = idxs[index];
            {
                /* put */idxToId.set(idx, (await this._slots.getID(idx)));
            }
        }
        await this._slots._internal_remove(idxs);
        this.checkSlots();
        {
            let array = /* entrySet */([...idxToId.entries()]);
            for(let index = 0; index < array.length; index++) {
                let e = array[index];
                {
                    this.simulationObservers.forEach(((e) => {
                        return async (obs) => await obs.maybeNotifyRemoveSlots(<Simulation><unknown>this, /* getValue */e[1], /* getKey */e[0], scope)
                    })(e));
                }
            }
        }
    }

    public async _internal_removeSlots(idxs?: any, scope?: any) {
        if (((idxs != null && (idxs instanceof Array)) || idxs === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_removeSlots$java_util_Set$umlp_backendrte_common_NotificationScope(idxs, scope);
        } else if (((idxs != null && (idxs instanceof Array)) || idxs === null) && scope === undefined) {
            return <any>await this._internal_removeSlots$java_util_Set(idxs);
        } else throw new Error('invalid overload');
    }

    public async addSlots$dtps_SimMachine(o: SimMachine) {
        await this.addSlots$dtps_SimMachine$umlp_backendrte_common_NotificationScope(o, NotificationScope.ALL);
    }

    public async addSlots$int$dtps_SimMachine(index: number, o: SimMachine) {
        await this.addSlots$int$dtps_SimMachine$umlp_backendrte_common_NotificationScope(index, o, NotificationScope.ALL);
    }

    public async addAllSlotss$java_util_Collection(l: Array<SimMachine>) {
        await this.addAllSlotss$java_util_Collection$umlp_backendrte_common_NotificationScope(l, NotificationScope.ALL);
    }

    public async addAllSlotss$int$java_util_List(idx: number, l: IUMLPList<SimMachine>) {
        await this.addAllSlotss$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, l, NotificationScope.ALL);
    }

    public async _internal_addSlots$int$java_util_List(idx: number, gemIDs: IUMLPList<number>) {
        await this._internal_addSlots$int$java_util_List$umlp_backendrte_common_NotificationScope(idx, gemIDs, NotificationScope.ALL);
    }

    public async INTERNAL_addSlotsId$int$long(idx: number, gemID: number) {
        await this.INTERNAL_addSlotsId$int$long$umlp_backendrte_common_NotificationScope(idx, gemID, NotificationScope.ALL);
    }

    public async _internal_setSlots$int$long(idx: number, gemID: number) {
        await this._internal_setSlots$int$long$umlp_backendrte_common_NotificationScope(idx, gemID, NotificationScope.ALL);
    }

    public async removeSlots$dtps_SimMachine(o: SimMachine): Promise<boolean> {
        return await this.removeSlots$dtps_SimMachine$umlp_backendrte_common_NotificationScope(o, NotificationScope.ALL);
    }

    public async removeSlots$int(idx: number): Promise<SimMachine> {
        return await this.removeSlots$int$umlp_backendrte_common_NotificationScope(idx, NotificationScope.ALL);
    }

    public async _internal_removeSlots$java_util_Set(idxs: Array<number>) {
        await this._internal_removeSlots$java_util_Set$umlp_backendrte_common_NotificationScope(idxs, NotificationScope.ALL);
    }

    public async removeSlotsByIdSure(gemId: number) {
        await this._slots.removeIdSure(gemId);
    }

    public async clearSlotss() {
        const var1: any = new UMLPArrayList(this._slots).iterator();
        while((var1.hasNext())) {{
            const element: SimMachine = <SimMachine>var1.next();
            await this.removeSlots$dtps_SimMachine(element);
        }};
    }

    public async retainAllSlotss(o: Array<SimMachine>) {
        if (o == null){
            throw Object.defineProperty(new Error("Null argument not allowed here"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        for(let index = 0; index < o.length; index++) {
            let s = o[index];
            {
                await this.removeSlots$dtps_SimMachine(s);
            }
        }
    }

    public setSlotsPresent(val: boolean) {
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getMachineKeysValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCountMachinesValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getAvgConsumptionValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getSimulationIdValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getDurationValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getSlotsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getFullSimulationValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getFailureReasonValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getStartTimeValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getTotalConsumptionValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getStateValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getConfigValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "Simulation";
}
Simulation["__class"] = "dtps.Simulation";
Simulation["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { SimulationErrorCollector } from 'dtps/SimulationErrorCollector';


import { SimulationObserver } from 'dtps/SimulationObserver';


import { SimulationState } from 'dtps/SimulationState';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

