/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { CommandManager } from '@umlp/commonj2ts';
import { ListResult } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { JavaUtilUtils } from '@umlp/commonj2ts';

export class SimulationService implements GemIdentifiable, GemBuildable {
    gemId: number;

    simulationServiceObservers: IUMLPList<SimulationServiceObserver>;

    _runActive: boolean;

    _activeRunId: number;

    _statusMessage: string;

    _elapsedSimSeconds: number;

    _totalSimSeconds: number;

    _expectedPackages: number;

    _generatedPackages: number;

    _completedPackages: number;

    _overheatingEvents: number;

    _packagesRed: number;

    _packagesBlue: number;

    _packagesWhite: number;

    _averageLeadTimeSeconds: number;

    _realThroughput: number;

    _lastEndedRunId: number;

    constructor() {
        this.gemId = -32;
        this.simulationServiceObservers = <any>(new UMLPArrayList());
        this._runActive = false;
        this._activeRunId = 0;
        this._statusMessage = "";
        this._elapsedSimSeconds = 0;
        this._totalSimSeconds = 0;
        this._expectedPackages = 0;
        this._generatedPackages = 0;
        this._completedPackages = 0;
        this._overheatingEvents = 0;
        this._packagesRed = 0;
        this._packagesBlue = 0;
        this._packagesWhite = 0;
        this._averageLeadTimeSeconds = 0.0;
        this._realThroughput = 0.0;
        this._lastEndedRunId = 0;
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: SimulationServiceObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimulationService with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simulationServiceObservers.add(o);
    }

    public async removeObserver(o: SimulationServiceObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on SimulationService with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.simulationServiceObservers.removeElement(o);
    }

    public async containsObserver(o: SimulationServiceObserver): Promise<boolean> {
        return await this.simulationServiceObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>SimulationService){
            const simulationService: SimulationService = <SimulationService>o;
            return (this.getGemId() === simulationService.getGemId()) && (this._activeRunId === simulationService.getActiveRunId()) && (this._elapsedSimSeconds === simulationService.getElapsedSimSeconds()) && (this._totalSimSeconds === simulationService.getTotalSimSeconds()) && (this._expectedPackages === simulationService.getExpectedPackages()) && (this._generatedPackages === simulationService.getGeneratedPackages()) && (this._completedPackages === simulationService.getCompletedPackages()) && (this._overheatingEvents === simulationService.getOverheatingEvents()) && (this._packagesRed === simulationService.getPackagesRed()) && (this._packagesBlue === simulationService.getPackagesBlue()) && (this._packagesWhite === simulationService.getPackagesWhite()) && (this._averageLeadTimeSeconds === simulationService.getAverageLeadTimeSeconds()) && (this._realThroughput === simulationService.getRealThroughput()) && (this._lastEndedRunId === simulationService.getLastEndedRunId()) && /* equals */JavaUtilUtils.equalsSync(this._statusMessage, simulationService._statusMessage) && this._runActive === simulationService.isRunActive() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public isRunActive(): boolean {
        return this._runActive;
    }

    public async setRunActive$java_lang_Boolean(_runActive: boolean) {
        await this.setRunActive$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_runActive, NotificationScope.ALL);
    }

    public async setRunActive$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_runActive: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._runActive;
        this._runActive = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_runActive));
        this.setRunActivePresent(true);
        this.checkRunActive();
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRunActive(<SimulationService><unknown>this, oldValue, _runActive, scope)
        })(oldValue));
    }

    public async setRunActive(_runActive?: any, scope?: any) {
        if (((typeof _runActive === 'boolean') || _runActive === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRunActive$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_runActive, scope);
        } else if (((typeof _runActive === 'boolean') || _runActive === null) && scope === undefined) {
            return <any>await this.setRunActive$java_lang_Boolean(_runActive);
        } else throw new Error('invalid overload');
    }

    public setRunActivePresent(val: boolean) {
    }

    public getActiveRunId(): number {
        return this._activeRunId;
    }

    public async setActiveRunId$java_lang_Long(_activeRunId: number) {
        await this.setActiveRunId$java_lang_Long$umlp_backendrte_common_NotificationScope(_activeRunId, NotificationScope.ALL);
    }

    public async setActiveRunId$java_lang_Long$umlp_backendrte_common_NotificationScope(_activeRunId: number, scope: NotificationScope) {
        const oldValue: number = this._activeRunId;
        this._activeRunId = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_activeRunId));
        this.setActiveRunIdPresent(true);
        this.checkActiveRunId();
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetActiveRunId(<SimulationService><unknown>this, oldValue, _activeRunId, scope)
        })(oldValue));
    }

    public async setActiveRunId(_activeRunId?: any, scope?: any) {
        if (((typeof _activeRunId === 'number') || _activeRunId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setActiveRunId$java_lang_Long$umlp_backendrte_common_NotificationScope(_activeRunId, scope);
        } else if (((typeof _activeRunId === 'number') || _activeRunId === null) && scope === undefined) {
            return <any>await this.setActiveRunId$java_lang_Long(_activeRunId);
        } else throw new Error('invalid overload');
    }

    public setActiveRunIdPresent(val: boolean) {
    }

    public getStatusMessage(): string {
        return this._statusMessage;
    }

    public async setStatusMessage$java_lang_String(_statusMessage: string) {
        await this.setStatusMessage$java_lang_String$umlp_backendrte_common_NotificationScope(_statusMessage, NotificationScope.ALL);
    }

    public async setStatusMessage$java_lang_String$umlp_backendrte_common_NotificationScope(_statusMessage: string, scope: NotificationScope) {
        const oldValue: string = this._statusMessage;
        this._statusMessage = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_statusMessage));
        this.setStatusMessagePresent(true);
        this.checkStatusMessage();
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetStatusMessage(<SimulationService><unknown>this, oldValue, _statusMessage, scope)
        })(oldValue));
    }

    public async setStatusMessage(_statusMessage?: any, scope?: any) {
        if (((typeof _statusMessage === 'string') || _statusMessage === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setStatusMessage$java_lang_String$umlp_backendrte_common_NotificationScope(_statusMessage, scope);
        } else if (((typeof _statusMessage === 'string') || _statusMessage === null) && scope === undefined) {
            return <any>await this.setStatusMessage$java_lang_String(_statusMessage);
        } else throw new Error('invalid overload');
    }

    public setStatusMessagePresent(val: boolean) {
    }

    public getElapsedSimSeconds(): number {
        return this._elapsedSimSeconds;
    }

    public async setElapsedSimSeconds$java_lang_Long(_elapsedSimSeconds: number) {
        await this.setElapsedSimSeconds$java_lang_Long$umlp_backendrte_common_NotificationScope(_elapsedSimSeconds, NotificationScope.ALL);
    }

    public async setElapsedSimSeconds$java_lang_Long$umlp_backendrte_common_NotificationScope(_elapsedSimSeconds: number, scope: NotificationScope) {
        const oldValue: number = this._elapsedSimSeconds;
        this._elapsedSimSeconds = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_elapsedSimSeconds));
        this.setElapsedSimSecondsPresent(true);
        this.checkElapsedSimSeconds();
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetElapsedSimSeconds(<SimulationService><unknown>this, oldValue, _elapsedSimSeconds, scope)
        })(oldValue));
    }

    public async setElapsedSimSeconds(_elapsedSimSeconds?: any, scope?: any) {
        if (((typeof _elapsedSimSeconds === 'number') || _elapsedSimSeconds === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setElapsedSimSeconds$java_lang_Long$umlp_backendrte_common_NotificationScope(_elapsedSimSeconds, scope);
        } else if (((typeof _elapsedSimSeconds === 'number') || _elapsedSimSeconds === null) && scope === undefined) {
            return <any>await this.setElapsedSimSeconds$java_lang_Long(_elapsedSimSeconds);
        } else throw new Error('invalid overload');
    }

    public setElapsedSimSecondsPresent(val: boolean) {
    }

    public getTotalSimSeconds(): number {
        return this._totalSimSeconds;
    }

    public async setTotalSimSeconds$java_lang_Long(_totalSimSeconds: number) {
        await this.setTotalSimSeconds$java_lang_Long$umlp_backendrte_common_NotificationScope(_totalSimSeconds, NotificationScope.ALL);
    }

    public async setTotalSimSeconds$java_lang_Long$umlp_backendrte_common_NotificationScope(_totalSimSeconds: number, scope: NotificationScope) {
        const oldValue: number = this._totalSimSeconds;
        this._totalSimSeconds = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_totalSimSeconds));
        this.setTotalSimSecondsPresent(true);
        this.checkTotalSimSeconds();
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetTotalSimSeconds(<SimulationService><unknown>this, oldValue, _totalSimSeconds, scope)
        })(oldValue));
    }

    public async setTotalSimSeconds(_totalSimSeconds?: any, scope?: any) {
        if (((typeof _totalSimSeconds === 'number') || _totalSimSeconds === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setTotalSimSeconds$java_lang_Long$umlp_backendrte_common_NotificationScope(_totalSimSeconds, scope);
        } else if (((typeof _totalSimSeconds === 'number') || _totalSimSeconds === null) && scope === undefined) {
            return <any>await this.setTotalSimSeconds$java_lang_Long(_totalSimSeconds);
        } else throw new Error('invalid overload');
    }

    public setTotalSimSecondsPresent(val: boolean) {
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
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetExpectedPackages(<SimulationService><unknown>this, oldValue, _expectedPackages, scope)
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
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetGeneratedPackages(<SimulationService><unknown>this, oldValue, _generatedPackages, scope)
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

    public getCompletedPackages(): number {
        return this._completedPackages;
    }

    public async setCompletedPackages$java_lang_Integer(_completedPackages: number) {
        await this.setCompletedPackages$java_lang_Integer$umlp_backendrte_common_NotificationScope(_completedPackages, NotificationScope.ALL);
    }

    public async setCompletedPackages$java_lang_Integer$umlp_backendrte_common_NotificationScope(_completedPackages: number, scope: NotificationScope) {
        const oldValue: number = this._completedPackages;
        this._completedPackages = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_completedPackages));
        this.setCompletedPackagesPresent(true);
        this.checkCompletedPackages();
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetCompletedPackages(<SimulationService><unknown>this, oldValue, _completedPackages, scope)
        })(oldValue));
    }

    public async setCompletedPackages(_completedPackages?: any, scope?: any) {
        if (((typeof _completedPackages === 'number') || _completedPackages === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setCompletedPackages$java_lang_Integer$umlp_backendrte_common_NotificationScope(_completedPackages, scope);
        } else if (((typeof _completedPackages === 'number') || _completedPackages === null) && scope === undefined) {
            return <any>await this.setCompletedPackages$java_lang_Integer(_completedPackages);
        } else throw new Error('invalid overload');
    }

    public setCompletedPackagesPresent(val: boolean) {
    }

    public getOverheatingEvents(): number {
        return this._overheatingEvents;
    }

    public async setOverheatingEvents$java_lang_Integer(_overheatingEvents: number) {
        await this.setOverheatingEvents$java_lang_Integer$umlp_backendrte_common_NotificationScope(_overheatingEvents, NotificationScope.ALL);
    }

    public async setOverheatingEvents$java_lang_Integer$umlp_backendrte_common_NotificationScope(_overheatingEvents: number, scope: NotificationScope) {
        const oldValue: number = this._overheatingEvents;
        this._overheatingEvents = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_overheatingEvents));
        this.setOverheatingEventsPresent(true);
        this.checkOverheatingEvents();
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetOverheatingEvents(<SimulationService><unknown>this, oldValue, _overheatingEvents, scope)
        })(oldValue));
    }

    public async setOverheatingEvents(_overheatingEvents?: any, scope?: any) {
        if (((typeof _overheatingEvents === 'number') || _overheatingEvents === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setOverheatingEvents$java_lang_Integer$umlp_backendrte_common_NotificationScope(_overheatingEvents, scope);
        } else if (((typeof _overheatingEvents === 'number') || _overheatingEvents === null) && scope === undefined) {
            return <any>await this.setOverheatingEvents$java_lang_Integer(_overheatingEvents);
        } else throw new Error('invalid overload');
    }

    public setOverheatingEventsPresent(val: boolean) {
    }

    public getPackagesRed(): number {
        return this._packagesRed;
    }

    public async setPackagesRed$java_lang_Integer(_packagesRed: number) {
        await this.setPackagesRed$java_lang_Integer$umlp_backendrte_common_NotificationScope(_packagesRed, NotificationScope.ALL);
    }

    public async setPackagesRed$java_lang_Integer$umlp_backendrte_common_NotificationScope(_packagesRed: number, scope: NotificationScope) {
        const oldValue: number = this._packagesRed;
        this._packagesRed = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_packagesRed));
        this.setPackagesRedPresent(true);
        this.checkPackagesRed();
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetPackagesRed(<SimulationService><unknown>this, oldValue, _packagesRed, scope)
        })(oldValue));
    }

    public async setPackagesRed(_packagesRed?: any, scope?: any) {
        if (((typeof _packagesRed === 'number') || _packagesRed === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setPackagesRed$java_lang_Integer$umlp_backendrte_common_NotificationScope(_packagesRed, scope);
        } else if (((typeof _packagesRed === 'number') || _packagesRed === null) && scope === undefined) {
            return <any>await this.setPackagesRed$java_lang_Integer(_packagesRed);
        } else throw new Error('invalid overload');
    }

    public setPackagesRedPresent(val: boolean) {
    }

    public getPackagesBlue(): number {
        return this._packagesBlue;
    }

    public async setPackagesBlue$java_lang_Integer(_packagesBlue: number) {
        await this.setPackagesBlue$java_lang_Integer$umlp_backendrte_common_NotificationScope(_packagesBlue, NotificationScope.ALL);
    }

    public async setPackagesBlue$java_lang_Integer$umlp_backendrte_common_NotificationScope(_packagesBlue: number, scope: NotificationScope) {
        const oldValue: number = this._packagesBlue;
        this._packagesBlue = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_packagesBlue));
        this.setPackagesBluePresent(true);
        this.checkPackagesBlue();
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetPackagesBlue(<SimulationService><unknown>this, oldValue, _packagesBlue, scope)
        })(oldValue));
    }

    public async setPackagesBlue(_packagesBlue?: any, scope?: any) {
        if (((typeof _packagesBlue === 'number') || _packagesBlue === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setPackagesBlue$java_lang_Integer$umlp_backendrte_common_NotificationScope(_packagesBlue, scope);
        } else if (((typeof _packagesBlue === 'number') || _packagesBlue === null) && scope === undefined) {
            return <any>await this.setPackagesBlue$java_lang_Integer(_packagesBlue);
        } else throw new Error('invalid overload');
    }

    public setPackagesBluePresent(val: boolean) {
    }

    public getPackagesWhite(): number {
        return this._packagesWhite;
    }

    public async setPackagesWhite$java_lang_Integer(_packagesWhite: number) {
        await this.setPackagesWhite$java_lang_Integer$umlp_backendrte_common_NotificationScope(_packagesWhite, NotificationScope.ALL);
    }

    public async setPackagesWhite$java_lang_Integer$umlp_backendrte_common_NotificationScope(_packagesWhite: number, scope: NotificationScope) {
        const oldValue: number = this._packagesWhite;
        this._packagesWhite = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_packagesWhite));
        this.setPackagesWhitePresent(true);
        this.checkPackagesWhite();
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetPackagesWhite(<SimulationService><unknown>this, oldValue, _packagesWhite, scope)
        })(oldValue));
    }

    public async setPackagesWhite(_packagesWhite?: any, scope?: any) {
        if (((typeof _packagesWhite === 'number') || _packagesWhite === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setPackagesWhite$java_lang_Integer$umlp_backendrte_common_NotificationScope(_packagesWhite, scope);
        } else if (((typeof _packagesWhite === 'number') || _packagesWhite === null) && scope === undefined) {
            return <any>await this.setPackagesWhite$java_lang_Integer(_packagesWhite);
        } else throw new Error('invalid overload');
    }

    public setPackagesWhitePresent(val: boolean) {
    }

    public getAverageLeadTimeSeconds(): number {
        return this._averageLeadTimeSeconds;
    }

    public async setAverageLeadTimeSeconds$java_lang_Double(_averageLeadTimeSeconds: number) {
        await this.setAverageLeadTimeSeconds$java_lang_Double$umlp_backendrte_common_NotificationScope(_averageLeadTimeSeconds, NotificationScope.ALL);
    }

    public async setAverageLeadTimeSeconds$java_lang_Double$umlp_backendrte_common_NotificationScope(_averageLeadTimeSeconds: number, scope: NotificationScope) {
        const oldValue: number = this._averageLeadTimeSeconds;
        this._averageLeadTimeSeconds = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_averageLeadTimeSeconds));
        this.setAverageLeadTimeSecondsPresent(true);
        this.checkAverageLeadTimeSeconds();
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetAverageLeadTimeSeconds(<SimulationService><unknown>this, oldValue, _averageLeadTimeSeconds, scope)
        })(oldValue));
    }

    public async setAverageLeadTimeSeconds(_averageLeadTimeSeconds?: any, scope?: any) {
        if (((typeof _averageLeadTimeSeconds === 'number') || _averageLeadTimeSeconds === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setAverageLeadTimeSeconds$java_lang_Double$umlp_backendrte_common_NotificationScope(_averageLeadTimeSeconds, scope);
        } else if (((typeof _averageLeadTimeSeconds === 'number') || _averageLeadTimeSeconds === null) && scope === undefined) {
            return <any>await this.setAverageLeadTimeSeconds$java_lang_Double(_averageLeadTimeSeconds);
        } else throw new Error('invalid overload');
    }

    public setAverageLeadTimeSecondsPresent(val: boolean) {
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
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRealThroughput(<SimulationService><unknown>this, oldValue, _realThroughput, scope)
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

    public getLastEndedRunId(): number {
        return this._lastEndedRunId;
    }

    public async setLastEndedRunId$java_lang_Long(_lastEndedRunId: number) {
        await this.setLastEndedRunId$java_lang_Long$umlp_backendrte_common_NotificationScope(_lastEndedRunId, NotificationScope.ALL);
    }

    public async setLastEndedRunId$java_lang_Long$umlp_backendrte_common_NotificationScope(_lastEndedRunId: number, scope: NotificationScope) {
        const oldValue: number = this._lastEndedRunId;
        this._lastEndedRunId = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_lastEndedRunId));
        this.setLastEndedRunIdPresent(true);
        this.checkLastEndedRunId();
        this.simulationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetLastEndedRunId(<SimulationService><unknown>this, oldValue, _lastEndedRunId, scope)
        })(oldValue));
    }

    public async setLastEndedRunId(_lastEndedRunId?: any, scope?: any) {
        if (((typeof _lastEndedRunId === 'number') || _lastEndedRunId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setLastEndedRunId$java_lang_Long$umlp_backendrte_common_NotificationScope(_lastEndedRunId, scope);
        } else if (((typeof _lastEndedRunId === 'number') || _lastEndedRunId === null) && scope === undefined) {
            return <any>await this.setLastEndedRunId$java_lang_Long(_lastEndedRunId);
        } else throw new Error('invalid overload');
    }

    public setLastEndedRunIdPresent(val: boolean) {
    }

    checkRunActive(): boolean {
        let res: boolean = true;
        if (this._runActive == null){
            res = false;
            SimulationServiceErrorCollector.reportRunActiveInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkActiveRunId(): boolean {
        let res: boolean = true;
        if (this._activeRunId == null){
            res = false;
            SimulationServiceErrorCollector.reportActiveRunIdInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkStatusMessage(): boolean {
        let res: boolean = true;
        if (this._statusMessage == null){
            res = false;
            SimulationServiceErrorCollector.reportStatusMessageInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkElapsedSimSeconds(): boolean {
        let res: boolean = true;
        if (this._elapsedSimSeconds == null){
            res = false;
            SimulationServiceErrorCollector.reportElapsedSimSecondsInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkTotalSimSeconds(): boolean {
        let res: boolean = true;
        if (this._totalSimSeconds == null){
            res = false;
            SimulationServiceErrorCollector.reportTotalSimSecondsInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkExpectedPackages(): boolean {
        let res: boolean = true;
        if (this._expectedPackages == null){
            res = false;
            SimulationServiceErrorCollector.reportExpectedPackagesInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkGeneratedPackages(): boolean {
        let res: boolean = true;
        if (this._generatedPackages == null){
            res = false;
            SimulationServiceErrorCollector.reportGeneratedPackagesInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkCompletedPackages(): boolean {
        let res: boolean = true;
        if (this._completedPackages == null){
            res = false;
            SimulationServiceErrorCollector.reportCompletedPackagesInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkOverheatingEvents(): boolean {
        let res: boolean = true;
        if (this._overheatingEvents == null){
            res = false;
            SimulationServiceErrorCollector.reportOverheatingEventsInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkPackagesRed(): boolean {
        let res: boolean = true;
        if (this._packagesRed == null){
            res = false;
            SimulationServiceErrorCollector.reportPackagesRedInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkPackagesBlue(): boolean {
        let res: boolean = true;
        if (this._packagesBlue == null){
            res = false;
            SimulationServiceErrorCollector.reportPackagesBlueInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkPackagesWhite(): boolean {
        let res: boolean = true;
        if (this._packagesWhite == null){
            res = false;
            SimulationServiceErrorCollector.reportPackagesWhiteInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkAverageLeadTimeSeconds(): boolean {
        let res: boolean = true;
        if (this._averageLeadTimeSeconds == null){
            res = false;
            SimulationServiceErrorCollector.reportAverageLeadTimeSecondsInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkRealThroughput(): boolean {
        let res: boolean = true;
        if (this._realThroughput == null){
            res = false;
            SimulationServiceErrorCollector.reportRealThroughputInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    checkLastEndedRunId(): boolean {
        let res: boolean = true;
        if (this._lastEndedRunId == null){
            res = false;
            SimulationServiceErrorCollector.reportLastEndedRunIdInvalid(<SimulationService><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getExpectedPackagesValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getLastEndedRunIdValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getPackagesBlueValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getPackagesWhiteValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getTotalSimSecondsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getCompletedPackagesValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRealThroughputValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getElapsedSimSecondsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getStatusMessageValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getOverheatingEventsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getAverageLeadTimeSecondsValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRunActiveValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getGeneratedPackagesValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getActiveRunIdValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getPackagesRedValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public static async executeStartRun(simulationDays: number, simulationHours: number, simulationMinutes: number, speedMultiplier: number, packageGenerationInterval: number, mSortingLine01: number, mVacuumGripper02: number, mConveyorBelt01: number, mVacuumGripper01: number, mMultiProcessing01: number, mHighBay01: number): Promise<StatusResult> {
        return (await CommandManager.executeCommand<any>(new StartRun(simulationDays, simulationHours, simulationMinutes, speedMultiplier, packageGenerationInterval, mSortingLine01, mVacuumGripper02, mConveyorBelt01, mVacuumGripper01, mMultiProcessing01, mHighBay01))).asStatusResult();
    }

    public static async executeStopRun(): Promise<StatusResult> {
        return (await CommandManager.executeCommand<any>(new StopRun())).asStatusResult();
    }

    public static async executeNewestRunIds(count: number): Promise<ListResult<number, IUMLPList<number>>> {
        return (await CommandManager.executeCommand<any>(new NewestRunIds(count))).asListResult();
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "SimulationService";
}
SimulationService["__class"] = "ftdt.SimulationService";
SimulationService["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimulationServiceErrorCollector } from 'ftdt/SimulationServiceErrorCollector';


import { SimulationServiceObserver } from 'ftdt/SimulationServiceObserver';


import { StopRun } from 'ftdt/commands/StopRun';


import { StartRun } from 'ftdt/commands/StartRun';


import { NewestRunIds } from 'ftdt/commands/NewestRunIds';

