/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { SimVacuumGripper } from 'dtps/SimVacuumGripper';

export class SimVacuumGripperBuilder extends SimVacuumGripper {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SimVacuumGripperBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SimVacuumGripperBuilder><unknown>this;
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

    public itemGrabbed(itemGrabbed: boolean): SimVacuumGripperBuilder {
        this._itemGrabbed = itemGrabbed;
        return this.realBuilder;
    }

    checkItemGrabbedPresent(): boolean {
        if (this._itemGrabbed == null){
            SimVacuumGripperErrorCollector.reportItemGrabbedInvalid(this);
        }
        return this._itemGrabbed != null;
    }

    public name(name: string): SimVacuumGripperBuilder {
        this._name = name;
        return this.realBuilder;
    }

    checkNamePresent(): boolean {
        if (this._name == null){
            SimVacuumGripperErrorCollector.reportNameInvalid(this);
        }
        return this._name != null;
    }

    public currentState(currentState: SimMachineState): SimVacuumGripperBuilder {
        this._currentState = currentState;
        return this.realBuilder;
    }

    checkCurrentStatePresent(): boolean {
        if (this._currentState == null){
            SimVacuumGripperErrorCollector.reportCurrentStateInvalid(this);
        }
        return this._currentState != null;
    }

    public running(running: boolean): SimVacuumGripperBuilder {
        this._running = running;
        return this.realBuilder;
    }

    checkRunningPresent(): boolean {
        if (this._running == null){
            SimVacuumGripperErrorCollector.reportRunningInvalid(this);
        }
        return this._running != null;
    }

    public actionLog(actionLog: string): SimVacuumGripperBuilder {
        this._actionLog = actionLog;
        return this.realBuilder;
    }

    checkActionLogPresent(): boolean {
        if (this._actionLog == null){
            SimVacuumGripperErrorCollector.reportActionLogInvalid(this);
        }
        return this._actionLog != null;
    }

    checkConfigPresent(): boolean {
        const invalid: boolean = this._config == null || this._config.getGemId() === -1;
        if (invalid){
            SimVacuumGripperErrorCollector.reportConfigInvalid(this);
        }
        return !invalid;
    }

    public config(config: SimConfig): SimVacuumGripperBuilder {
        this._config = <any>(new Gem<SimConfig>(config));
        return this.realBuilder;
    }

    public configGem(config: Gem<SimConfig>): SimVacuumGripperBuilder {
        this._config = config;
        return this.realBuilder;
    }

    checkResultPresent(): boolean {
        const invalid: boolean = this._result == null || this._result.getGemId() === -1;
        return true;
    }

    public result(result: SimMachineResult): SimVacuumGripperBuilder {
        this._result = <any>(new Gem<SimMachineResult>(result));
        return this.realBuilder;
    }

    public resultGem(result: Gem<SimMachineResult>): SimVacuumGripperBuilder {
        this._result = result;
        return this.realBuilder;
    }

    public async build(): Promise<(SimVacuumGripper | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            {
                const needsBuild: boolean = this._config.getLoadingState() === LoadingState.LOADED && !(await this._config.get()).isBuildFinished();
                if (needsBuild){
                    const buildFailed: boolean = ((await (await this._config.get()).build()) == null);
                    if (buildFailed){
                        SimVacuumGripperErrorCollector.reportConfigInvalid(this);
                        return null;
                    }
                }
            };
            {
                const needsBuild: boolean = this._result.getLoadingState() === LoadingState.LOADED && !(await this._result.get()).isBuildFinished();
                if (needsBuild){
                    const buildFailed: boolean = ((await (await this._result.get()).build()) == null);
                    if (buildFailed){
                        SimVacuumGripperErrorCollector.reportResultInvalid(this);
                        return null;
                    }
                }
            };
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addSimVacuumGripper(this);
            }
            this.simVacuumGripperObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkItemGrabbedPresent() && this.checkItemGrabbed()), (this.checkNamePresent() && this.checkName())), (this.checkCurrentStatePresent() && this.checkCurrentState())), (this.checkRunningPresent() && this.checkRunning())), (this.checkActionLogPresent() && this.checkActionLog())), (this.checkConfigPresent() && this.checkConfig())), (this.checkResultPresent() && this.checkResult()));
    }
    public  __className: string = "SimVacuumGripper";
}
SimVacuumGripperBuilder["__class"] = "dtps.SimVacuumGripperBuilder";
SimVacuumGripperBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { SimVacuumGripperErrorCollector } from 'dtps/SimVacuumGripperErrorCollector';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

