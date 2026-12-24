/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class ActivitySampleCommandSendingObserver implements ActivitySampleObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {ActivitySample} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: ActivitySample, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new ActivitySample_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {ActivitySample} p
     * @param {Date} oldValue
     * @param {Date} o
     */
    public async notifySetTimestamp(p: ActivitySample, oldValue: Date, o: Date) {
        await CommandManager.sendCommandToSubscribers<any>(new ActivitySample_setTimestamp(p.getGemId(), o));
    }

    /**
     * 
     * @param {ActivitySample} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetRunning(p: ActivitySample, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new ActivitySample_setRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {ActivitySample} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetSimulated(p: ActivitySample, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new ActivitySample_setSimulated(p.getGemId(), o));
    }

    constructor() {
    }
}
ActivitySampleCommandSendingObserver["__class"] = "ftdt.client.ActivitySampleCommandSendingObserver";
ActivitySampleCommandSendingObserver["__interfaces"] = ["ftdt.ActivitySampleObserver"];





import { ActivitySample_setTimestamp } from 'ftdt/commands/ActivitySample_setTimestamp';


import { ActivitySample_setSimulated } from 'ftdt/commands/ActivitySample_setSimulated';


import { ActivitySample_setRunning } from 'ftdt/commands/ActivitySample_setRunning';


import { ActivitySample_setMachineName } from 'ftdt/commands/ActivitySample_setMachineName';


import { ActivitySampleObserver } from 'ftdt/ActivitySampleObserver';


import { ActivitySample } from 'ftdt/ActivitySample';

