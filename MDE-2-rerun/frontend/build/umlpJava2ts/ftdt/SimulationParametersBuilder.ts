/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { SimulationParameters } from 'ftdt/SimulationParameters';

export class SimulationParametersBuilder extends SimulationParameters {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SimulationParametersBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SimulationParametersBuilder><unknown>this;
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

    public simulationDays(simulationDays: number): SimulationParametersBuilder {
        this._simulationDays = simulationDays;
        return this.realBuilder;
    }

    checkSimulationDaysPresent(): boolean {
        if (this._simulationDays == null){
            SimulationParametersErrorCollector.reportSimulationDaysInvalid(this);
        }
        return this._simulationDays != null;
    }

    public simulationHours(simulationHours: number): SimulationParametersBuilder {
        this._simulationHours = simulationHours;
        return this.realBuilder;
    }

    checkSimulationHoursPresent(): boolean {
        if (this._simulationHours == null){
            SimulationParametersErrorCollector.reportSimulationHoursInvalid(this);
        }
        return this._simulationHours != null;
    }

    public simulationMinutes(simulationMinutes: number): SimulationParametersBuilder {
        this._simulationMinutes = simulationMinutes;
        return this.realBuilder;
    }

    checkSimulationMinutesPresent(): boolean {
        if (this._simulationMinutes == null){
            SimulationParametersErrorCollector.reportSimulationMinutesInvalid(this);
        }
        return this._simulationMinutes != null;
    }

    public speedMultiplier(speedMultiplier: number): SimulationParametersBuilder {
        this._speedMultiplier = speedMultiplier;
        return this.realBuilder;
    }

    checkSpeedMultiplierPresent(): boolean {
        if (this._speedMultiplier == null){
            SimulationParametersErrorCollector.reportSpeedMultiplierInvalid(this);
        }
        return this._speedMultiplier != null;
    }

    public packageGenerationInterval(packageGenerationInterval: number): SimulationParametersBuilder {
        this._packageGenerationInterval = packageGenerationInterval;
        return this.realBuilder;
    }

    checkPackageGenerationIntervalPresent(): boolean {
        if (this._packageGenerationInterval == null){
            SimulationParametersErrorCollector.reportPackageGenerationIntervalInvalid(this);
        }
        return this._packageGenerationInterval != null;
    }

    public machinePowerMultipliers(machinePowerMultipliers: IUMLPList<number>): SimulationParametersBuilder {
        this._machinePowerMultipliers = <any>(new UMLPArrayList(machinePowerMultipliers));
        return this.realBuilder;
    }

    checkMachinePowerMultipliersPresent(): boolean {
        return true;
    }

    public async build(): Promise<(SimulationParameters | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await FtdtManager.addSimulationParameters(this);
            }
            this.simulationParametersObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkSimulationDaysPresent() && this.checkSimulationDays()), (this.checkSimulationHoursPresent() && this.checkSimulationHours())), (this.checkSimulationMinutesPresent() && this.checkSimulationMinutes())), (this.checkSpeedMultiplierPresent() && this.checkSpeedMultiplier())), (this.checkPackageGenerationIntervalPresent() && this.checkPackageGenerationInterval())), (this.checkMachinePowerMultipliersPresent() && this.checkMachinePowerMultipliers()));
    }
    public  __className: string = "SimulationParameters";
}
SimulationParametersBuilder["__class"] = "ftdt.SimulationParametersBuilder";
SimulationParametersBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { FtdtManager } from 'ftdt/FtdtManager';


import { SimulationParametersErrorCollector } from 'ftdt/SimulationParametersErrorCollector';

