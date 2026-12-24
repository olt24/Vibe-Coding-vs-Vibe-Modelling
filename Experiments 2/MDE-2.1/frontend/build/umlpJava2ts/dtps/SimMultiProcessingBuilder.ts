/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { SimMultiProcessing } from 'dtps/SimMultiProcessing';

export class SimMultiProcessingBuilder extends SimMultiProcessing {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SimMultiProcessingBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SimMultiProcessingBuilder><unknown>this;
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

    public ovenLight(ovenLight: boolean): SimMultiProcessingBuilder {
        this._ovenLight = ovenLight;
        return this.realBuilder;
    }

    checkOvenLightPresent(): boolean {
        if (this._ovenLight == null){
            SimMultiProcessingErrorCollector.reportOvenLightInvalid(this);
        }
        return this._ovenLight != null;
    }

    public itemInOven(itemInOven: boolean): SimMultiProcessingBuilder {
        this._itemInOven = itemInOven;
        return this.realBuilder;
    }

    checkItemInOvenPresent(): boolean {
        if (this._itemInOven == null){
            SimMultiProcessingErrorCollector.reportItemInOvenInvalid(this);
        }
        return this._itemInOven != null;
    }

    public sawRunning(sawRunning: boolean): SimMultiProcessingBuilder {
        this._sawRunning = sawRunning;
        return this.realBuilder;
    }

    checkSawRunningPresent(): boolean {
        if (this._sawRunning == null){
            SimMultiProcessingErrorCollector.reportSawRunningInvalid(this);
        }
        return this._sawRunning != null;
    }

    public turntablePosition(turntablePosition: SimTurntablePosition): SimMultiProcessingBuilder {
        this._turntablePosition = turntablePosition;
        return this.realBuilder;
    }

    checkTurntablePositionPresent(): boolean {
        if (this._turntablePosition == null){
            SimMultiProcessingErrorCollector.reportTurntablePositionInvalid(this);
        }
        return this._turntablePosition != null;
    }

    public name(name: string): SimMultiProcessingBuilder {
        this._name = name;
        return this.realBuilder;
    }

    checkNamePresent(): boolean {
        if (this._name == null){
            SimMultiProcessingErrorCollector.reportNameInvalid(this);
        }
        return this._name != null;
    }

    public currentState(currentState: SimMachineState): SimMultiProcessingBuilder {
        this._currentState = currentState;
        return this.realBuilder;
    }

    checkCurrentStatePresent(): boolean {
        if (this._currentState == null){
            SimMultiProcessingErrorCollector.reportCurrentStateInvalid(this);
        }
        return this._currentState != null;
    }

    public running(running: boolean): SimMultiProcessingBuilder {
        this._running = running;
        return this.realBuilder;
    }

    checkRunningPresent(): boolean {
        if (this._running == null){
            SimMultiProcessingErrorCollector.reportRunningInvalid(this);
        }
        return this._running != null;
    }

    public actionLog(actionLog: string): SimMultiProcessingBuilder {
        this._actionLog = actionLog;
        return this.realBuilder;
    }

    checkActionLogPresent(): boolean {
        if (this._actionLog == null){
            SimMultiProcessingErrorCollector.reportActionLogInvalid(this);
        }
        return this._actionLog != null;
    }

    checkConfigPresent(): boolean {
        const invalid: boolean = this._config == null || this._config.getGemId() === -1;
        if (invalid){
            SimMultiProcessingErrorCollector.reportConfigInvalid(this);
        }
        return !invalid;
    }

    public config(config: SimConfig): SimMultiProcessingBuilder {
        this._config = <any>(new Gem<SimConfig>(config));
        return this.realBuilder;
    }

    public configGem(config: Gem<SimConfig>): SimMultiProcessingBuilder {
        this._config = config;
        return this.realBuilder;
    }

    checkResultPresent(): boolean {
        const invalid: boolean = this._result == null || this._result.getGemId() === -1;
        return true;
    }

    public result(result: SimMachineResult): SimMultiProcessingBuilder {
        this._result = <any>(new Gem<SimMachineResult>(result));
        return this.realBuilder;
    }

    public resultGem(result: Gem<SimMachineResult>): SimMultiProcessingBuilder {
        this._result = result;
        return this.realBuilder;
    }

    public async build(): Promise<(SimMultiProcessing | null)> {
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
                        SimMultiProcessingErrorCollector.reportConfigInvalid(this);
                        return null;
                    }
                }
            };
            {
                const needsBuild: boolean = this._result.getLoadingState() === LoadingState.LOADED && !(await this._result.get()).isBuildFinished();
                if (needsBuild){
                    const buildFailed: boolean = ((await (await this._result.get()).build()) == null);
                    if (buildFailed){
                        SimMultiProcessingErrorCollector.reportResultInvalid(this);
                        return null;
                    }
                }
            };
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addSimMultiProcessing(this);
            }
            this.simMultiProcessingObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkOvenLightPresent() && this.checkOvenLight()), (this.checkItemInOvenPresent() && this.checkItemInOven())), (this.checkSawRunningPresent() && this.checkSawRunning())), (this.checkTurntablePositionPresent() && this.checkTurntablePosition())), (this.checkNamePresent() && this.checkName())), (this.checkCurrentStatePresent() && this.checkCurrentState())), (this.checkRunningPresent() && this.checkRunning())), (this.checkActionLogPresent() && this.checkActionLog())), (this.checkConfigPresent() && this.checkConfig())), (this.checkResultPresent() && this.checkResult()));
    }
    public  __className: string = "SimMultiProcessing";
}
SimMultiProcessingBuilder["__class"] = "dtps.SimMultiProcessingBuilder";
SimMultiProcessingBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { SimMultiProcessingErrorCollector } from 'dtps/SimMultiProcessingErrorCollector';


import { SimTurntablePosition } from 'dtps/SimTurntablePosition';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

