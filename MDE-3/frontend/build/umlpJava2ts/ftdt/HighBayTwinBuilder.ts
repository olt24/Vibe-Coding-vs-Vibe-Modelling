/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { HighBayTwin } from 'ftdt/HighBayTwin';

export class HighBayTwinBuilder extends HighBayTwin {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: HighBayTwinBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <HighBayTwinBuilder><unknown>this;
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

    public cantileverForward(cantileverForward: boolean): HighBayTwinBuilder {
        this._cantileverForward = cantileverForward;
        return this.realBuilder;
    }

    checkCantileverForwardPresent(): boolean {
        if (this._cantileverForward == null){
            HighBayTwinErrorCollector.reportCantileverForwardInvalid(this);
        }
        return this._cantileverForward != null;
    }

    public cantileverBackward(cantileverBackward: boolean): HighBayTwinBuilder {
        this._cantileverBackward = cantileverBackward;
        return this.realBuilder;
    }

    checkCantileverBackwardPresent(): boolean {
        if (this._cantileverBackward == null){
            HighBayTwinErrorCollector.reportCantileverBackwardInvalid(this);
        }
        return this._cantileverBackward != null;
    }

    public cantileverUp(cantileverUp: boolean): HighBayTwinBuilder {
        this._cantileverUp = cantileverUp;
        return this.realBuilder;
    }

    checkCantileverUpPresent(): boolean {
        if (this._cantileverUp == null){
            HighBayTwinErrorCollector.reportCantileverUpInvalid(this);
        }
        return this._cantileverUp != null;
    }

    public cantileverDown(cantileverDown: boolean): HighBayTwinBuilder {
        this._cantileverDown = cantileverDown;
        return this.realBuilder;
    }

    checkCantileverDownPresent(): boolean {
        if (this._cantileverDown == null){
            HighBayTwinErrorCollector.reportCantileverDownInvalid(this);
        }
        return this._cantileverDown != null;
    }

    public conveyorForward(conveyorForward: boolean): HighBayTwinBuilder {
        this._conveyorForward = conveyorForward;
        return this.realBuilder;
    }

    checkConveyorForwardPresent(): boolean {
        if (this._conveyorForward == null){
            HighBayTwinErrorCollector.reportConveyorForwardInvalid(this);
        }
        return this._conveyorForward != null;
    }

    public conveyorBackward(conveyorBackward: boolean): HighBayTwinBuilder {
        this._conveyorBackward = conveyorBackward;
        return this.realBuilder;
    }

    checkConveyorBackwardPresent(): boolean {
        if (this._conveyorBackward == null){
            HighBayTwinErrorCollector.reportConveyorBackwardInvalid(this);
        }
        return this._conveyorBackward != null;
    }

    public horizontal(horizontal: number): HighBayTwinBuilder {
        this._horizontal = horizontal;
        return this.realBuilder;
    }

    checkHorizontalPresent(): boolean {
        if (this._horizontal == null){
            HighBayTwinErrorCollector.reportHorizontalInvalid(this);
        }
        return this._horizontal != null;
    }

    public height(height: number): HighBayTwinBuilder {
        this._height = height;
        return this.realBuilder;
    }

    checkHeightPresent(): boolean {
        if (this._height == null){
            HighBayTwinErrorCollector.reportHeightInvalid(this);
        }
        return this._height != null;
    }

    public machineName(machineName: string): HighBayTwinBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            HighBayTwinErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public state(state: MachineState): HighBayTwinBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            HighBayTwinErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public timestamp(timestamp: Date): HighBayTwinBuilder {
        this._timestamp = timestamp;
        return this.realBuilder;
    }

    checkTimestampPresent(): boolean {
        if (this._timestamp == null){
            HighBayTwinErrorCollector.reportTimestampInvalid(this);
        }
        return this._timestamp != null;
    }

    public async build(): Promise<(HighBayTwin | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addHighBayTwin(this);
            }
            this.highBayTwinObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkCantileverForwardPresent() && this.checkCantileverForward()), (this.checkCantileverBackwardPresent() && this.checkCantileverBackward())), (this.checkCantileverUpPresent() && this.checkCantileverUp())), (this.checkCantileverDownPresent() && this.checkCantileverDown())), (this.checkConveyorForwardPresent() && this.checkConveyorForward())), (this.checkConveyorBackwardPresent() && this.checkConveyorBackward())), (this.checkHorizontalPresent() && this.checkHorizontal())), (this.checkHeightPresent() && this.checkHeight())), (this.checkMachineNamePresent() && this.checkMachineName())), (this.checkStatePresent() && this.checkState())), (this.checkTimestampPresent() && this.checkTimestamp()));
    }
    public  __className: string = "HighBayTwin";
}
HighBayTwinBuilder["__class"] = "ftdt.HighBayTwinBuilder";
HighBayTwinBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { HighBayTwinErrorCollector } from 'ftdt/HighBayTwinErrorCollector';


import { MachineState } from 'ftdt/MachineState';


import { HighBayData } from 'ftdt/HighBayData';

