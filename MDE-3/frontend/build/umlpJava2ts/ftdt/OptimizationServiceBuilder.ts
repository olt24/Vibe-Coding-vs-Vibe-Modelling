/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { OptimizationService } from 'ftdt/OptimizationService';

export class OptimizationServiceBuilder extends OptimizationService {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: OptimizationServiceBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <OptimizationServiceBuilder><unknown>this;
        this.gemId = gemId;
        this.lastRequestId(0);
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

    public lastRequestId(lastRequestId: number): OptimizationServiceBuilder {
        this._lastRequestId = lastRequestId;
        return this.realBuilder;
    }

    checkLastRequestIdPresent(): boolean {
        if (this._lastRequestId == null){
            OptimizationServiceErrorCollector.reportLastRequestIdInvalid(this);
        }
        return this._lastRequestId != null;
    }

    public async build(): Promise<(OptimizationService | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
            }
            this.optimizationServiceObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return (this.checkLastRequestIdPresent() && this.checkLastRequestId());
    }
    public  __className: string = "OptimizationService";
}
OptimizationServiceBuilder["__class"] = "ftdt.OptimizationServiceBuilder";
OptimizationServiceBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { OptimizationServiceErrorCollector } from 'ftdt/OptimizationServiceErrorCollector';

