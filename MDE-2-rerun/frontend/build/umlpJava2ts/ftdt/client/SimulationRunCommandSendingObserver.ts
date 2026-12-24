/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulationRunCommandSendingObserver implements SimulationRunObserver {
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
    notifySetPackagesPerHour(simulationRun: SimulationRun, oldValue: IUMLPList<number>, o: IUMLPList<number>) {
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
    notifySetEnergySeries(simulationRun: SimulationRun, oldValue: IUMLPList<number>, o: IUMLPList<number>) {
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
    notifySetEnergySeriesMinutes(simulationRun: SimulationRun, oldValue: IUMLPList<number>, o: IUMLPList<number>) {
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
    notifySetResults(simulationRun: SimulationRun, idx: number, oldValue: number, o: number) {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetName(p: SimulationRun, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setName(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {Date} oldValue
     * @param {Date} o
     */
    public async notifySetTimeCreated(p: SimulationRun, oldValue: Date, o: Date) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setTimeCreated(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {Optional} oldValue
     * @param {Optional} o
     */
    public async notifySetTimeEnded(p: SimulationRun, oldValue: (Date | null), o: (Date | null)) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setTimeEnded(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetDuration(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setDuration(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetVectorG(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setVectorG(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetVectorMSortingLine01(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setVectorMSortingLine01(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetVectorMVacuumGripper02(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setVectorMVacuumGripper02(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetVectorMConveyorBelt01(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setVectorMConveyorBelt01(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetVectorMVacuumGripper01(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setVectorMVacuumGripper01(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetVectorMMultiProcessing01(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setVectorMMultiProcessing01(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetVectorMHighBay01(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setVectorMHighBay01(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetExpectedPackages(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setExpectedPackages(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetGeneratedPackages(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setGeneratedPackages(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetEstimatedThroughput(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setEstimatedThroughput(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRealThroughput(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setRealThroughput(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetEstimatedTimePerPackage(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setEstimatedTimePerPackage(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRealTimePerPackage(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setRealTimePerPackage(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyAddPackagesPerHour(o: SimulationRun, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_addPackagesPerHour(o.getGemId(), attr, indexInList));
    }

    /**
     * 
     * @param {SimulationRun} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyRemovePackagesPerHour(o: SimulationRun, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_removePackagesPerHour(o.getGemId(), attr, indexInList));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetTotalEnergy(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setTotalEnergy(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyAddEnergySeries(o: SimulationRun, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_addEnergySeries(o.getGemId(), attr, indexInList));
    }

    /**
     * 
     * @param {SimulationRun} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyRemoveEnergySeries(o: SimulationRun, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_removeEnergySeries(o.getGemId(), attr, indexInList));
    }

    /**
     * 
     * @param {SimulationRun} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyAddEnergySeriesMinutes(o: SimulationRun, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_addEnergySeriesMinutes(o.getGemId(), attr, indexInList));
    }

    /**
     * 
     * @param {SimulationRun} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyRemoveEnergySeriesMinutes(o: SimulationRun, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_removeEnergySeriesMinutes(o.getGemId(), attr, indexInList));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetRunning(p: SimulationRun, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetParams(p: SimulationRun, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_setParams(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationRun} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyAddResults(o: SimulationRun, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_addResults(o.getGemId(), attr, indexInList));
    }

    /**
     * 
     * @param {SimulationRun} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyRemoveResults(o: SimulationRun, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_removeResults(o.getGemId(), attr, indexInList));
    }

    constructor() {
    }
}
SimulationRunCommandSendingObserver["__class"] = "ftdt.client.SimulationRunCommandSendingObserver";
SimulationRunCommandSendingObserver["__interfaces"] = ["ftdt.SimulationRunObserver"];





import { SimulationRun_setVectorMVacuumGripper02 } from 'ftdt/commands/SimulationRun_setVectorMVacuumGripper02';


import { SimulationRun_setVectorMVacuumGripper01 } from 'ftdt/commands/SimulationRun_setVectorMVacuumGripper01';


import { SimulationRun_setVectorMSortingLine01 } from 'ftdt/commands/SimulationRun_setVectorMSortingLine01';


import { SimulationRun_setVectorMMultiProcessing01 } from 'ftdt/commands/SimulationRun_setVectorMMultiProcessing01';


import { SimulationRun_setVectorMHighBay01 } from 'ftdt/commands/SimulationRun_setVectorMHighBay01';


import { SimulationRun_setVectorMConveyorBelt01 } from 'ftdt/commands/SimulationRun_setVectorMConveyorBelt01';


import { SimulationRun_setVectorG } from 'ftdt/commands/SimulationRun_setVectorG';


import { SimulationRun_setTotalEnergy } from 'ftdt/commands/SimulationRun_setTotalEnergy';


import { SimulationRun_setTimeEnded } from 'ftdt/commands/SimulationRun_setTimeEnded';


import { SimulationRun_setTimeCreated } from 'ftdt/commands/SimulationRun_setTimeCreated';


import { SimulationRun_setRunning } from 'ftdt/commands/SimulationRun_setRunning';


import { SimulationRun_setRealTimePerPackage } from 'ftdt/commands/SimulationRun_setRealTimePerPackage';


import { SimulationRun_setRealThroughput } from 'ftdt/commands/SimulationRun_setRealThroughput';


import { SimulationRun_setParams } from 'ftdt/commands/SimulationRun_setParams';


import { SimulationRun_setName } from 'ftdt/commands/SimulationRun_setName';


import { SimulationRun_setGeneratedPackages } from 'ftdt/commands/SimulationRun_setGeneratedPackages';


import { SimulationRun_setExpectedPackages } from 'ftdt/commands/SimulationRun_setExpectedPackages';


import { SimulationRun_setEstimatedTimePerPackage } from 'ftdt/commands/SimulationRun_setEstimatedTimePerPackage';


import { SimulationRun_setEstimatedThroughput } from 'ftdt/commands/SimulationRun_setEstimatedThroughput';


import { SimulationRun_setDuration } from 'ftdt/commands/SimulationRun_setDuration';


import { SimulationRun_removeResults } from 'ftdt/commands/SimulationRun_removeResults';


import { SimulationRun_removePackagesPerHour } from 'ftdt/commands/SimulationRun_removePackagesPerHour';


import { SimulationRun_removeEnergySeriesMinutes } from 'ftdt/commands/SimulationRun_removeEnergySeriesMinutes';


import { SimulationRun_removeEnergySeries } from 'ftdt/commands/SimulationRun_removeEnergySeries';


import { SimulationRun_addResults } from 'ftdt/commands/SimulationRun_addResults';


import { SimulationRun_addPackagesPerHour } from 'ftdt/commands/SimulationRun_addPackagesPerHour';


import { SimulationRun_addEnergySeriesMinutes } from 'ftdt/commands/SimulationRun_addEnergySeriesMinutes';


import { SimulationRun_addEnergySeries } from 'ftdt/commands/SimulationRun_addEnergySeries';


import { SimulationRunObserver } from 'ftdt/SimulationRunObserver';


import { SimulationRun } from 'ftdt/SimulationRun';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { MachineResult } from 'ftdt/MachineResult';

