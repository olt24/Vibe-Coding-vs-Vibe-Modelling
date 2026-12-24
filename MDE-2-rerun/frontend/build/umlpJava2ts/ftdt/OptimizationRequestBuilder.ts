/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { OptimizationRequest } from 'ftdt/OptimizationRequest';

export class OptimizationRequestBuilder extends OptimizationRequest {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: OptimizationRequestBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <OptimizationRequestBuilder><unknown>this;
        this.gemId = gemId;
        this._suggestions = FtdtManager.createOptimizationRequest_SuggestionsBuilder(gemId, <any>(new UMLPArrayList()));
    }

    public isBuildFinished(): boolean {
        return this.buildFinished;
    }

    public setBuildFinished(buildFinished: boolean) {
        this.buildFinished = buildFinished;
    }

    public isINTERNAL_deser_mode(): boolean {
        return this.INTERNAL_deser_mode;
    }

    public setINTERNAL_deser_mode(INTERNAL_deser_mode: boolean) {
        this.INTERNAL_deser_mode = INTERNAL_deser_mode;
    }

    public runId(runId: number): OptimizationRequestBuilder {
        this._runId = runId;
        return this.realBuilder;
    }

    checkRunIdPresent(): boolean {
        if (this._runId == null){
            OptimizationRequestErrorCollector.reportRunIdInvalid(this);
        }
        return this._runId != null;
    }

    public fixG(fixG: boolean): OptimizationRequestBuilder {
        this._fixG = fixG;
        return this.realBuilder;
    }

    checkFixGPresent(): boolean {
        if (this._fixG == null){
            OptimizationRequestErrorCollector.reportFixGInvalid(this);
        }
        return this._fixG != null;
    }

    public fixMSortingLine01(fixMSortingLine01: boolean): OptimizationRequestBuilder {
        this._fixMSortingLine01 = fixMSortingLine01;
        return this.realBuilder;
    }

    checkFixMSortingLine01Present(): boolean {
        if (this._fixMSortingLine01 == null){
            OptimizationRequestErrorCollector.reportFixMSortingLine01Invalid(this);
        }
        return this._fixMSortingLine01 != null;
    }

    public fixMVacuumGripper02(fixMVacuumGripper02: boolean): OptimizationRequestBuilder {
        this._fixMVacuumGripper02 = fixMVacuumGripper02;
        return this.realBuilder;
    }

    checkFixMVacuumGripper02Present(): boolean {
        if (this._fixMVacuumGripper02 == null){
            OptimizationRequestErrorCollector.reportFixMVacuumGripper02Invalid(this);
        }
        return this._fixMVacuumGripper02 != null;
    }

    public fixMConveyorBelt01(fixMConveyorBelt01: boolean): OptimizationRequestBuilder {
        this._fixMConveyorBelt01 = fixMConveyorBelt01;
        return this.realBuilder;
    }

    checkFixMConveyorBelt01Present(): boolean {
        if (this._fixMConveyorBelt01 == null){
            OptimizationRequestErrorCollector.reportFixMConveyorBelt01Invalid(this);
        }
        return this._fixMConveyorBelt01 != null;
    }

    public fixMVacuumGripper01(fixMVacuumGripper01: boolean): OptimizationRequestBuilder {
        this._fixMVacuumGripper01 = fixMVacuumGripper01;
        return this.realBuilder;
    }

    checkFixMVacuumGripper01Present(): boolean {
        if (this._fixMVacuumGripper01 == null){
            OptimizationRequestErrorCollector.reportFixMVacuumGripper01Invalid(this);
        }
        return this._fixMVacuumGripper01 != null;
    }

    public fixMMultiProcessing01(fixMMultiProcessing01: boolean): OptimizationRequestBuilder {
        this._fixMMultiProcessing01 = fixMMultiProcessing01;
        return this.realBuilder;
    }

    checkFixMMultiProcessing01Present(): boolean {
        if (this._fixMMultiProcessing01 == null){
            OptimizationRequestErrorCollector.reportFixMMultiProcessing01Invalid(this);
        }
        return this._fixMMultiProcessing01 != null;
    }

    public fixMHighBay01(fixMHighBay01: boolean): OptimizationRequestBuilder {
        this._fixMHighBay01 = fixMHighBay01;
        return this.realBuilder;
    }

    checkFixMHighBay01Present(): boolean {
        if (this._fixMHighBay01 == null){
            OptimizationRequestErrorCollector.reportFixMHighBay01Invalid(this);
        }
        return this._fixMHighBay01 != null;
    }

    checkSuggestionsPresent(): boolean {
        const invalid: boolean = this._suggestions == null || this._suggestions.isEmpty();
        return true;
    }

    public async suggestionsAdd(o: Suggestion): Promise<OptimizationRequestBuilder> {
        await this._suggestions.add(o);
        return this.realBuilder;
    }

    public async suggestionsGemListIds(ids: IUMLPList<number>): Promise<OptimizationRequestBuilder> {
        await this._suggestions._internal_add(this._suggestions.size(), ids);
        return this.realBuilder;
    }

    public async suggestions(o: Array<Suggestion>): Promise<OptimizationRequestBuilder> {
        this._suggestions.clear();
        await this._suggestions.addAll(o);
        return this.realBuilder;
    }

    public async build(): Promise<(OptimizationRequest | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            await this._suggestions.build();
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addOptimizationRequest(this);
            }
            this.optimizationRequestObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkRunIdPresent() && this.checkRunId()), (this.checkFixGPresent() && this.checkFixG())), (this.checkFixMSortingLine01Present() && this.checkFixMSortingLine01())), (this.checkFixMVacuumGripper02Present() && this.checkFixMVacuumGripper02())), (this.checkFixMConveyorBelt01Present() && this.checkFixMConveyorBelt01())), (this.checkFixMVacuumGripper01Present() && this.checkFixMVacuumGripper01())), (this.checkFixMMultiProcessing01Present() && this.checkFixMMultiProcessing01())), (this.checkFixMHighBay01Present() && this.checkFixMHighBay01())), (this.checkSuggestionsPresent() && this.checkSuggestions())), (this.checkSuggestionsPresent() && this.checkSuggestions()));
    }
    public  __className: string = "OptimizationRequest";
}
OptimizationRequestBuilder["__class"] = "ftdt.OptimizationRequestBuilder";
OptimizationRequestBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { OptimizationRequestErrorCollector } from 'ftdt/OptimizationRequestErrorCollector';


import { FtdtManager } from 'ftdt/FtdtManager';


import { Suggestion } from 'ftdt/Suggestion';

