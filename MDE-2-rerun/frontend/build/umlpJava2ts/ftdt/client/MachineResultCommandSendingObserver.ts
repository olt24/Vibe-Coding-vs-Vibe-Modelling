/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MachineResultCommandSendingObserver implements MachineResultObserver {
    /* Default method injected from ftdt.MachineResultObserver */
    async maybeNotifySetMachineName(machineResult: MachineResult, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachineName(machineResult, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MachineResultObserver */
    async maybeNotifySetEnergy(machineResult: MachineResult, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetEnergy(machineResult, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MachineResultObserver */
    async maybeNotifySetOverheatingCounter(machineResult: MachineResult, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetOverheatingCounter(machineResult, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MachineResultObserver */
    async maybeNotifySetProcessedSteps(machineResult: MachineResult, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetProcessedSteps(machineResult, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MachineResultObserver */
    notifyBuild(machineResult: MachineResult) {
    }
    /* Default method injected from ftdt.MachineResultObserver */
    maybeNotifyBuild(machineResult: MachineResult, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(machineResult);
        }
    }
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {MachineResult} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: MachineResult, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MachineResult_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineResult} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetEnergy(p: MachineResult, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MachineResult_setEnergy(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineResult} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetOverheatingCounter(p: MachineResult, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MachineResult_setOverheatingCounter(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineResult} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetProcessedSteps(p: MachineResult, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MachineResult_setProcessedSteps(p.getGemId(), o));
    }

    constructor() {
    }
}
MachineResultCommandSendingObserver["__class"] = "ftdt.client.MachineResultCommandSendingObserver";
MachineResultCommandSendingObserver["__interfaces"] = ["ftdt.MachineResultObserver"];





import { MachineResult_setProcessedSteps } from 'ftdt/commands/MachineResult_setProcessedSteps';


import { MachineResult_setOverheatingCounter } from 'ftdt/commands/MachineResult_setOverheatingCounter';


import { MachineResult_setMachineName } from 'ftdt/commands/MachineResult_setMachineName';


import { MachineResult_setEnergy } from 'ftdt/commands/MachineResult_setEnergy';


import { MachineResultObserver } from 'ftdt/MachineResultObserver';


import { MachineResult } from 'ftdt/MachineResult';

