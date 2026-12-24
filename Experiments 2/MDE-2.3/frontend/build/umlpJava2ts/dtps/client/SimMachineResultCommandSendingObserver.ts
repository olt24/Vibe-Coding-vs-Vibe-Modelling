/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimMachineResultCommandSendingObserver implements SimMachineResultObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {SimMachineResult} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetSimMachineResultId(p: SimMachineResult, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMachineResult_setSimMachineResultId(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachineResult} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: SimMachineResult, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMachineResult_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachineResult} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetProcessedPackagesCount(p: SimMachineResult, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMachineResult_setProcessedPackagesCount(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachineResult} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetErrorCount(p: SimMachineResult, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMachineResult_setErrorCount(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachineResult} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetDowntimeMs(p: SimMachineResult, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMachineResult_setDowntimeMs(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachineResult} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetSimulatedDurationMs(p: SimMachineResult, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMachineResult_setSimulatedDurationMs(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachineResult} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRealDurationMs(p: SimMachineResult, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMachineResult_setRealDurationMs(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachineResult} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetDuration(p: SimMachineResult, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMachineResult_setDuration(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachineResult} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetConsumption(p: SimMachineResult, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMachineResult_setConsumption(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachineResult} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetThroughput(p: SimMachineResult, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMachineResult_setThroughput(p.getGemId(), o));
    }

    constructor() {
    }
}
SimMachineResultCommandSendingObserver["__class"] = "dtps.client.SimMachineResultCommandSendingObserver";
SimMachineResultCommandSendingObserver["__interfaces"] = ["dtps.SimMachineResultObserver"];





import { SimMachineResult_setThroughput } from 'dtps/commands/SimMachineResult_setThroughput';


import { SimMachineResult_setSimulatedDurationMs } from 'dtps/commands/SimMachineResult_setSimulatedDurationMs';


import { SimMachineResult_setSimMachineResultId } from 'dtps/commands/SimMachineResult_setSimMachineResultId';


import { SimMachineResult_setRealDurationMs } from 'dtps/commands/SimMachineResult_setRealDurationMs';


import { SimMachineResult_setProcessedPackagesCount } from 'dtps/commands/SimMachineResult_setProcessedPackagesCount';


import { SimMachineResult_setMachineName } from 'dtps/commands/SimMachineResult_setMachineName';


import { SimMachineResult_setErrorCount } from 'dtps/commands/SimMachineResult_setErrorCount';


import { SimMachineResult_setDuration } from 'dtps/commands/SimMachineResult_setDuration';


import { SimMachineResult_setDowntimeMs } from 'dtps/commands/SimMachineResult_setDowntimeMs';


import { SimMachineResult_setConsumption } from 'dtps/commands/SimMachineResult_setConsumption';


import { SimMachineResultObserver } from 'dtps/SimMachineResultObserver';


import { SimMachineResult } from 'dtps/SimMachineResult';

