/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimMachine } from 'dtps/SimMachine';
import { StringHelper } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { JavaUtilUtils } from '@umlp/commonj2ts';

export class SimHighBay extends SimMachine implements GemIdentifiable, GemBuildable {
    simHighBayObservers: IUMLPList<SimHighBayObserver>;

    _config: Gem<SimConfig>;

    _result: Gem<SimMachineResult>;

    _itemOnCantilever: boolean;

    _cranePosition: SimCranePosition;

    _storedItems: number;

    _name: string;

    _currentState: SimMachineState;

    _running: boolean;

    _actionLog: string;

    constructor() {
        super();
        this.simHighBayObservers = <any>(new UMLPArrayList());
        this._config = <any>(new Gem<any>());
        this._result = <any>(new Gem<any>());
        this._itemOnCantilever = false;
        if (this._cranePosition === undefined) { this._cranePosition = null; }
        if (this._storedItems === undefined) { this._storedItems = null; }
        if (this._name === undefined) { this._name = null; }
        if (this._currentState === undefined) { this._currentState = null; }
        this._running = false;
        if (this._actionLog === undefined) { this._actionLog = null; }
    }

    public async addObserver$dtps_SimHighBayObserver(o: SimHighBayObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimHighBay with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await super.addObserver(o);
        await this.simHighBayObservers.add(o);
    }

    public async addObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.SimHighBayObserver") >= 0)) || o === null)) {
            return <any>await this.addObserver$dtps_SimHighBayObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.SimMachineObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else throw new Error('invalid overload');
    }

    public async removeObserver$dtps_SimHighBayObserver(o: SimHighBayObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimHighBay with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simHighBayObservers.removeElement(o);
    }

    public async removeObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.SimHighBayObserver") >= 0)) || o === null)) {
            return <any>await this.removeObserver$dtps_SimHighBayObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.SimMachineObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else throw new Error('invalid overload');
    }

    public async containsObserver$dtps_SimHighBayObserver(o: SimHighBayObserver): Promise<boolean> {
        return await this.simHighBayObservers.contains(o);
    }

    public async containsObserver(o?: any): Promise<boolean> {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.SimHighBayObserver") >= 0)) || o === null)) {
            return <any>await this.containsObserver$dtps_SimHighBayObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.SimMachineObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else throw new Error('invalid overload');
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>SimHighBay){
            const simHighBay: SimHighBay = <SimHighBay>o;
            return (this.getGemId() === simHighBay.getGemId()) && (this._storedItems === simHighBay.getStoredItems()) && /* equals */JavaUtilUtils.equalsSync(this._cranePosition, simHighBay._cranePosition) && /* equals */JavaUtilUtils.equalsSync(this._name, simHighBay._name) && /* equals */JavaUtilUtils.equalsSync(this._currentState, simHighBay._currentState) && /* equals */JavaUtilUtils.equalsSync(this._actionLog, simHighBay._actionLog) && this._itemOnCantilever === simHighBay.isItemOnCantilever() && this._running === simHighBay.isRunning() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public isItemOnCantilever(): boolean {
        return this._itemOnCantilever;
    }

    public async setItemOnCantilever$java_lang_Boolean(_itemOnCantilever: boolean) {
        await this.setItemOnCantilever$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_itemOnCantilever, NotificationScope.ALL);
    }

    public async setItemOnCantilever$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_itemOnCantilever: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._itemOnCantilever;
        this._itemOnCantilever = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_itemOnCantilever));
        this.setItemOnCantileverPresent(true);
        this.checkItemOnCantilever();
        this.simHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetItemOnCantilever(<SimHighBay><unknown>this, oldValue, _itemOnCantilever, scope)
        })(oldValue));
    }

    public async setItemOnCantilever(_itemOnCantilever?: any, scope?: any) {
        if (((typeof _itemOnCantilever === 'boolean') || _itemOnCantilever === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setItemOnCantilever$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_itemOnCantilever, scope);
        } else if (((typeof _itemOnCantilever === 'boolean') || _itemOnCantilever === null) && scope === undefined) {
            return <any>await this.setItemOnCantilever$java_lang_Boolean(_itemOnCantilever);
        } else throw new Error('invalid overload');
    }

    public setItemOnCantileverPresent(val: boolean) {
    }

    public getCranePosition(): SimCranePosition {
        return this._cranePosition;
    }

    public async setCranePosition$dtps_SimCranePosition(_cranePosition: SimCranePosition) {
        await this.setCranePosition$dtps_SimCranePosition$umlp_backendrte_common_NotificationScope(_cranePosition, NotificationScope.ALL);
    }

    public async setCranePosition$dtps_SimCranePosition$umlp_backendrte_common_NotificationScope(_cranePosition: SimCranePosition, scope: NotificationScope) {
        const oldValue: SimCranePosition = this._cranePosition;
        this._cranePosition = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_cranePosition));
        this.setCranePositionPresent(true);
        this.checkCranePosition();
        this.simHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCranePosition(<SimHighBay><unknown>this, oldValue, _cranePosition, scope)
        })(oldValue));
    }

    public async setCranePosition(_cranePosition?: any, scope?: any) {
        if (((typeof _cranePosition === 'number') || _cranePosition === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCranePosition$dtps_SimCranePosition$umlp_backendrte_common_NotificationScope(_cranePosition, scope);
        } else if (((typeof _cranePosition === 'number') || _cranePosition === null) && scope === undefined) {
            return <any>await this.setCranePosition$dtps_SimCranePosition(_cranePosition);
        } else throw new Error('invalid overload');
    }

    public setCranePositionPresent(val: boolean) {
    }

    public getStoredItems(): number {
        return this._storedItems;
    }

    public async setStoredItems$java_lang_Integer(_storedItems: number) {
        await this.setStoredItems$java_lang_Integer$umlp_backendrte_common_NotificationScope(_storedItems, NotificationScope.ALL);
    }

    public async setStoredItems$java_lang_Integer$umlp_backendrte_common_NotificationScope(_storedItems: number, scope: NotificationScope) {
        const oldValue: number = this._storedItems;
        this._storedItems = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_storedItems));
        this.setStoredItemsPresent(true);
        this.checkStoredItems();
        this.simHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetStoredItems(<SimHighBay><unknown>this, oldValue, _storedItems, scope)
        })(oldValue));
    }

    public async setStoredItems(_storedItems?: any, scope?: any) {
        if (((typeof _storedItems === 'number') || _storedItems === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setStoredItems$java_lang_Integer$umlp_backendrte_common_NotificationScope(_storedItems, scope);
        } else if (((typeof _storedItems === 'number') || _storedItems === null) && scope === undefined) {
            return <any>await this.setStoredItems$java_lang_Integer(_storedItems);
        } else throw new Error('invalid overload');
    }

    public setStoredItemsPresent(val: boolean) {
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
        this.simHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetName(<SimHighBay><unknown>this, oldValue, _name, scope)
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

    public getCurrentState(): SimMachineState {
        return this._currentState;
    }

    public async setCurrentState$dtps_SimMachineState(_currentState: SimMachineState) {
        await this.setCurrentState$dtps_SimMachineState$umlp_backendrte_common_NotificationScope(_currentState, NotificationScope.ALL);
    }

    public async setCurrentState$dtps_SimMachineState$umlp_backendrte_common_NotificationScope(_currentState: SimMachineState, scope: NotificationScope) {
        const oldValue: SimMachineState = this._currentState;
        this._currentState = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_currentState));
        this.setCurrentStatePresent(true);
        this.checkCurrentState();
        this.simHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCurrentState(<SimHighBay><unknown>this, oldValue, _currentState, scope)
        })(oldValue));
    }

    public async setCurrentState(_currentState?: any, scope?: any) {
        if (((typeof _currentState === 'number') || _currentState === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCurrentState$dtps_SimMachineState$umlp_backendrte_common_NotificationScope(_currentState, scope);
        } else if (((typeof _currentState === 'number') || _currentState === null) && scope === undefined) {
            return <any>await this.setCurrentState$dtps_SimMachineState(_currentState);
        } else throw new Error('invalid overload');
    }

    public setCurrentStatePresent(val: boolean) {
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
        this.simHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRunning(<SimHighBay><unknown>this, oldValue, _running, scope)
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

    public getActionLog(): string {
        return this._actionLog;
    }

    public async setActionLog$java_lang_String(_actionLog: string) {
        await this.setActionLog$java_lang_String$umlp_backendrte_common_NotificationScope(_actionLog, NotificationScope.ALL);
    }

    public async setActionLog$java_lang_String$umlp_backendrte_common_NotificationScope(_actionLog: string, scope: NotificationScope) {
        const oldValue: string = this._actionLog;
        this._actionLog = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_actionLog));
        this.setActionLogPresent(true);
        this.checkActionLog();
        this.simHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActionLog(<SimHighBay><unknown>this, oldValue, _actionLog, scope)
        })(oldValue));
    }

    public async setActionLog(_actionLog?: any, scope?: any) {
        if (((typeof _actionLog === 'string') || _actionLog === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActionLog$java_lang_String$umlp_backendrte_common_NotificationScope(_actionLog, scope);
        } else if (((typeof _actionLog === 'string') || _actionLog === null) && scope === undefined) {
            return <any>await this.setActionLog$java_lang_String(_actionLog);
        } else throw new Error('invalid overload');
    }

    public setActionLogPresent(val: boolean) {
    }

    checkItemOnCantilever(): boolean {
        let res: boolean = true;
        if (this._itemOnCantilever == null){
            res = false;
            SimHighBayErrorCollector.reportItemOnCantileverInvalid(<SimHighBay><unknown>this);
        }
        return res;
    }

    checkCranePosition(): boolean {
        let res: boolean = true;
        if (this._cranePosition == null){
            res = false;
            SimHighBayErrorCollector.reportCranePositionInvalid(<SimHighBay><unknown>this);
        }
        return res;
    }

    checkStoredItems(): boolean {
        let res: boolean = true;
        if (this._storedItems == null){
            res = false;
            SimHighBayErrorCollector.reportStoredItemsInvalid(<SimHighBay><unknown>this);
        }
        return res;
    }

    checkName(): boolean {
        let res: boolean = true;
        if (this._name == null){
            res = false;
            SimHighBayErrorCollector.reportNameInvalid(<SimHighBay><unknown>this);
        }
        return res;
    }

    checkCurrentState(): boolean {
        let res: boolean = true;
        if (this._currentState == null){
            res = false;
            SimHighBayErrorCollector.reportCurrentStateInvalid(<SimHighBay><unknown>this);
        }
        return res;
    }

    checkRunning(): boolean {
        let res: boolean = true;
        if (this._running == null){
            res = false;
            SimHighBayErrorCollector.reportRunningInvalid(<SimHighBay><unknown>this);
        }
        return res;
    }

    checkActionLog(): boolean {
        let res: boolean = true;
        if (this._actionLog == null){
            res = false;
            SimHighBayErrorCollector.reportActionLogInvalid(<SimHighBay><unknown>this);
        }
        return res;
    }

    checkConfig(): boolean {
        let res: boolean = true;
        if (this._config == null){
            res = false;
            SimHighBayErrorCollector.reportConfigInvalid(<SimHighBay><unknown>this);
        }
        return res;
    }

    checkResult(): boolean {
        const res: boolean = true;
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
        this.simHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetConfig(<SimHighBay><unknown>this, oldValue.getGemId(), _config.getGemId(), scope)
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
        for await(let obs of (await this.simHighBayObservers)) {
                        {
                await obs.maybeNotifySetConfig(<SimHighBay><unknown>this, oldValue, o.getGemId(), scope);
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
        for await(let obs of (await this.simHighBayObservers)) {
                        {
                await obs.maybeNotifySetConfig(<SimHighBay><unknown>this, oldValue, gemID, scope);
            }
        }
    }

    public setConfigPresent(val: boolean) {
    }

    public async getResult(): Promise<SimMachineResult> {
        return await this.getResultGem().get();
    }

    public getResultGem(): Gem<SimMachineResult> {
        return this._result;
    }

    public async setResult$dtps_SimMachineResult(_result: SimMachineResult) {
        await this.setResult$dtps_SimMachineResult$umlp_backendrte_common_NotificationScope(_result, NotificationScope.ALL);
    }

    public async setResult$dtps_SimMachineResult$umlp_backendrte_common_NotificationScope(_result: SimMachineResult, scope: NotificationScope) {
        await this._internal_setResult$dtps_SimMachineResult$umlp_backendrte_common_NotificationScope(_result, scope);
        this.setResultPresent(true);
        this.checkResult();
    }

    public async setResult(_result?: any, scope?: any) {
        if (((_result != null && _result instanceof <any>SimMachineResult) || _result === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setResult$dtps_SimMachineResult$umlp_backendrte_common_NotificationScope(_result, scope);
        } else if (((_result != null && _result instanceof <any>SimMachineResult) || _result === null) && scope === undefined) {
            return <any>await this.setResult$dtps_SimMachineResult(_result);
        } else throw new Error('invalid overload');
    }

    public async setResultGem$umlp_backendrte_common_Gem(_result: Gem<SimMachineResult>) {
        await this.setResultGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope(_result, NotificationScope.ALL);
    }

    public async setResultGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope(_result: Gem<SimMachineResult>, scope: NotificationScope) {
        const oldValue: Gem<SimMachineResult> = this._result;
        this._result = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_result));
        this.setResultPresent(true);
        this.checkResult();
        this.simHighBayObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetResult(<SimHighBay><unknown>this, oldValue.getGemId(), _result.getGemId(), scope)
        })(oldValue));
    }

    public async setResultGem(_result?: any, scope?: any) {
        if (((_result != null && _result instanceof <any>Gem) || _result === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setResultGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope(_result, scope);
        } else if (((_result != null && _result instanceof <any>Gem) || _result === null) && scope === undefined) {
            return <any>await this.setResultGem$umlp_backendrte_common_Gem(_result);
        } else throw new Error('invalid overload');
    }

    public async _internal_setResult$dtps_SimMachineResult$umlp_backendrte_common_NotificationScope(o: SimMachineResult, scope: NotificationScope) {
        const oldValue: number = await this._result.isPresent() ? this._result.getGemId() : -1;
        if (oldValue === o.getGemId()){
            return;
        }
        this._result = <any>(new Gem<SimMachineResult>(o));
        for await(let obs of (await this.simHighBayObservers)) {
                        {
                await obs.maybeNotifySetResult(<SimHighBay><unknown>this, oldValue, o.getGemId(), scope);
            }
        }
    }

    public async _internal_setResult(o?: any, scope?: any) {
        if (((o != null && o instanceof <any>SimMachineResult) || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_setResult$dtps_SimMachineResult$umlp_backendrte_common_NotificationScope(o, scope);
        } else if (((typeof o === 'number') || o === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._internal_setResult$long$umlp_backendrte_common_NotificationScope(o, scope);
        } else throw new Error('invalid overload');
    }

    public async _internal_setResult$long$umlp_backendrte_common_NotificationScope(gemID: number, scope: NotificationScope) {
        const oldValue: number = await this._result.isPresent() ? this._result.getGemId() : -1;
        if (oldValue === gemID){
            return;
        }
        this._result = await DtpsManager.createSimMachineResultGem(gemID);
        for await(let obs of (await this.simHighBayObservers)) {
                        {
                await obs.maybeNotifySetResult(<SimHighBay><unknown>this, oldValue, gemID, scope);
            }
        }
    }

    public setResultPresent(val: boolean) {
    }

    public async setResultAbsent$umlp_backendrte_common_NotificationScope(scope: NotificationScope) {
        {
            await this._internal_setResult$long$umlp_backendrte_common_NotificationScope(-1, scope);
            this.setResultPresent(false);
            this.checkResult();
        };
    }

    public async setResultAbsent(scope?: any) {
        if (((typeof scope === 'number') || scope === null)) {
            return <any>await this.setResultAbsent$umlp_backendrte_common_NotificationScope(scope);
        } else if (scope === undefined) {
            return <any>await this.setResultAbsent$();
        } else throw new Error('invalid overload');
    }

    public async setResultAbsent$() {
        await this.setResultAbsent$umlp_backendrte_common_NotificationScope(NotificationScope.ALL);
    }

    public isPresentResult(): boolean {
        return this.getResultGem().getGemId() >= 0;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getRunningValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getResultValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getStoredItemsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCranePositionValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCurrentStateValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getItemOnCantileverValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getConfigValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActionLogValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "SimHighBay";
}
SimHighBay["__class"] = "dtps.SimHighBay";
SimHighBay["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimMachineObserver } from 'dtps/SimMachineObserver';


import { DtpsManager } from 'dtps/DtpsManager';


import { SimHighBayErrorCollector } from 'dtps/SimHighBayErrorCollector';


import { SimHighBayObserver } from 'dtps/SimHighBayObserver';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimCranePosition } from 'dtps/SimCranePosition';


import { SimConfig } from 'dtps/SimConfig';

