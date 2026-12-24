/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class ActivitySampleAllObserver implements ActivitySampleObserver {
    /* Default method injected from ftdt.ActivitySampleObserver */
    async maybeNotifySetMachineName(activitySample: ActivitySample, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachineName(activitySample, oldValue, o);
        }
    }
    /* Default method injected from ftdt.ActivitySampleObserver */
    async maybeNotifySetTimestamp(activitySample: ActivitySample, oldValue: Date, o: Date, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTimestamp(activitySample, oldValue, o);
        }
    }
    /* Default method injected from ftdt.ActivitySampleObserver */
    async maybeNotifySetRunning(activitySample: ActivitySample, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRunning(activitySample, oldValue, o);
        }
    }
    /* Default method injected from ftdt.ActivitySampleObserver */
    async maybeNotifySetSimulated(activitySample: ActivitySample, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSimulated(activitySample, oldValue, o);
        }
    }
    /* Default method injected from ftdt.ActivitySampleObserver */
    notifyBuild(activitySample: ActivitySample) {
    }
    /* Default method injected from ftdt.ActivitySampleObserver */
    maybeNotifyBuild(activitySample: ActivitySample, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(activitySample);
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
     * @param {ActivitySample} activitySample
     * @param {string} oldValue
     * @param {string} machineName
     */
    public async notifySetMachineName(activitySample: ActivitySample, oldValue: string, machineName: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {ActivitySample} activitySample
     * @param {Date} oldValue
     * @param {Date} timestamp
     */
    public async notifySetTimestamp(activitySample: ActivitySample, oldValue: Date, timestamp: Date) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {ActivitySample} activitySample
     * @param {boolean} oldValue
     * @param {boolean} running
     */
    public async notifySetRunning(activitySample: ActivitySample, oldValue: boolean, running: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {ActivitySample} activitySample
     * @param {boolean} oldValue
     * @param {boolean} simulated
     */
    public async notifySetSimulated(activitySample: ActivitySample, oldValue: boolean, simulated: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
ActivitySampleAllObserver["__class"] = "ftdt.ActivitySampleAllObserver";
ActivitySampleAllObserver["__interfaces"] = ["ftdt.ActivitySampleObserver"];





import { ActivitySampleObserver } from 'ftdt/ActivitySampleObserver';


import { ActivitySample } from 'ftdt/ActivitySample';

