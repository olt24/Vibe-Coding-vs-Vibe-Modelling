/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { CommandManager } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class OptimizationService implements GemIdentifiable, GemBuildable {
    gemId: number;

    optimizationServiceObservers: IUMLPList<OptimizationServiceObserver>;

    _lastRequestId: number;

    constructor() {
        this.gemId = -32;
        this.optimizationServiceObservers = <any>(new UMLPArrayList());
        this._lastRequestId = 0;
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: OptimizationServiceObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on OptimizationService with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.optimizationServiceObservers.add(o);
    }

    public async removeObserver(o: OptimizationServiceObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on OptimizationService with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.optimizationServiceObservers.removeElement(o);
    }

    public async containsObserver(o: OptimizationServiceObserver): Promise<boolean> {
        return await this.optimizationServiceObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>OptimizationService){
            const optimizationService: OptimizationService = <OptimizationService>o;
            return (this.getGemId() === optimizationService.getGemId()) && (this._lastRequestId === optimizationService.getLastRequestId()) && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getLastRequestId(): number {
        return this._lastRequestId;
    }

    public async setLastRequestId$java_lang_Long(_lastRequestId: number) {
        await this.setLastRequestId$java_lang_Long$umlp_backendrte_common_NotificationScope(_lastRequestId, NotificationScope.ALL);
    }

    public async setLastRequestId$java_lang_Long$umlp_backendrte_common_NotificationScope(_lastRequestId: number, scope: NotificationScope) {
        const oldValue: number = this._lastRequestId;
        this._lastRequestId = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_lastRequestId));
        this.setLastRequestIdPresent(true);
        this.checkLastRequestId();
        this.optimizationServiceObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetLastRequestId(<OptimizationService><unknown>this, oldValue, _lastRequestId, scope)
        })(oldValue));
    }

    public async setLastRequestId(_lastRequestId?: any, scope?: any) {
        if (((typeof _lastRequestId === 'number') || _lastRequestId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setLastRequestId$java_lang_Long$umlp_backendrte_common_NotificationScope(_lastRequestId, scope);
        } else if (((typeof _lastRequestId === 'number') || _lastRequestId === null) && scope === undefined) {
            return <any>await this.setLastRequestId$java_lang_Long(_lastRequestId);
        } else throw new Error('invalid overload');
    }

    public setLastRequestIdPresent(val: boolean) {
    }

    checkLastRequestId(): boolean {
        let res: boolean = true;
        if (this._lastRequestId == null){
            res = false;
            OptimizationServiceErrorCollector.reportLastRequestIdInvalid(<OptimizationService><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getLastRequestIdValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public static async executeRequestSuggestions(runId: number, fixG: boolean, fixMSortingLine01: boolean, fixMVacuumGripper02: boolean, fixMConveyorBelt01: boolean, fixMVacuumGripper01: boolean, fixMMultiProcessing01: boolean, fixMHighBay01: boolean): Promise<StatusResult> {
        return (await CommandManager.executeCommand<any>(new RequestSuggestions(runId, fixG, fixMSortingLine01, fixMVacuumGripper02, fixMConveyorBelt01, fixMVacuumGripper01, fixMMultiProcessing01, fixMHighBay01))).asStatusResult();
    }

    public static async executeDiscardRequest(requestId: number): Promise<StatusResult> {
        return (await CommandManager.executeCommand<any>(new DiscardRequest(requestId))).asStatusResult();
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "OptimizationService";
}
OptimizationService["__class"] = "ftdt.OptimizationService";
OptimizationService["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { OptimizationServiceErrorCollector } from 'ftdt/OptimizationServiceErrorCollector';


import { OptimizationServiceObserver } from 'ftdt/OptimizationServiceObserver';


import { RequestSuggestions } from 'ftdt/commands/RequestSuggestions';


import { DiscardRequest } from 'ftdt/commands/DiscardRequest';

