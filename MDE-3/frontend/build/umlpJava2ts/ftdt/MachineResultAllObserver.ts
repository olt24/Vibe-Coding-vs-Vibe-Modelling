/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MachineResultAllObserver implements MachineResultObserver {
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
     * @param {MachineResult} machineResult
     * @param {string} oldValue
     * @param {string} machineName
     */
    public async notifySetMachineName(machineResult: MachineResult, oldValue: string, machineName: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MachineResult} machineResult
     * @param {number} oldValue
     * @param {number} energy
     */
    public async notifySetEnergy(machineResult: MachineResult, oldValue: number, energy: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MachineResult} machineResult
     * @param {number} oldValue
     * @param {number} overheatingCounter
     */
    public async notifySetOverheatingCounter(machineResult: MachineResult, oldValue: number, overheatingCounter: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MachineResult} machineResult
     * @param {number} oldValue
     * @param {number} processedSteps
     */
    public async notifySetProcessedSteps(machineResult: MachineResult, oldValue: number, processedSteps: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
MachineResultAllObserver["__class"] = "ftdt.MachineResultAllObserver";
MachineResultAllObserver["__interfaces"] = ["ftdt.MachineResultObserver"];





import { MachineResultObserver } from 'ftdt/MachineResultObserver';


import { MachineResult } from 'ftdt/MachineResult';

