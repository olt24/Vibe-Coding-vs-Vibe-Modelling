/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimMachineResultAllObserver implements SimMachineResultObserver {
    /* Default method injected from dtps.SimMachineResultObserver */
    async maybeNotifySetSimMachineResultId(simMachineResult: SimMachineResult, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSimMachineResultId(simMachineResult, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineResultObserver */
    async maybeNotifySetMachineName(simMachineResult: SimMachineResult, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachineName(simMachineResult, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineResultObserver */
    async maybeNotifySetProcessedPackagesCount(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetProcessedPackagesCount(simMachineResult, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineResultObserver */
    async maybeNotifySetErrorCount(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetErrorCount(simMachineResult, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineResultObserver */
    async maybeNotifySetDowntimeMs(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetDowntimeMs(simMachineResult, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineResultObserver */
    async maybeNotifySetSimulatedDurationMs(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSimulatedDurationMs(simMachineResult, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineResultObserver */
    async maybeNotifySetRealDurationMs(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRealDurationMs(simMachineResult, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineResultObserver */
    async maybeNotifySetDuration(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetDuration(simMachineResult, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineResultObserver */
    async maybeNotifySetConsumption(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConsumption(simMachineResult, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineResultObserver */
    async maybeNotifySetThroughput(simMachineResult: SimMachineResult, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetThroughput(simMachineResult, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineResultObserver */
    notifyBuild(simMachineResult: SimMachineResult) {
    }
    /* Default method injected from dtps.SimMachineResultObserver */
    maybeNotifyBuild(simMachineResult: SimMachineResult, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simMachineResult);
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
     * @param {SimMachineResult} simMachineResult
     * @param {string} oldValue
     * @param {string} simMachineResultId
     */
    public async notifySetSimMachineResultId(simMachineResult: SimMachineResult, oldValue: string, simMachineResultId: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachineResult} simMachineResult
     * @param {string} oldValue
     * @param {string} machineName
     */
    public async notifySetMachineName(simMachineResult: SimMachineResult, oldValue: string, machineName: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachineResult} simMachineResult
     * @param {number} oldValue
     * @param {number} processedPackagesCount
     */
    public async notifySetProcessedPackagesCount(simMachineResult: SimMachineResult, oldValue: number, processedPackagesCount: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachineResult} simMachineResult
     * @param {number} oldValue
     * @param {number} errorCount
     */
    public async notifySetErrorCount(simMachineResult: SimMachineResult, oldValue: number, errorCount: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachineResult} simMachineResult
     * @param {number} oldValue
     * @param {number} downtimeMs
     */
    public async notifySetDowntimeMs(simMachineResult: SimMachineResult, oldValue: number, downtimeMs: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachineResult} simMachineResult
     * @param {number} oldValue
     * @param {number} simulatedDurationMs
     */
    public async notifySetSimulatedDurationMs(simMachineResult: SimMachineResult, oldValue: number, simulatedDurationMs: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachineResult} simMachineResult
     * @param {number} oldValue
     * @param {number} realDurationMs
     */
    public async notifySetRealDurationMs(simMachineResult: SimMachineResult, oldValue: number, realDurationMs: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachineResult} simMachineResult
     * @param {number} oldValue
     * @param {number} duration
     */
    public async notifySetDuration(simMachineResult: SimMachineResult, oldValue: number, duration: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachineResult} simMachineResult
     * @param {number} oldValue
     * @param {number} consumption
     */
    public async notifySetConsumption(simMachineResult: SimMachineResult, oldValue: number, consumption: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachineResult} simMachineResult
     * @param {number} oldValue
     * @param {number} throughput
     */
    public async notifySetThroughput(simMachineResult: SimMachineResult, oldValue: number, throughput: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
SimMachineResultAllObserver["__class"] = "dtps.SimMachineResultAllObserver";
SimMachineResultAllObserver["__interfaces"] = ["dtps.SimMachineResultObserver"];





import { SimMachineResultObserver } from 'dtps/SimMachineResultObserver';


import { SimMachineResult } from 'dtps/SimMachineResult';

