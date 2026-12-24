/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulatedSampleAllObserver implements SimulatedSampleObserver {
    /* Default method injected from ftdt.SimulatedSampleObserver */
    async maybeNotifySetMachineName(simulatedSample: SimulatedSample, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachineName(simulatedSample, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedSampleObserver */
    async maybeNotifySetTimestamp(simulatedSample: SimulatedSample, oldValue: Date, o: Date, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTimestamp(simulatedSample, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedSampleObserver */
    async maybeNotifySetRunning(simulatedSample: SimulatedSample, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRunning(simulatedSample, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedSampleObserver */
    notifyBuild(simulatedSample: SimulatedSample) {
    }
    /* Default method injected from ftdt.SimulatedSampleObserver */
    maybeNotifyBuild(simulatedSample: SimulatedSample, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simulatedSample);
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
     * @param {SimulatedSample} simulatedSample
     * @param {string} oldValue
     * @param {string} machineName
     */
    public async notifySetMachineName(simulatedSample: SimulatedSample, oldValue: string, machineName: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulatedSample} simulatedSample
     * @param {Date} oldValue
     * @param {Date} timestamp
     */
    public async notifySetTimestamp(simulatedSample: SimulatedSample, oldValue: Date, timestamp: Date) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulatedSample} simulatedSample
     * @param {boolean} oldValue
     * @param {boolean} running
     */
    public async notifySetRunning(simulatedSample: SimulatedSample, oldValue: boolean, running: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
SimulatedSampleAllObserver["__class"] = "ftdt.SimulatedSampleAllObserver";
SimulatedSampleAllObserver["__interfaces"] = ["ftdt.SimulatedSampleObserver"];





import { SimulatedSampleObserver } from 'ftdt/SimulatedSampleObserver';


import { SimulatedSample } from 'ftdt/SimulatedSample';

