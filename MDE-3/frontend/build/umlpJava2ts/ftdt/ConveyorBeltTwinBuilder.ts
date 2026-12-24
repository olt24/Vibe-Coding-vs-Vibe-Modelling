/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';

export class ConveyorBeltTwinBuilder extends ConveyorBeltTwin {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: ConveyorBeltTwinBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <ConveyorBeltTwinBuilder><unknown>this;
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

    public forward(forward: boolean): ConveyorBeltTwinBuilder {
        this._forward = forward;
        return this.realBuilder;
    }

    checkForwardPresent(): boolean {
        if (this._forward == null){
            ConveyorBeltTwinErrorCollector.reportForwardInvalid(this);
        }
        return this._forward != null;
    }

    public conveyorRunning(conveyorRunning: boolean): ConveyorBeltTwinBuilder {
        this._conveyorRunning = conveyorRunning;
        return this.realBuilder;
    }

    checkConveyorRunningPresent(): boolean {
        if (this._conveyorRunning == null){
            ConveyorBeltTwinErrorCollector.reportConveyorRunningInvalid(this);
        }
        return this._conveyorRunning != null;
    }

    public machineName(machineName: string): ConveyorBeltTwinBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            ConveyorBeltTwinErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public state(state: MachineState): ConveyorBeltTwinBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            ConveyorBeltTwinErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public timestamp(timestamp: Date): ConveyorBeltTwinBuilder {
        this._timestamp = timestamp;
        return this.realBuilder;
    }

    checkTimestampPresent(): boolean {
        if (this._timestamp == null){
            ConveyorBeltTwinErrorCollector.reportTimestampInvalid(this);
        }
        return this._timestamp != null;
    }

    public async build(): Promise<(ConveyorBeltTwin | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addConveyorBeltTwin(this);
            }
            this.conveyorBeltTwinObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkForwardPresent() && this.checkForward()), (this.checkConveyorRunningPresent() && this.checkConveyorRunning())), (this.checkMachineNamePresent() && this.checkMachineName())), (this.checkStatePresent() && this.checkState())), (this.checkTimestampPresent() && this.checkTimestamp()));
    }
    public  __className: string = "ConveyorBeltTwin";
}
ConveyorBeltTwinBuilder["__class"] = "ftdt.ConveyorBeltTwinBuilder";
ConveyorBeltTwinBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { ConveyorBeltTwinErrorCollector } from 'ftdt/ConveyorBeltTwinErrorCollector';


import { MachineState } from 'ftdt/MachineState';


import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';

