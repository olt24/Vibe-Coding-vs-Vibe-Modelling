/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulatedActivitySampleAllObserver implements SimulatedActivitySampleObserver {
    /* Default method injected from ftdt.SimulatedActivitySampleObserver */
    async maybeNotifySetMachineName(simulatedActivitySample: SimulatedActivitySample, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachineName(simulatedActivitySample, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedActivitySampleObserver */
    async maybeNotifySetTimestamp(simulatedActivitySample: SimulatedActivitySample, oldValue: Date, o: Date, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTimestamp(simulatedActivitySample, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedActivitySampleObserver */
    async maybeNotifySetRunning(simulatedActivitySample: SimulatedActivitySample, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRunning(simulatedActivitySample, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedActivitySampleObserver */
    notifyBuild(simulatedActivitySample: SimulatedActivitySample) {
    }
    /* Default method injected from ftdt.SimulatedActivitySampleObserver */
    maybeNotifyBuild(simulatedActivitySample: SimulatedActivitySample, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simulatedActivitySample);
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
     * @param {SimulatedActivitySample} simulatedActivitySample
     * @param {string} oldValue
     * @param {string} machineName
     */
    public async notifySetMachineName(simulatedActivitySample: SimulatedActivitySample, oldValue: string, machineName: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulatedActivitySample} simulatedActivitySample
     * @param {Date} oldValue
     * @param {Date} timestamp
     */
    public async notifySetTimestamp(simulatedActivitySample: SimulatedActivitySample, oldValue: Date, timestamp: Date) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulatedActivitySample} simulatedActivitySample
     * @param {boolean} oldValue
     * @param {boolean} running
     */
    public async notifySetRunning(simulatedActivitySample: SimulatedActivitySample, oldValue: boolean, running: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
SimulatedActivitySampleAllObserver["__class"] = "ftdt.SimulatedActivitySampleAllObserver";
SimulatedActivitySampleAllObserver["__interfaces"] = ["ftdt.SimulatedActivitySampleObserver"];





import { SimulatedActivitySampleObserver } from 'ftdt/SimulatedActivitySampleObserver';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';

