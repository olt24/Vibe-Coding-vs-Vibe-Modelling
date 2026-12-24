/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Simulation } from 'dtps/Simulation';

export class SimulationBuilder extends Simulation {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: SimulationBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <SimulationBuilder><unknown>this;
        this.gemId = gemId;
        this._slots = DtpsManager.createSimulation_SlotsBuilder(gemId, <any>(new UMLPArrayList()));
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

    public simulationId(simulationId: string): SimulationBuilder {
        this._simulationId = simulationId;
        return this.realBuilder;
    }

    checkSimulationIdPresent(): boolean {
        if (this._simulationId == null){
            SimulationErrorCollector.reportSimulationIdInvalid(this);
        }
        return this._simulationId != null;
    }

    public name(name: string): SimulationBuilder {
        this._name = name;
        return this.realBuilder;
    }

    checkNamePresent(): boolean {
        if (this._name == null){
            SimulationErrorCollector.reportNameInvalid(this);
        }
        return this._name != null;
    }

    public state(state: SimulationState): SimulationBuilder {
        this._state = state;
        return this.realBuilder;
    }

    checkStatePresent(): boolean {
        if (this._state == null){
            SimulationErrorCollector.reportStateInvalid(this);
        }
        return this._state != null;
    }

    public failureReason(failureReason: string): SimulationBuilder {
        this._failureReason = failureReason;
        return this.realBuilder;
    }

    checkFailureReasonPresent(): boolean {
        if (this._failureReason == null){
            SimulationErrorCollector.reportFailureReasonInvalid(this);
        }
        return this._failureReason != null;
    }

    public fullSimulation(fullSimulation: boolean): SimulationBuilder {
        this._fullSimulation = fullSimulation;
        return this.realBuilder;
    }

    checkFullSimulationPresent(): boolean {
        if (this._fullSimulation == null){
            SimulationErrorCollector.reportFullSimulationInvalid(this);
        }
        return this._fullSimulation != null;
    }

    public machineKeys(machineKeys: string): SimulationBuilder {
        this._machineKeys = machineKeys;
        return this.realBuilder;
    }

    checkMachineKeysPresent(): boolean {
        if (this._machineKeys == null){
            SimulationErrorCollector.reportMachineKeysInvalid(this);
        }
        return this._machineKeys != null;
    }

    public startTime(startTime: string): SimulationBuilder {
        this._startTime = startTime;
        return this.realBuilder;
    }

    checkStartTimePresent(): boolean {
        if (this._startTime == null){
            SimulationErrorCollector.reportStartTimeInvalid(this);
        }
        return this._startTime != null;
    }

    public duration(duration: number): SimulationBuilder {
        this._duration = duration;
        return this.realBuilder;
    }

    checkDurationPresent(): boolean {
        if (this._duration == null){
            SimulationErrorCollector.reportDurationInvalid(this);
        }
        return this._duration != null;
    }

    public totalConsumption(totalConsumption: number): SimulationBuilder {
        this._totalConsumption = totalConsumption;
        return this.realBuilder;
    }

    checkTotalConsumptionPresent(): boolean {
        if (this._totalConsumption == null){
            SimulationErrorCollector.reportTotalConsumptionInvalid(this);
        }
        return this._totalConsumption != null;
    }

    public avgConsumption(avgConsumption: number): SimulationBuilder {
        this._avgConsumption = avgConsumption;
        return this.realBuilder;
    }

    checkAvgConsumptionPresent(): boolean {
        if (this._avgConsumption == null){
            SimulationErrorCollector.reportAvgConsumptionInvalid(this);
        }
        return this._avgConsumption != null;
    }

    public countMachines(countMachines: number): SimulationBuilder {
        this._countMachines = countMachines;
        return this.realBuilder;
    }

    checkCountMachinesPresent(): boolean {
        if (this._countMachines == null){
            SimulationErrorCollector.reportCountMachinesInvalid(this);
        }
        return this._countMachines != null;
    }

    checkConfigPresent(): boolean {
        const invalid: boolean = this._config == null || this._config.getGemId() === -1;
        if (invalid){
            SimulationErrorCollector.reportConfigInvalid(this);
        }
        return !invalid;
    }

    public config(config: SimConfig): SimulationBuilder {
        this._config = <any>(new Gem<SimConfig>(config));
        return this.realBuilder;
    }

    public configGem(config: Gem<SimConfig>): SimulationBuilder {
        this._config = config;
        return this.realBuilder;
    }

    checkSlotsPresent(): boolean {
        const invalid: boolean = this._slots == null || this._slots.isEmpty();
        return true;
    }

    public async slotsAdd(o: SimMachine): Promise<SimulationBuilder> {
        await this._slots.add(o);
        return this.realBuilder;
    }

    public async slotsGemListIds(ids: IUMLPList<number>): Promise<SimulationBuilder> {
        await this._slots._internal_add(this._slots.size(), ids);
        return this.realBuilder;
    }

    public async slots(o: Array<SimMachine>): Promise<SimulationBuilder> {
        this._slots.clear();
        await this._slots.addAll(o);
        return this.realBuilder;
    }

    public async build(): Promise<(Simulation | null)> {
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
                        SimulationErrorCollector.reportConfigInvalid(this);
                        return null;
                    }
                }
            };
            await this._slots.build();
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addSimulation(this);
            }
            this.simulationObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkSimulationIdPresent() && this.checkSimulationId()), (this.checkNamePresent() && this.checkName())), (this.checkStatePresent() && this.checkState())), (this.checkFailureReasonPresent() && this.checkFailureReason())), (this.checkFullSimulationPresent() && this.checkFullSimulation())), (this.checkMachineKeysPresent() && this.checkMachineKeys())), (this.checkStartTimePresent() && this.checkStartTime())), (this.checkDurationPresent() && this.checkDuration())), (this.checkTotalConsumptionPresent() && this.checkTotalConsumption())), (this.checkAvgConsumptionPresent() && this.checkAvgConsumption())), (this.checkCountMachinesPresent() && this.checkCountMachines())), (this.checkConfigPresent() && this.checkConfig())), (this.checkSlotsPresent() && this.checkSlots())), (this.checkSlotsPresent() && this.checkSlots()));
    }
    public  __className: string = "Simulation";
}
SimulationBuilder["__class"] = "dtps.SimulationBuilder";
SimulationBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimulationErrorCollector } from 'dtps/SimulationErrorCollector';


import { DtpsManager } from 'dtps/DtpsManager';


import { SimulationState } from 'dtps/SimulationState';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

