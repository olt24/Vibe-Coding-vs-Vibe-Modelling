/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { SimSortingLine } from 'dtps/SimSortingLine';

export class SimSortingLineBuilder extends SimSortingLine {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SimSortingLineBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SimSortingLineBuilder><unknown>this;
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

    public name(name: string): SimSortingLineBuilder {
        this._name = name;
        return this.realBuilder;
    }

    checkNamePresent(): boolean {
        if (this._name == null){
            SimSortingLineErrorCollector.reportNameInvalid(this);
        }
        return this._name != null;
    }

    public currentState(currentState: SimMachineState): SimSortingLineBuilder {
        this._currentState = currentState;
        return this.realBuilder;
    }

    checkCurrentStatePresent(): boolean {
        if (this._currentState == null){
            SimSortingLineErrorCollector.reportCurrentStateInvalid(this);
        }
        return this._currentState != null;
    }

    public running(running: boolean): SimSortingLineBuilder {
        this._running = running;
        return this.realBuilder;
    }

    checkRunningPresent(): boolean {
        if (this._running == null){
            SimSortingLineErrorCollector.reportRunningInvalid(this);
        }
        return this._running != null;
    }

    public actionLog(actionLog: string): SimSortingLineBuilder {
        this._actionLog = actionLog;
        return this.realBuilder;
    }

    checkActionLogPresent(): boolean {
        if (this._actionLog == null){
            SimSortingLineErrorCollector.reportActionLogInvalid(this);
        }
        return this._actionLog != null;
    }

    checkConfigPresent(): boolean {
        const invalid: boolean = this._config == null || this._config.getGemId() === -1;
        if (invalid){
            SimSortingLineErrorCollector.reportConfigInvalid(this);
        }
        return !invalid;
    }

    public config(config: SimConfig): SimSortingLineBuilder {
        this._config = <any>(new Gem<SimConfig>(config));
        return this.realBuilder;
    }

    public configGem(config: Gem<SimConfig>): SimSortingLineBuilder {
        this._config = config;
        return this.realBuilder;
    }

    checkResultPresent(): boolean {
        const invalid: boolean = this._result == null || this._result.getGemId() === -1;
        return true;
    }

    public result(result: SimMachineResult): SimSortingLineBuilder {
        this._result = <any>(new Gem<SimMachineResult>(result));
        return this.realBuilder;
    }

    public resultGem(result: Gem<SimMachineResult>): SimSortingLineBuilder {
        this._result = result;
        return this.realBuilder;
    }

    public async build(): Promise<(SimSortingLine | null)> {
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
                        SimSortingLineErrorCollector.reportConfigInvalid(this);
                        return null;
                    }
                }
            };
            {
                const needsBuild: boolean = this._result.getLoadingState() === LoadingState.LOADED && !(await this._result.get()).isBuildFinished();
                if (needsBuild){
                    const buildFailed: boolean = ((await (await this._result.get()).build()) == null);
                    if (buildFailed){
                        SimSortingLineErrorCollector.reportResultInvalid(this);
                        return null;
                    }
                }
            };
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addSimSortingLine(this);
            }
            this.simSortingLineObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkNamePresent() && this.checkName()), (this.checkCurrentStatePresent() && this.checkCurrentState())), (this.checkRunningPresent() && this.checkRunning())), (this.checkActionLogPresent() && this.checkActionLog())), (this.checkConfigPresent() && this.checkConfig())), (this.checkResultPresent() && this.checkResult()));
    }
    public  __className: string = "SimSortingLine";
}
SimSortingLineBuilder["__class"] = "dtps.SimSortingLineBuilder";
SimSortingLineBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { SimSortingLineErrorCollector } from 'dtps/SimSortingLineErrorCollector';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

