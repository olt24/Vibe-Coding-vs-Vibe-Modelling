/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulationRunAllObserver implements SimulationRunObserver {
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetName(simulationRun: SimulationRun, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetName(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetTimeCreated(simulationRun: SimulationRun, oldValue: Date, o: Date, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTimeCreated(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetTimeEnded(simulationRun: SimulationRun, oldValue: (Date | null), o: (Date | null), scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTimeEnded(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetDuration(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetDuration(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetVectorG(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetVectorG(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetVectorMSortingLine01(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetVectorMSortingLine01(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetVectorMVacuumGripper02(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetVectorMVacuumGripper02(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetVectorMConveyorBelt01(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetVectorMConveyorBelt01(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetVectorMVacuumGripper01(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetVectorMVacuumGripper01(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetVectorMMultiProcessing01(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetVectorMMultiProcessing01(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetVectorMHighBay01(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetVectorMHighBay01(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetExpectedPackages(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetExpectedPackages(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetGeneratedPackages(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetGeneratedPackages(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetEstimatedThroughput(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetEstimatedThroughput(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetRealThroughput(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRealThroughput(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetEstimatedTimePerPackage(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetEstimatedTimePerPackage(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetRealTimePerPackage(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRealTimePerPackage(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifyAddPackagesPerHour(simulationRun: SimulationRun, arg: number, indexInList: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyAddPackagesPerHour(simulationRun, arg, indexInList);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifyRemovePackagesPerHour(simulationRun: SimulationRun, arg: number, idx: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyRemovePackagesPerHour(simulationRun, arg, idx);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    maybeNotifySetPackagesPerHour(simulationRun: SimulationRun, oldValue: IUMLPList<number>, o: IUMLPList<number>, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            this.notifySetPackagesPerHour(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetTotalEnergy(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTotalEnergy(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifyAddEnergySeries(simulationRun: SimulationRun, arg: number, indexInList: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyAddEnergySeries(simulationRun, arg, indexInList);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifyRemoveEnergySeries(simulationRun: SimulationRun, arg: number, idx: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyRemoveEnergySeries(simulationRun, arg, idx);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    maybeNotifySetEnergySeries(simulationRun: SimulationRun, oldValue: IUMLPList<number>, o: IUMLPList<number>, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            this.notifySetEnergySeries(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifyAddEnergySeriesMinutes(simulationRun: SimulationRun, arg: number, indexInList: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyAddEnergySeriesMinutes(simulationRun, arg, indexInList);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifyRemoveEnergySeriesMinutes(simulationRun: SimulationRun, arg: number, idx: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyRemoveEnergySeriesMinutes(simulationRun, arg, idx);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    maybeNotifySetEnergySeriesMinutes(simulationRun: SimulationRun, oldValue: IUMLPList<number>, o: IUMLPList<number>, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            this.notifySetEnergySeriesMinutes(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetRunning(simulationRun: SimulationRun, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRunning(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifyAddResults(simulationRun: SimulationRun, arg: number, indexInList: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyAddResults(simulationRun, arg, indexInList);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifyRemoveResults(simulationRun: SimulationRun, arg: number, idx: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyRemoveResults(simulationRun, arg, idx);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    maybeNotifySetResults(simulationRun: SimulationRun, idx: number, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            this.notifySetResults(simulationRun, idx, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    async maybeNotifySetParams(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetParams(simulationRun, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    notifyBuild(simulationRun: SimulationRun) {
    }
    /* Default method injected from ftdt.SimulationRunObserver */
    maybeNotifyBuild(simulationRun: SimulationRun, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simulationRun);
        }
    }
    /*private*/ consumer: (p1: void) => void;

    public constructor(consumer: (p1: void) => void) {
        if (this.consumer === undefined) { this.consumer = null; }
        this.consumer = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(consumer));
    }

    /**
     * 
     * @return {NotificationScope}
     */
    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {string} oldValue
     * @param {string} name
     */
    public async notifySetName(simulationRun: SimulationRun, oldValue: string, name: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {Date} oldValue
     * @param {Date} timeCreated
     */
    public async notifySetTimeCreated(simulationRun: SimulationRun, oldValue: Date, timeCreated: Date) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {Optional} oldValue
     * @param {Optional} timeEnded
     */
    public async notifySetTimeEnded(simulationRun: SimulationRun, oldValue: (Date | null), timeEnded: (Date | null)) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} duration
     */
    public async notifySetDuration(simulationRun: SimulationRun, oldValue: number, duration: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} vectorG
     */
    public async notifySetVectorG(simulationRun: SimulationRun, oldValue: number, vectorG: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} vectorMSortingLine01
     */
    public async notifySetVectorMSortingLine01(simulationRun: SimulationRun, oldValue: number, vectorMSortingLine01: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} vectorMVacuumGripper02
     */
    public async notifySetVectorMVacuumGripper02(simulationRun: SimulationRun, oldValue: number, vectorMVacuumGripper02: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} vectorMConveyorBelt01
     */
    public async notifySetVectorMConveyorBelt01(simulationRun: SimulationRun, oldValue: number, vectorMConveyorBelt01: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} vectorMVacuumGripper01
     */
    public async notifySetVectorMVacuumGripper01(simulationRun: SimulationRun, oldValue: number, vectorMVacuumGripper01: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} vectorMMultiProcessing01
     */
    public async notifySetVectorMMultiProcessing01(simulationRun: SimulationRun, oldValue: number, vectorMMultiProcessing01: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} vectorMHighBay01
     */
    public async notifySetVectorMHighBay01(simulationRun: SimulationRun, oldValue: number, vectorMHighBay01: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} expectedPackages
     */
    public async notifySetExpectedPackages(simulationRun: SimulationRun, oldValue: number, expectedPackages: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} generatedPackages
     */
    public async notifySetGeneratedPackages(simulationRun: SimulationRun, oldValue: number, generatedPackages: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} estimatedThroughput
     */
    public async notifySetEstimatedThroughput(simulationRun: SimulationRun, oldValue: number, estimatedThroughput: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} realThroughput
     */
    public async notifySetRealThroughput(simulationRun: SimulationRun, oldValue: number, realThroughput: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} estimatedTimePerPackage
     */
    public async notifySetEstimatedTimePerPackage(simulationRun: SimulationRun, oldValue: number, estimatedTimePerPackage: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} realTimePerPackage
     */
    public async notifySetRealTimePerPackage(simulationRun: SimulationRun, oldValue: number, realTimePerPackage: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} arg
     * @param {number} indexInList
     */
    public async notifyAddPackagesPerHour(simulationRun: SimulationRun, arg: number, indexInList: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} arg
     * @param {number} idx
     */
    public async notifyRemovePackagesPerHour(simulationRun: SimulationRun, arg: number, idx: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {IUMLPList} oldValue
     * @param {IUMLPList} packagesPerHour
     */
    public notifySetPackagesPerHour(simulationRun: SimulationRun, oldValue: IUMLPList<number>, packagesPerHour: IUMLPList<number>) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} totalEnergy
     */
    public async notifySetTotalEnergy(simulationRun: SimulationRun, oldValue: number, totalEnergy: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} arg
     * @param {number} indexInList
     */
    public async notifyAddEnergySeries(simulationRun: SimulationRun, arg: number, indexInList: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} arg
     * @param {number} idx
     */
    public async notifyRemoveEnergySeries(simulationRun: SimulationRun, arg: number, idx: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {IUMLPList} oldValue
     * @param {IUMLPList} energySeries
     */
    public notifySetEnergySeries(simulationRun: SimulationRun, oldValue: IUMLPList<number>, energySeries: IUMLPList<number>) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} arg
     * @param {number} indexInList
     */
    public async notifyAddEnergySeriesMinutes(simulationRun: SimulationRun, arg: number, indexInList: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} arg
     * @param {number} idx
     */
    public async notifyRemoveEnergySeriesMinutes(simulationRun: SimulationRun, arg: number, idx: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {IUMLPList} oldValue
     * @param {IUMLPList} energySeriesMinutes
     */
    public notifySetEnergySeriesMinutes(simulationRun: SimulationRun, oldValue: IUMLPList<number>, energySeriesMinutes: IUMLPList<number>) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {boolean} oldValue
     * @param {boolean} running
     */
    public async notifySetRunning(simulationRun: SimulationRun, oldValue: boolean, running: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} oldValue
     * @param {number} paramsGemId
     */
    public async notifySetParams(simulationRun: SimulationRun, oldValue: number, paramsGemId: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} resultsGemId
     * @param {number} indexInList
     */
    public async notifyAddResults(simulationRun: SimulationRun, resultsGemId: number, indexInList: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} resultsGemId
     * @param {number} indexInList
     */
    public async notifyRemoveResults(simulationRun: SimulationRun, resultsGemId: number, indexInList: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationRun} simulationRun
     * @param {number} idx
     * @param {number} oldValue
     * @param {number} resultsGemId
     */
    public notifySetResults(simulationRun: SimulationRun, idx: number, oldValue: number, resultsGemId: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
SimulationRunAllObserver["__class"] = "ftdt.SimulationRunAllObserver";
SimulationRunAllObserver["__interfaces"] = ["ftdt.SimulationRunObserver"];





import { SimulationRunObserver } from 'ftdt/SimulationRunObserver';


import { SimulationRun } from 'ftdt/SimulationRun';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { MachineResult } from 'ftdt/MachineResult';

