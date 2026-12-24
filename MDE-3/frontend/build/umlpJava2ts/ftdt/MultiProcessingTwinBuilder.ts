/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';

export class MultiProcessingTwinBuilder extends MultiProcessingTwin {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: MultiProcessingTwinBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <MultiProcessingTwinBuilder><unknown>this;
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

    public gripperPosition(gripperPosition: GripperPosition): MultiProcessingTwinBuilder {
        this._gripperPosition = gripperPosition;
        return this.realBuilder;
    }

    checkGripperPositionPresent(): boolean {
        if (this._gripperPosition == null){
            MultiProcessingTwinErrorCollector.reportGripperPositionInvalid(this);
        }
        return this._gripperPosition != null;
    }

    public turntablePosVacuum(turntablePosVacuum: boolean): MultiProcessingTwinBuilder {
        this._turntablePosVacuum = turntablePosVacuum;
        return this.realBuilder;
    }

    checkTurntablePosVacuumPresent(): boolean {
        if (this._turntablePosVacuum == null){
            MultiProcessingTwinErrorCollector.reportTurntablePosVacuumInvalid(this);
        }
        return this._turntablePosVacuum != null;
    }

    public turntablePosBelt(turntablePosBelt: boolean): MultiProcessingTwinBuilder {
        this._turntablePosBelt = turntablePosBelt;
        return this.realBuilder;
    }

    checkTurntablePosBeltPresent(): boolean {
        if (this._turntablePosBelt == null){
            MultiProcessingTwinErrorCollector.reportTurntablePosBeltInvalid(this);
        }
        return this._turntablePosBelt != null;
    }

    public turntablePosSaw(turntablePosSaw: boolean): MultiProcessingTwinBuilder {
        this._turntablePosSaw = turntablePosSaw;
        return this.realBuilder;
    }

    checkTurntablePosSawPresent(): boolean {
        if (this._turntablePosSaw == null){
            MultiProcessingTwinErrorCollector.reportTurntablePosSawInvalid(this);
        }
        return this._turntablePosSaw != null;
    }

    public sensOven(sensOven: boolean): MultiProcessingTwinBuilder {
        this._sensOven = sensOven;
        return this.realBuilder;
    }

    checkSensOvenPresent(): boolean {
        if (this._sensOven == null){
            MultiProcessingTwinErrorCollector.reportSensOvenInvalid(this);
        }
        return this._sensOven != null;
    }

    public ovenLight(ovenLight: boolean): MultiProcessingTwinBuilder {
        this._ovenLight = ovenLight;
        return this.realBuilder;
    }

    checkOvenLightPresent(): boolean {
        if (this._ovenLight == null){
            MultiProcessingTwinErrorCollector.reportOvenLightInvalid(this);
        }
        return this._ovenLight != null;
    }

    public compressorOn(compressorOn: boolean): MultiProcessingTwinBuilder {
        this._compressorOn = compressorOn;
        return this.realBuilder;
    }

    checkCompressorOnPresent(): boolean {
        if (this._compressorOn == null){
            MultiProcessingTwinErrorCollector.reportCompressorOnInvalid(this);
        }
        return this._compressorOn != null;
    }

    public machineName(machineName: string): MultiProcessingTwinBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            MultiProcessingTwinErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public state(state: MachineState): MultiProcessingTwinBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            MultiProcessingTwinErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public timestamp(timestamp: Date): MultiProcessingTwinBuilder {
        this._timestamp = timestamp;
        return this.realBuilder;
    }

    checkTimestampPresent(): boolean {
        if (this._timestamp == null){
            MultiProcessingTwinErrorCollector.reportTimestampInvalid(this);
        }
        return this._timestamp != null;
    }

    public async build(): Promise<(MultiProcessingTwin | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addMultiProcessingTwin(this);
            }
            this.multiProcessingTwinObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkGripperPositionPresent() && this.checkGripperPosition()), (this.checkTurntablePosVacuumPresent() && this.checkTurntablePosVacuum())), (this.checkTurntablePosBeltPresent() && this.checkTurntablePosBelt())), (this.checkTurntablePosSawPresent() && this.checkTurntablePosSaw())), (this.checkSensOvenPresent() && this.checkSensOven())), (this.checkOvenLightPresent() && this.checkOvenLight())), (this.checkCompressorOnPresent() && this.checkCompressorOn())), (this.checkMachineNamePresent() && this.checkMachineName())), (this.checkStatePresent() && this.checkState())), (this.checkTimestampPresent() && this.checkTimestamp()));
    }
    public  __className: string = "MultiProcessingTwin";
}
MultiProcessingTwinBuilder["__class"] = "ftdt.MultiProcessingTwinBuilder";
MultiProcessingTwinBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { MultiProcessingTwinErrorCollector } from 'ftdt/MultiProcessingTwinErrorCollector';


import { MultiProcessingData } from 'ftdt/MultiProcessingData';


import { MachineState } from 'ftdt/MachineState';


import { GripperPosition } from 'ftdt/GripperPosition';

