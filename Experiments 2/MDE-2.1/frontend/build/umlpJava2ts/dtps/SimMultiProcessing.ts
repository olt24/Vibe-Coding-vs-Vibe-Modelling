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

export class SimMultiProcessing extends SimMachine implements GemIdentifiable, GemBuildable {
    simMultiProcessingObservers: IUMLPList<SimMultiProcessingObserver>;

    _config: Gem<SimConfig>;

    _result: Gem<SimMachineResult>;

    _ovenLight: boolean;

    _itemInOven: boolean;

    _sawRunning: boolean;

    _turntablePosition: SimTurntablePosition;

    _name: string;

    _currentState: SimMachineState;

    _running: boolean;

    _actionLog: string;

    constructor() {
        super();
        this.simMultiProcessingObservers = <any>(new UMLPArrayList());
        this._config = <any>(new Gem<any>());
        this._result = <any>(new Gem<any>());
        this._ovenLight = false;
        this._itemInOven = false;
        this._sawRunning = false;
        if (this._turntablePosition === undefined) { this._turntablePosition = null; }
        if (this._name === undefined) { this._name = null; }
        if (this._currentState === undefined) { this._currentState = null; }
        this._running = false;
        if (this._actionLog === undefined) { this._actionLog = null; }
    }

    public async addObserver$dtps_SimMultiProcessingObserver(o: SimMultiProcessingObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimMultiProcessing with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await super.addObserver(o);
        await this.simMultiProcessingObservers.add(o);
    }

    public async addObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.SimMultiProcessingObserver") >= 0)) || o === null)) {
            return <any>await this.addObserver$dtps_SimMultiProcessingObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.SimMachineObserver") >= 0)) || o === null)) {
            super.addObserver(o);
        } else throw new Error('invalid overload');
    }

    public async removeObserver$dtps_SimMultiProcessingObserver(o: SimMultiProcessingObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimMultiProcessing with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simMultiProcessingObservers.removeElement(o);
    }

    public async removeObserver(o?: any) {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.SimMultiProcessingObserver") >= 0)) || o === null)) {
            return <any>await this.removeObserver$dtps_SimMultiProcessingObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.SimMachineObserver") >= 0)) || o === null)) {
            super.removeObserver(o);
        } else throw new Error('invalid overload');
    }

    public async containsObserver$dtps_SimMultiProcessingObserver(o: SimMultiProcessingObserver): Promise<boolean> {
        return await this.simMultiProcessingObservers.contains(o);
    }

    public async containsObserver(o?: any): Promise<boolean> {
        if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.SimMultiProcessingObserver") >= 0)) || o === null)) {
            return <any>await this.containsObserver$dtps_SimMultiProcessingObserver(o);
        } else if (((o != null && (o.constructor != null && o.constructor["__interfaces"] != null && o.constructor["__interfaces"].indexOf("dtps.SimMachineObserver") >= 0)) || o === null)) {
            return super.containsObserver(o);
        } else throw new Error('invalid overload');
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>SimMultiProcessing){
            const simMultiProcessing: SimMultiProcessing = <SimMultiProcessing>o;
            return (this.getGemId() === simMultiProcessing.getGemId()) && /* equals */JavaUtilUtils.equalsSync(this._turntablePosition, simMultiProcessing._turntablePosition) && /* equals */JavaUtilUtils.equalsSync(this._name, simMultiProcessing._name) && /* equals */JavaUtilUtils.equalsSync(this._currentState, simMultiProcessing._currentState) && /* equals */JavaUtilUtils.equalsSync(this._actionLog, simMultiProcessing._actionLog) && this._ovenLight === simMultiProcessing.isOvenLight() && this._itemInOven === simMultiProcessing.isItemInOven() && this._sawRunning === simMultiProcessing.isSawRunning() && this._running === simMultiProcessing.isRunning() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public isOvenLight(): boolean {
        return this._ovenLight;
    }

    public async setOvenLight$java_lang_Boolean(_ovenLight: boolean) {
        await this.setOvenLight$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_ovenLight, NotificationScope.ALL);
    }

    public async setOvenLight$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_ovenLight: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._ovenLight;
        this._ovenLight = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_ovenLight));
        this.setOvenLightPresent(true);
        this.checkOvenLight();
        this.simMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetOvenLight(<SimMultiProcessing><unknown>this, oldValue, _ovenLight, scope)
        })(oldValue));
    }

    public async setOvenLight(_ovenLight?: any, scope?: any) {
        if (((typeof _ovenLight === 'boolean') || _ovenLight === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setOvenLight$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_ovenLight, scope);
        } else if (((typeof _ovenLight === 'boolean') || _ovenLight === null) && scope === undefined) {
            return <any>await this.setOvenLight$java_lang_Boolean(_ovenLight);
        } else throw new Error('invalid overload');
    }

    public setOvenLightPresent(val: boolean) {
    }

    public isItemInOven(): boolean {
        return this._itemInOven;
    }

    public async setItemInOven$java_lang_Boolean(_itemInOven: boolean) {
        await this.setItemInOven$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_itemInOven, NotificationScope.ALL);
    }

    public async setItemInOven$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_itemInOven: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._itemInOven;
        this._itemInOven = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_itemInOven));
        this.setItemInOvenPresent(true);
        this.checkItemInOven();
        this.simMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetItemInOven(<SimMultiProcessing><unknown>this, oldValue, _itemInOven, scope)
        })(oldValue));
    }

    public async setItemInOven(_itemInOven?: any, scope?: any) {
        if (((typeof _itemInOven === 'boolean') || _itemInOven === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setItemInOven$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_itemInOven, scope);
        } else if (((typeof _itemInOven === 'boolean') || _itemInOven === null) && scope === undefined) {
            return <any>await this.setItemInOven$java_lang_Boolean(_itemInOven);
        } else throw new Error('invalid overload');
    }

    public setItemInOvenPresent(val: boolean) {
    }

    public isSawRunning(): boolean {
        return this._sawRunning;
    }

    public async setSawRunning$java_lang_Boolean(_sawRunning: boolean) {
        await this.setSawRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_sawRunning, NotificationScope.ALL);
    }

    public async setSawRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_sawRunning: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._sawRunning;
        this._sawRunning = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_sawRunning));
        this.setSawRunningPresent(true);
        this.checkSawRunning();
        this.simMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSawRunning(<SimMultiProcessing><unknown>this, oldValue, _sawRunning, scope)
        })(oldValue));
    }

    public async setSawRunning(_sawRunning?: any, scope?: any) {
        if (((typeof _sawRunning === 'boolean') || _sawRunning === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setSawRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_sawRunning, scope);
        } else if (((typeof _sawRunning === 'boolean') || _sawRunning === null) && scope === undefined) {
            return <any>await this.setSawRunning$java_lang_Boolean(_sawRunning);
        } else throw new Error('invalid overload');
    }

    public setSawRunningPresent(val: boolean) {
    }

    public getTurntablePosition(): SimTurntablePosition {
        return this._turntablePosition;
    }

    public async setTurntablePosition$dtps_SimTurntablePosition(_turntablePosition: SimTurntablePosition) {
        await this.setTurntablePosition$dtps_SimTurntablePosition$umlp_backendrte_common_NotificationScope(_turntablePosition, NotificationScope.ALL);
    }

    public async setTurntablePosition$dtps_SimTurntablePosition$umlp_backendrte_common_NotificationScope(_turntablePosition: SimTurntablePosition, scope: NotificationScope) {
        const oldValue: SimTurntablePosition = this._turntablePosition;
        this._turntablePosition = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_turntablePosition));
        this.setTurntablePositionPresent(true);
        this.checkTurntablePosition();
        this.simMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTurntablePosition(<SimMultiProcessing><unknown>this, oldValue, _turntablePosition, scope)
        })(oldValue));
    }

    public async setTurntablePosition(_turntablePosition?: any, scope?: any) {
        if (((typeof _turntablePosition === 'number') || _turntablePosition === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTurntablePosition$dtps_SimTurntablePosition$umlp_backendrte_common_NotificationScope(_turntablePosition, scope);
        } else if (((typeof _turntablePosition === 'number') || _turntablePosition === null) && scope === undefined) {
            return <any>await this.setTurntablePosition$dtps_SimTurntablePosition(_turntablePosition);
        } else throw new Error('invalid overload');
    }

    public setTurntablePositionPresent(val: boolean) {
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
        this.simMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetName(<SimMultiProcessing><unknown>this, oldValue, _name, scope)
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
        this.simMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCurrentState(<SimMultiProcessing><unknown>this, oldValue, _currentState, scope)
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
        this.simMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRunning(<SimMultiProcessing><unknown>this, oldValue, _running, scope)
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
        this.simMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActionLog(<SimMultiProcessing><unknown>this, oldValue, _actionLog, scope)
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

    checkOvenLight(): boolean {
        let res: boolean = true;
        if (this._ovenLight == null){
            res = false;
            SimMultiProcessingErrorCollector.reportOvenLightInvalid(<SimMultiProcessing><unknown>this);
        }
        return res;
    }

    checkItemInOven(): boolean {
        let res: boolean = true;
        if (this._itemInOven == null){
            res = false;
            SimMultiProcessingErrorCollector.reportItemInOvenInvalid(<SimMultiProcessing><unknown>this);
        }
        return res;
    }

    checkSawRunning(): boolean {
        let res: boolean = true;
        if (this._sawRunning == null){
            res = false;
            SimMultiProcessingErrorCollector.reportSawRunningInvalid(<SimMultiProcessing><unknown>this);
        }
        return res;
    }

    checkTurntablePosition(): boolean {
        let res: boolean = true;
        if (this._turntablePosition == null){
            res = false;
            SimMultiProcessingErrorCollector.reportTurntablePositionInvalid(<SimMultiProcessing><unknown>this);
        }
        return res;
    }

    checkName(): boolean {
        let res: boolean = true;
        if (this._name == null){
            res = false;
            SimMultiProcessingErrorCollector.reportNameInvalid(<SimMultiProcessing><unknown>this);
        }
        return res;
    }

    checkCurrentState(): boolean {
        let res: boolean = true;
        if (this._currentState == null){
            res = false;
            SimMultiProcessingErrorCollector.reportCurrentStateInvalid(<SimMultiProcessing><unknown>this);
        }
        return res;
    }

    checkRunning(): boolean {
        let res: boolean = true;
        if (this._running == null){
            res = false;
            SimMultiProcessingErrorCollector.reportRunningInvalid(<SimMultiProcessing><unknown>this);
        }
        return res;
    }

    checkActionLog(): boolean {
        let res: boolean = true;
        if (this._actionLog == null){
            res = false;
            SimMultiProcessingErrorCollector.reportActionLogInvalid(<SimMultiProcessing><unknown>this);
        }
        return res;
    }

    checkConfig(): boolean {
        let res: boolean = true;
        if (this._config == null){
            res = false;
            SimMultiProcessingErrorCollector.reportConfigInvalid(<SimMultiProcessing><unknown>this);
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
        this.simMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetConfig(<SimMultiProcessing><unknown>this, oldValue.getGemId(), _config.getGemId(), scope)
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
        for await(let obs of (await this.simMultiProcessingObservers)) {
                        {
                await obs.maybeNotifySetConfig(<SimMultiProcessing><unknown>this, oldValue, o.getGemId(), scope);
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
        for await(let obs of (await this.simMultiProcessingObservers)) {
                        {
                await obs.maybeNotifySetConfig(<SimMultiProcessing><unknown>this, oldValue, gemID, scope);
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
        this.simMultiProcessingObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetResult(<SimMultiProcessing><unknown>this, oldValue.getGemId(), _result.getGemId(), scope)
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
        for await(let obs of (await this.simMultiProcessingObservers)) {
                        {
                await obs.maybeNotifySetResult(<SimMultiProcessing><unknown>this, oldValue, o.getGemId(), scope);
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
        for await(let obs of (await this.simMultiProcessingObservers)) {
                        {
                await obs.maybeNotifySetResult(<SimMultiProcessing><unknown>this, oldValue, gemID, scope);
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

    public getTurntablePositionValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getOvenLightValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getSawRunningValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCurrentStateValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getItemInOvenValidationError(): (ValidationError | null) {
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

    public  __className: string = "SimMultiProcessing";
}
SimMultiProcessing["__class"] = "dtps.SimMultiProcessing";
SimMultiProcessing["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimMachineObserver } from 'dtps/SimMachineObserver';


import { DtpsManager } from 'dtps/DtpsManager';


import { SimMultiProcessingErrorCollector } from 'dtps/SimMultiProcessingErrorCollector';


import { SimMultiProcessingObserver } from 'dtps/SimMultiProcessingObserver';


import { SimTurntablePosition } from 'dtps/SimTurntablePosition';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimConfig } from 'dtps/SimConfig';

