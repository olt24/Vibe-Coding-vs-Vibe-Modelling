/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';

export class MultiProcessingSnapshotBuilder extends MultiProcessingSnapshot {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: MultiProcessingSnapshotBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <MultiProcessingSnapshotBuilder><unknown>this;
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

    public gripperPosition(gripperPosition: GripperPosition): MultiProcessingSnapshotBuilder {
        this._gripperPosition = gripperPosition;
        return this.realBuilder;
    }

    checkGripperPositionPresent(): boolean {
        if (this._gripperPosition == null){
            MultiProcessingSnapshotErrorCollector.reportGripperPositionInvalid(this);
        }
        return this._gripperPosition != null;
    }

    public turntablePosVacuum(turntablePosVacuum: boolean): MultiProcessingSnapshotBuilder {
        this._turntablePosVacuum = turntablePosVacuum;
        return this.realBuilder;
    }

    checkTurntablePosVacuumPresent(): boolean {
        if (this._turntablePosVacuum == null){
            MultiProcessingSnapshotErrorCollector.reportTurntablePosVacuumInvalid(this);
        }
        return this._turntablePosVacuum != null;
    }

    public turntablePosBelt(turntablePosBelt: boolean): MultiProcessingSnapshotBuilder {
        this._turntablePosBelt = turntablePosBelt;
        return this.realBuilder;
    }

    checkTurntablePosBeltPresent(): boolean {
        if (this._turntablePosBelt == null){
            MultiProcessingSnapshotErrorCollector.reportTurntablePosBeltInvalid(this);
        }
        return this._turntablePosBelt != null;
    }

    public turntablePosSaw(turntablePosSaw: boolean): MultiProcessingSnapshotBuilder {
        this._turntablePosSaw = turntablePosSaw;
        return this.realBuilder;
    }

    checkTurntablePosSawPresent(): boolean {
        if (this._turntablePosSaw == null){
            MultiProcessingSnapshotErrorCollector.reportTurntablePosSawInvalid(this);
        }
        return this._turntablePosSaw != null;
    }

    public sensOven(sensOven: boolean): MultiProcessingSnapshotBuilder {
        this._sensOven = sensOven;
        return this.realBuilder;
    }

    checkSensOvenPresent(): boolean {
        if (this._sensOven == null){
            MultiProcessingSnapshotErrorCollector.reportSensOvenInvalid(this);
        }
        return this._sensOven != null;
    }

    public ovenLight(ovenLight: boolean): MultiProcessingSnapshotBuilder {
        this._ovenLight = ovenLight;
        return this.realBuilder;
    }

    checkOvenLightPresent(): boolean {
        if (this._ovenLight == null){
            MultiProcessingSnapshotErrorCollector.reportOvenLightInvalid(this);
        }
        return this._ovenLight != null;
    }

    public compressorOn(compressorOn: boolean): MultiProcessingSnapshotBuilder {
        this._compressorOn = compressorOn;
        return this.realBuilder;
    }

    checkCompressorOnPresent(): boolean {
        if (this._compressorOn == null){
            MultiProcessingSnapshotErrorCollector.reportCompressorOnInvalid(this);
        }
        return this._compressorOn != null;
    }

    public machineName(machineName: string): MultiProcessingSnapshotBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            MultiProcessingSnapshotErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public state(state: MachineState): MultiProcessingSnapshotBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            MultiProcessingSnapshotErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public timestamp(timestamp: Date): MultiProcessingSnapshotBuilder {
        this._timestamp = timestamp;
        return this.realBuilder;
    }

    checkTimestampPresent(): boolean {
        if (this._timestamp == null){
            MultiProcessingSnapshotErrorCollector.reportTimestampInvalid(this);
        }
        return this._timestamp != null;
    }

    public async build(): Promise<(MultiProcessingSnapshot | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addMultiProcessingSnapshot(this);
            }
            this.multiProcessingSnapshotObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkGripperPositionPresent() && this.checkGripperPosition()), (this.checkTurntablePosVacuumPresent() && this.checkTurntablePosVacuum())), (this.checkTurntablePosBeltPresent() && this.checkTurntablePosBelt())), (this.checkTurntablePosSawPresent() && this.checkTurntablePosSaw())), (this.checkSensOvenPresent() && this.checkSensOven())), (this.checkOvenLightPresent() && this.checkOvenLight())), (this.checkCompressorOnPresent() && this.checkCompressorOn())), (this.checkMachineNamePresent() && this.checkMachineName())), (this.checkStatePresent() && this.checkState())), (this.checkTimestampPresent() && this.checkTimestamp()));
    }
    public  __className: string = "MultiProcessingSnapshot";
}
MultiProcessingSnapshotBuilder["__class"] = "ftdt.MultiProcessingSnapshotBuilder";
MultiProcessingSnapshotBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { MultiProcessingSnapshotErrorCollector } from 'ftdt/MultiProcessingSnapshotErrorCollector';


import { MultiProcessingData } from 'ftdt/MultiProcessingData';


import { MachineState } from 'ftdt/MachineState';


import { GripperPosition } from 'ftdt/GripperPosition';

