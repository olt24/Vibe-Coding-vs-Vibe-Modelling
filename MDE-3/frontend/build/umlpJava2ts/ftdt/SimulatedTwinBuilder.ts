/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { SimulatedTwin } from 'ftdt/SimulatedTwin';

export class SimulatedTwinBuilder extends SimulatedTwin {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SimulatedTwinBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SimulatedTwinBuilder><unknown>this;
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

    public machineName(machineName: string): SimulatedTwinBuilder {
        this._machineName = machineName;
        return this.realBuilder;
    }

    checkMachineNamePresent(): boolean {
        if (this._machineName == null){
            SimulatedTwinErrorCollector.reportMachineNameInvalid(this);
        }
        return this._machineName != null;
    }

    public state(state: MachineState): SimulatedTwinBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            SimulatedTwinErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public stateName(stateName: string): SimulatedTwinBuilder {
        this._stateName = stateName;
        return this.realBuilder;
    }

    checkStateNamePresent(): boolean {
        if (this._stateName == null){
            SimulatedTwinErrorCollector.reportStateNameInvalid(this);
        }
        return this._stateName != null;
    }

    public heatLevel(heatLevel: number): SimulatedTwinBuilder {
        this._heatLevel = heatLevel;
        return this.realBuilder;
    }

    checkHeatLevelPresent(): boolean {
        if (this._heatLevel == null){
            SimulatedTwinErrorCollector.reportHeatLevelInvalid(this);
        }
        return this._heatLevel != null;
    }

    public overloadPercent(overloadPercent: number): SimulatedTwinBuilder {
        this._overloadPercent = overloadPercent;
        return this.realBuilder;
    }

    checkOverloadPercentPresent(): boolean {
        if (this._overloadPercent == null){
            SimulatedTwinErrorCollector.reportOverloadPercentInvalid(this);
        }
        return this._overloadPercent != null;
    }

    public overheatingCounter(overheatingCounter: number): SimulatedTwinBuilder {
        this._overheatingCounter = overheatingCounter;
        return this.realBuilder;
    }

    checkOverheatingCounterPresent(): boolean {
        if (this._overheatingCounter == null){
            SimulatedTwinErrorCollector.reportOverheatingCounterInvalid(this);
        }
        return this._overheatingCounter != null;
    }

    public async build(): Promise<(SimulatedTwin | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addSimulatedTwin(this);
            }
            this.simulatedTwinObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkMachineNamePresent() && this.checkMachineName()), (this.checkStatePresent() && this.checkState())), (this.checkStateNamePresent() && this.checkStateName())), (this.checkHeatLevelPresent() && this.checkHeatLevel())), (this.checkOverloadPercentPresent() && this.checkOverloadPercent())), (this.checkOverheatingCounterPresent() && this.checkOverheatingCounter()));
    }
    public  __className: string = "SimulatedTwin";
}
SimulatedTwinBuilder["__class"] = "ftdt.SimulatedTwinBuilder";
SimulatedTwinBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SimulatedTwinErrorCollector } from 'ftdt/SimulatedTwinErrorCollector';


import { MachineState } from 'ftdt/MachineState';

