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

export class SimConfig implements GemIdentifiable, GemBuildable {
    gemId: number;

    simConfigObservers: IUMLPList<SimConfigObserver>;

    _speedModifier: number;

    _errorChance: number;

    _nonRecoverableErrorChance: number;

    _maxRetriesPerPackage: number;

    _errorRecoveryTimeMs: number;

    _randomSeed: number;

    _redPackagesCount: number;

    _bluePackagesCount: number;

    _packageOrder: SimPackageOrder;

    _verboseLog: boolean;

    _processName: string;

    constructor() {
        this.gemId = -32;
        this.simConfigObservers = <any>(new UMLPArrayList());
        if (this._speedModifier === undefined) { this._speedModifier = null; }
        if (this._errorChance === undefined) { this._errorChance = null; }
        if (this._nonRecoverableErrorChance === undefined) { this._nonRecoverableErrorChance = null; }
        if (this._maxRetriesPerPackage === undefined) { this._maxRetriesPerPackage = null; }
        if (this._errorRecoveryTimeMs === undefined) { this._errorRecoveryTimeMs = null; }
        if (this._randomSeed === undefined) { this._randomSeed = null; }
        if (this._redPackagesCount === undefined) { this._redPackagesCount = null; }
        if (this._bluePackagesCount === undefined) { this._bluePackagesCount = null; }
        if (this._packageOrder === undefined) { this._packageOrder = null; }
        this._verboseLog = false;
        if (this._processName === undefined) { this._processName = null; }
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: SimConfigObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimConfig with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simConfigObservers.add(o);
    }

    public async removeObserver(o: SimConfigObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimConfig with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simConfigObservers.removeElement(o);
    }

    public async containsObserver(o: SimConfigObserver): Promise<boolean> {
        return await this.simConfigObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>SimConfig){
            const simConfig: SimConfig = <SimConfig>o;
            return (this.getGemId() === simConfig.getGemId()) && (this._speedModifier === simConfig.getSpeedModifier()) && (this._errorChance === simConfig.getErrorChance()) && (this._nonRecoverableErrorChance === simConfig.getNonRecoverableErrorChance()) && (this._maxRetriesPerPackage === simConfig.getMaxRetriesPerPackage()) && (this._errorRecoveryTimeMs === simConfig.getErrorRecoveryTimeMs()) && (this._randomSeed === simConfig.getRandomSeed()) && (this._redPackagesCount === simConfig.getRedPackagesCount()) && (this._bluePackagesCount === simConfig.getBluePackagesCount()) && /* equals */JavaUtilUtils.equalsSync(this._packageOrder, simConfig._packageOrder) && /* equals */JavaUtilUtils.equalsSync(this._processName, simConfig._processName) && this._verboseLog === simConfig.isVerboseLog() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getSpeedModifier(): number {
        return this._speedModifier;
    }

    public async setSpeedModifier$java_lang_Integer(_speedModifier: number) {
        await this.setSpeedModifier$java_lang_Integer$umlp_backendrte_common_NotificationScope(_speedModifier, NotificationScope.ALL);
    }

    public async setSpeedModifier$java_lang_Integer$umlp_backendrte_common_NotificationScope(_speedModifier: number, scope: NotificationScope) {
        const oldValue: number = this._speedModifier;
        this._speedModifier = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_speedModifier));
        this.setSpeedModifierPresent(true);
        this.checkSpeedModifier();
        this.simConfigObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetSpeedModifier(<SimConfig><unknown>this, oldValue, _speedModifier, scope)
        })(oldValue));
    }

    public async setSpeedModifier(_speedModifier?: any, scope?: any) {
        if (((typeof _speedModifier === 'number') || _speedModifier === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setSpeedModifier$java_lang_Integer$umlp_backendrte_common_NotificationScope(_speedModifier, scope);
        } else if (((typeof _speedModifier === 'number') || _speedModifier === null) && scope === undefined) {
            return <any>await this.setSpeedModifier$java_lang_Integer(_speedModifier);
        } else throw new Error('invalid overload');
    }

    public setSpeedModifierPresent(val: boolean) {
    }

    public getErrorChance(): number {
        return this._errorChance;
    }

    public async setErrorChance$java_lang_Double(_errorChance: number) {
        await this.setErrorChance$java_lang_Double$umlp_backendrte_common_NotificationScope(_errorChance, NotificationScope.ALL);
    }

    public async setErrorChance$java_lang_Double$umlp_backendrte_common_NotificationScope(_errorChance: number, scope: NotificationScope) {
        const oldValue: number = this._errorChance;
        this._errorChance = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_errorChance));
        this.setErrorChancePresent(true);
        this.checkErrorChance();
        this.simConfigObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetErrorChance(<SimConfig><unknown>this, oldValue, _errorChance, scope)
        })(oldValue));
    }

    public async setErrorChance(_errorChance?: any, scope?: any) {
        if (((typeof _errorChance === 'number') || _errorChance === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setErrorChance$java_lang_Double$umlp_backendrte_common_NotificationScope(_errorChance, scope);
        } else if (((typeof _errorChance === 'number') || _errorChance === null) && scope === undefined) {
            return <any>await this.setErrorChance$java_lang_Double(_errorChance);
        } else throw new Error('invalid overload');
    }

    public setErrorChancePresent(val: boolean) {
    }

    public getNonRecoverableErrorChance(): number {
        return this._nonRecoverableErrorChance;
    }

    public async setNonRecoverableErrorChance$java_lang_Double(_nonRecoverableErrorChance: number) {
        await this.setNonRecoverableErrorChance$java_lang_Double$umlp_backendrte_common_NotificationScope(_nonRecoverableErrorChance, NotificationScope.ALL);
    }

    public async setNonRecoverableErrorChance$java_lang_Double$umlp_backendrte_common_NotificationScope(_nonRecoverableErrorChance: number, scope: NotificationScope) {
        const oldValue: number = this._nonRecoverableErrorChance;
        this._nonRecoverableErrorChance = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_nonRecoverableErrorChance));
        this.setNonRecoverableErrorChancePresent(true);
        this.checkNonRecoverableErrorChance();
        this.simConfigObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetNonRecoverableErrorChance(<SimConfig><unknown>this, oldValue, _nonRecoverableErrorChance, scope)
        })(oldValue));
    }

    public async setNonRecoverableErrorChance(_nonRecoverableErrorChance?: any, scope?: any) {
        if (((typeof _nonRecoverableErrorChance === 'number') || _nonRecoverableErrorChance === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setNonRecoverableErrorChance$java_lang_Double$umlp_backendrte_common_NotificationScope(_nonRecoverableErrorChance, scope);
        } else if (((typeof _nonRecoverableErrorChance === 'number') || _nonRecoverableErrorChance === null) && scope === undefined) {
            return <any>await this.setNonRecoverableErrorChance$java_lang_Double(_nonRecoverableErrorChance);
        } else throw new Error('invalid overload');
    }

    public setNonRecoverableErrorChancePresent(val: boolean) {
    }

    public getMaxRetriesPerPackage(): number {
        return this._maxRetriesPerPackage;
    }

    public async setMaxRetriesPerPackage$java_lang_Integer(_maxRetriesPerPackage: number) {
        await this.setMaxRetriesPerPackage$java_lang_Integer$umlp_backendrte_common_NotificationScope(_maxRetriesPerPackage, NotificationScope.ALL);
    }

    public async setMaxRetriesPerPackage$java_lang_Integer$umlp_backendrte_common_NotificationScope(_maxRetriesPerPackage: number, scope: NotificationScope) {
        const oldValue: number = this._maxRetriesPerPackage;
        this._maxRetriesPerPackage = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_maxRetriesPerPackage));
        this.setMaxRetriesPerPackagePresent(true);
        this.checkMaxRetriesPerPackage();
        this.simConfigObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMaxRetriesPerPackage(<SimConfig><unknown>this, oldValue, _maxRetriesPerPackage, scope)
        })(oldValue));
    }

    public async setMaxRetriesPerPackage(_maxRetriesPerPackage?: any, scope?: any) {
        if (((typeof _maxRetriesPerPackage === 'number') || _maxRetriesPerPackage === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setMaxRetriesPerPackage$java_lang_Integer$umlp_backendrte_common_NotificationScope(_maxRetriesPerPackage, scope);
        } else if (((typeof _maxRetriesPerPackage === 'number') || _maxRetriesPerPackage === null) && scope === undefined) {
            return <any>await this.setMaxRetriesPerPackage$java_lang_Integer(_maxRetriesPerPackage);
        } else throw new Error('invalid overload');
    }

    public setMaxRetriesPerPackagePresent(val: boolean) {
    }

    public getErrorRecoveryTimeMs(): number {
        return this._errorRecoveryTimeMs;
    }

    public async setErrorRecoveryTimeMs$java_lang_Long(_errorRecoveryTimeMs: number) {
        await this.setErrorRecoveryTimeMs$java_lang_Long$umlp_backendrte_common_NotificationScope(_errorRecoveryTimeMs, NotificationScope.ALL);
    }

    public async setErrorRecoveryTimeMs$java_lang_Long$umlp_backendrte_common_NotificationScope(_errorRecoveryTimeMs: number, scope: NotificationScope) {
        const oldValue: number = this._errorRecoveryTimeMs;
        this._errorRecoveryTimeMs = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_errorRecoveryTimeMs));
        this.setErrorRecoveryTimeMsPresent(true);
        this.checkErrorRecoveryTimeMs();
        this.simConfigObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetErrorRecoveryTimeMs(<SimConfig><unknown>this, oldValue, _errorRecoveryTimeMs, scope)
        })(oldValue));
    }

    public async setErrorRecoveryTimeMs(_errorRecoveryTimeMs?: any, scope?: any) {
        if (((typeof _errorRecoveryTimeMs === 'number') || _errorRecoveryTimeMs === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setErrorRecoveryTimeMs$java_lang_Long$umlp_backendrte_common_NotificationScope(_errorRecoveryTimeMs, scope);
        } else if (((typeof _errorRecoveryTimeMs === 'number') || _errorRecoveryTimeMs === null) && scope === undefined) {
            return <any>await this.setErrorRecoveryTimeMs$java_lang_Long(_errorRecoveryTimeMs);
        } else throw new Error('invalid overload');
    }

    public setErrorRecoveryTimeMsPresent(val: boolean) {
    }

    public getRandomSeed(): number {
        return this._randomSeed;
    }

    public async setRandomSeed$java_lang_Integer(_randomSeed: number) {
        await this.setRandomSeed$java_lang_Integer$umlp_backendrte_common_NotificationScope(_randomSeed, NotificationScope.ALL);
    }

    public async setRandomSeed$java_lang_Integer$umlp_backendrte_common_NotificationScope(_randomSeed: number, scope: NotificationScope) {
        const oldValue: number = this._randomSeed;
        this._randomSeed = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_randomSeed));
        this.setRandomSeedPresent(true);
        this.checkRandomSeed();
        this.simConfigObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRandomSeed(<SimConfig><unknown>this, oldValue, _randomSeed, scope)
        })(oldValue));
    }

    public async setRandomSeed(_randomSeed?: any, scope?: any) {
        if (((typeof _randomSeed === 'number') || _randomSeed === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRandomSeed$java_lang_Integer$umlp_backendrte_common_NotificationScope(_randomSeed, scope);
        } else if (((typeof _randomSeed === 'number') || _randomSeed === null) && scope === undefined) {
            return <any>await this.setRandomSeed$java_lang_Integer(_randomSeed);
        } else throw new Error('invalid overload');
    }

    public setRandomSeedPresent(val: boolean) {
    }

    public getRedPackagesCount(): number {
        return this._redPackagesCount;
    }

    public async setRedPackagesCount$java_lang_Integer(_redPackagesCount: number) {
        await this.setRedPackagesCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(_redPackagesCount, NotificationScope.ALL);
    }

    public async setRedPackagesCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(_redPackagesCount: number, scope: NotificationScope) {
        const oldValue: number = this._redPackagesCount;
        this._redPackagesCount = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_redPackagesCount));
        this.setRedPackagesCountPresent(true);
        this.checkRedPackagesCount();
        this.simConfigObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRedPackagesCount(<SimConfig><unknown>this, oldValue, _redPackagesCount, scope)
        })(oldValue));
    }

    public async setRedPackagesCount(_redPackagesCount?: any, scope?: any) {
        if (((typeof _redPackagesCount === 'number') || _redPackagesCount === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRedPackagesCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(_redPackagesCount, scope);
        } else if (((typeof _redPackagesCount === 'number') || _redPackagesCount === null) && scope === undefined) {
            return <any>await this.setRedPackagesCount$java_lang_Integer(_redPackagesCount);
        } else throw new Error('invalid overload');
    }

    public setRedPackagesCountPresent(val: boolean) {
    }

    public getBluePackagesCount(): number {
        return this._bluePackagesCount;
    }

    public async setBluePackagesCount$java_lang_Integer(_bluePackagesCount: number) {
        await this.setBluePackagesCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(_bluePackagesCount, NotificationScope.ALL);
    }

    public async setBluePackagesCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(_bluePackagesCount: number, scope: NotificationScope) {
        const oldValue: number = this._bluePackagesCount;
        this._bluePackagesCount = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_bluePackagesCount));
        this.setBluePackagesCountPresent(true);
        this.checkBluePackagesCount();
        this.simConfigObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetBluePackagesCount(<SimConfig><unknown>this, oldValue, _bluePackagesCount, scope)
        })(oldValue));
    }

    public async setBluePackagesCount(_bluePackagesCount?: any, scope?: any) {
        if (((typeof _bluePackagesCount === 'number') || _bluePackagesCount === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setBluePackagesCount$java_lang_Integer$umlp_backendrte_common_NotificationScope(_bluePackagesCount, scope);
        } else if (((typeof _bluePackagesCount === 'number') || _bluePackagesCount === null) && scope === undefined) {
            return <any>await this.setBluePackagesCount$java_lang_Integer(_bluePackagesCount);
        } else throw new Error('invalid overload');
    }

    public setBluePackagesCountPresent(val: boolean) {
    }

    public getPackageOrder(): SimPackageOrder {
        return this._packageOrder;
    }

    public async setPackageOrder$dtps_SimPackageOrder(_packageOrder: SimPackageOrder) {
        await this.setPackageOrder$dtps_SimPackageOrder$umlp_backendrte_common_NotificationScope(_packageOrder, NotificationScope.ALL);
    }

    public async setPackageOrder$dtps_SimPackageOrder$umlp_backendrte_common_NotificationScope(_packageOrder: SimPackageOrder, scope: NotificationScope) {
        const oldValue: SimPackageOrder = this._packageOrder;
        this._packageOrder = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_packageOrder));
        this.setPackageOrderPresent(true);
        this.checkPackageOrder();
        this.simConfigObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetPackageOrder(<SimConfig><unknown>this, oldValue, _packageOrder, scope)
        })(oldValue));
    }

    public async setPackageOrder(_packageOrder?: any, scope?: any) {
        if (((typeof _packageOrder === 'number') || _packageOrder === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setPackageOrder$dtps_SimPackageOrder$umlp_backendrte_common_NotificationScope(_packageOrder, scope);
        } else if (((typeof _packageOrder === 'number') || _packageOrder === null) && scope === undefined) {
            return <any>await this.setPackageOrder$dtps_SimPackageOrder(_packageOrder);
        } else throw new Error('invalid overload');
    }

    public setPackageOrderPresent(val: boolean) {
    }

    public isVerboseLog(): boolean {
        return this._verboseLog;
    }

    public async setVerboseLog$java_lang_Boolean(_verboseLog: boolean) {
        await this.setVerboseLog$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_verboseLog, NotificationScope.ALL);
    }

    public async setVerboseLog$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_verboseLog: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._verboseLog;
        this._verboseLog = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_verboseLog));
        this.setVerboseLogPresent(true);
        this.checkVerboseLog();
        this.simConfigObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetVerboseLog(<SimConfig><unknown>this, oldValue, _verboseLog, scope)
        })(oldValue));
    }

    public async setVerboseLog(_verboseLog?: any, scope?: any) {
        if (((typeof _verboseLog === 'boolean') || _verboseLog === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setVerboseLog$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_verboseLog, scope);
        } else if (((typeof _verboseLog === 'boolean') || _verboseLog === null) && scope === undefined) {
            return <any>await this.setVerboseLog$java_lang_Boolean(_verboseLog);
        } else throw new Error('invalid overload');
    }

    public setVerboseLogPresent(val: boolean) {
    }

    public getProcessName(): string {
        return this._processName;
    }

    public async setProcessName$java_lang_String(_processName: string) {
        await this.setProcessName$java_lang_String$umlp_backendrte_common_NotificationScope(_processName, NotificationScope.ALL);
    }

    public async setProcessName$java_lang_String$umlp_backendrte_common_NotificationScope(_processName: string, scope: NotificationScope) {
        const oldValue: string = this._processName;
        this._processName = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_processName));
        this.setProcessNamePresent(true);
        this.checkProcessName();
        this.simConfigObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetProcessName(<SimConfig><unknown>this, oldValue, _processName, scope)
        })(oldValue));
    }

    public async setProcessName(_processName?: any, scope?: any) {
        if (((typeof _processName === 'string') || _processName === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setProcessName$java_lang_String$umlp_backendrte_common_NotificationScope(_processName, scope);
        } else if (((typeof _processName === 'string') || _processName === null) && scope === undefined) {
            return <any>await this.setProcessName$java_lang_String(_processName);
        } else throw new Error('invalid overload');
    }

    public setProcessNamePresent(val: boolean) {
    }

    checkSpeedModifier(): boolean {
        let res: boolean = true;
        if (this._speedModifier == null){
            res = false;
            SimConfigErrorCollector.reportSpeedModifierInvalid(<SimConfig><unknown>this);
        }
        return res;
    }

    checkErrorChance(): boolean {
        let res: boolean = true;
        if (this._errorChance == null){
            res = false;
            SimConfigErrorCollector.reportErrorChanceInvalid(<SimConfig><unknown>this);
        }
        return res;
    }

    checkNonRecoverableErrorChance(): boolean {
        let res: boolean = true;
        if (this._nonRecoverableErrorChance == null){
            res = false;
            SimConfigErrorCollector.reportNonRecoverableErrorChanceInvalid(<SimConfig><unknown>this);
        }
        return res;
    }

    checkMaxRetriesPerPackage(): boolean {
        let res: boolean = true;
        if (this._maxRetriesPerPackage == null){
            res = false;
            SimConfigErrorCollector.reportMaxRetriesPerPackageInvalid(<SimConfig><unknown>this);
        }
        return res;
    }

    checkErrorRecoveryTimeMs(): boolean {
        let res: boolean = true;
        if (this._errorRecoveryTimeMs == null){
            res = false;
            SimConfigErrorCollector.reportErrorRecoveryTimeMsInvalid(<SimConfig><unknown>this);
        }
        return res;
    }

    checkRandomSeed(): boolean {
        let res: boolean = true;
        if (this._randomSeed == null){
            res = false;
            SimConfigErrorCollector.reportRandomSeedInvalid(<SimConfig><unknown>this);
        }
        return res;
    }

    checkRedPackagesCount(): boolean {
        let res: boolean = true;
        if (this._redPackagesCount == null){
            res = false;
            SimConfigErrorCollector.reportRedPackagesCountInvalid(<SimConfig><unknown>this);
        }
        return res;
    }

    checkBluePackagesCount(): boolean {
        let res: boolean = true;
        if (this._bluePackagesCount == null){
            res = false;
            SimConfigErrorCollector.reportBluePackagesCountInvalid(<SimConfig><unknown>this);
        }
        return res;
    }

    checkPackageOrder(): boolean {
        let res: boolean = true;
        if (this._packageOrder == null){
            res = false;
            SimConfigErrorCollector.reportPackageOrderInvalid(<SimConfig><unknown>this);
        }
        return res;
    }

    checkVerboseLog(): boolean {
        let res: boolean = true;
        if (this._verboseLog == null){
            res = false;
            SimConfigErrorCollector.reportVerboseLogInvalid(<SimConfig><unknown>this);
        }
        return res;
    }

    checkProcessName(): boolean {
        let res: boolean = true;
        if (this._processName == null){
            res = false;
            SimConfigErrorCollector.reportProcessNameInvalid(<SimConfig><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getSpeedModifierValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRandomSeedValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getErrorChanceValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getVerboseLogValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getNonRecoverableErrorChanceValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getBluePackagesCountValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getErrorRecoveryTimeMsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getPackageOrderValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getProcessNameValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRedPackagesCountValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getMaxRetriesPerPackageValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "SimConfig";
}
SimConfig["__class"] = "dtps.SimConfig";
SimConfig["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimConfigErrorCollector } from 'dtps/SimConfigErrorCollector';


import { SimConfigObserver } from 'dtps/SimConfigObserver';


import { SimPackageOrder } from 'dtps/SimPackageOrder';

