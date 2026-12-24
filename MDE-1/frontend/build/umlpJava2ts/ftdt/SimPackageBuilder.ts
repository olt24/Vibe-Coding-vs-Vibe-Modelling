/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { SimPackage } from 'ftdt/SimPackage';

export class SimPackageBuilder extends SimPackage {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SimPackageBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SimPackageBuilder><unknown>this;
        this.gemId = gemId;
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

    public packageId(packageId: number): SimPackageBuilder {
        this._packageId = packageId;
        return this.realBuilder;
    }

    checkPackageIdPresent(): boolean {
        if (this._packageId == null){
            SimPackageErrorCollector.reportPackageIdInvalid(this);
        }
        return this._packageId != null;
    }

    public colour(colour: Colour): SimPackageBuilder {
        this._colour = colour;
        return this.realBuilder;
    }

    checkColourPresent(): boolean {
        if (this._colour == null){
            SimPackageErrorCollector.reportColourInvalid(this);
        }
        return this._colour != null;
    }

    public machineName(machineName: string): SimPackageBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            SimPackageErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public progressPercent(progressPercent: number): SimPackageBuilder {
        this._progressPercent = progressPercent;
        return this.realBuilder;
    }

    checkProgressPercentPresent(): boolean {
        if (this._progressPercent == null){
            SimPackageErrorCollector.reportProgressPercentInvalid(this);
        }
        return this._progressPercent != null;
    }

    public completed(completed: boolean): SimPackageBuilder {
        this._completed = completed;
        return this.realBuilder;
    }

    checkCompletedPresent(): boolean {
        if (this._completed == null){
            SimPackageErrorCollector.reportCompletedInvalid(this);
        }
        return this._completed != null;
    }

    public async build(): Promise<(SimPackage | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addSimPackage(this);
            }
            this.simPackageObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkPackageIdPresent() && this.checkPackageId()), (this.checkColourPresent() && this.checkColour())), (this.checkMachineNamePresent() && this.checkMachineName())), (this.checkProgressPercentPresent() && this.checkProgressPercent())), (this.checkCompletedPresent() && this.checkCompleted()));
    }
    public  __className: string = "SimPackage";
}
SimPackageBuilder["__class"] = "ftdt.SimPackageBuilder";
SimPackageBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SimPackageErrorCollector } from 'ftdt/SimPackageErrorCollector';


import { Colour } from 'ftdt/Colour';

