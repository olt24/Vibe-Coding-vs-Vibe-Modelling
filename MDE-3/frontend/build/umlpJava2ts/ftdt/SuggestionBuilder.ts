/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Suggestion } from 'ftdt/Suggestion';

export class SuggestionBuilder extends Suggestion {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SuggestionBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SuggestionBuilder><unknown>this;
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

    public goal(goal: Goal): SuggestionBuilder {
        this._goal = goal;
        return this.realBuilder;
    }

    checkGoalPresent(): boolean {
        if (this._goal == null){
            SuggestionErrorCollector.reportGoalInvalid(this);
        }
        return this._goal != null;
    }

    public simulationDays(simulationDays: number): SuggestionBuilder {
        this._simulationDays = simulationDays;
        return this.realBuilder;
    }

    checkSimulationDaysPresent(): boolean {
        if (this._simulationDays == null){
            SuggestionErrorCollector.reportSimulationDaysInvalid(this);
        }
        return this._simulationDays != null;
    }

    public simulationHours(simulationHours: number): SuggestionBuilder {
        this._simulationHours = simulationHours;
        return this.realBuilder;
    }

    checkSimulationHoursPresent(): boolean {
        if (this._simulationHours == null){
            SuggestionErrorCollector.reportSimulationHoursInvalid(this);
        }
        return this._simulationHours != null;
    }

    public simulationMinutes(simulationMinutes: number): SuggestionBuilder {
        this._simulationMinutes = simulationMinutes;
        return this.realBuilder;
    }

    checkSimulationMinutesPresent(): boolean {
        if (this._simulationMinutes == null){
            SuggestionErrorCollector.reportSimulationMinutesInvalid(this);
        }
        return this._simulationMinutes != null;
    }

    public speedMultiplier(speedMultiplier: number): SuggestionBuilder {
        this._speedMultiplier = speedMultiplier;
        return this.realBuilder;
    }

    checkSpeedMultiplierPresent(): boolean {
        if (this._speedMultiplier == null){
            SuggestionErrorCollector.reportSpeedMultiplierInvalid(this);
        }
        return this._speedMultiplier != null;
    }

    public packageGenerationInterval(packageGenerationInterval: number): SuggestionBuilder {
        this._packageGenerationInterval = packageGenerationInterval;
        return this.realBuilder;
    }

    checkPackageGenerationIntervalPresent(): boolean {
        if (this._packageGenerationInterval == null){
            SuggestionErrorCollector.reportPackageGenerationIntervalInvalid(this);
        }
        return this._packageGenerationInterval != null;
    }

    public machinePowerMultipliers(machinePowerMultipliers: IUMLPList<number>): SuggestionBuilder {
        this._machinePowerMultipliers = <any>(new UMLPArrayList(machinePowerMultipliers));
        return this.realBuilder;
    }

    checkMachinePowerMultipliersPresent(): boolean {
        return true;
    }

    public requestId(requestId: number): SuggestionBuilder {
        this._requestId = requestId;
        return this.realBuilder;
    }

    checkRequestIdPresent(): boolean {
        if (this._requestId == null){
            SuggestionErrorCollector.reportRequestIdInvalid(this);
        }
        return this._requestId != null;
    }

    public async build(): Promise<(Suggestion | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addSuggestion(this);
            }
            this.suggestionObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkGoalPresent() && this.checkGoal()), (this.checkSimulationDaysPresent() && this.checkSimulationDays())), (this.checkSimulationHoursPresent() && this.checkSimulationHours())), (this.checkSimulationMinutesPresent() && this.checkSimulationMinutes())), (this.checkSpeedMultiplierPresent() && this.checkSpeedMultiplier())), (this.checkPackageGenerationIntervalPresent() && this.checkPackageGenerationInterval())), (this.checkMachinePowerMultipliersPresent() && this.checkMachinePowerMultipliers())), (this.checkRequestIdPresent() && this.checkRequestId()));
    }
    public  __className: string = "Suggestion";
}
SuggestionBuilder["__class"] = "ftdt.SuggestionBuilder";
SuggestionBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SuggestionErrorCollector } from 'ftdt/SuggestionErrorCollector';


import { Goal } from 'ftdt/Goal';

