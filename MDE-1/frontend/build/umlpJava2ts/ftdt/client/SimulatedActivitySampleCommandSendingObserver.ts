/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulatedActivitySampleCommandSendingObserver implements SimulatedActivitySampleObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {SimulatedActivitySample} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: SimulatedActivitySample, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedActivitySample_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulatedActivitySample} p
     * @param {Date} oldValue
     * @param {Date} o
     */
    public async notifySetTimestamp(p: SimulatedActivitySample, oldValue: Date, o: Date) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedActivitySample_setTimestamp(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulatedActivitySample} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetRunning(p: SimulatedActivitySample, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedActivitySample_setRunning(p.getGemId(), o));
    }

    constructor() {
    }
}
SimulatedActivitySampleCommandSendingObserver["__class"] = "ftdt.client.SimulatedActivitySampleCommandSendingObserver";
SimulatedActivitySampleCommandSendingObserver["__interfaces"] = ["ftdt.SimulatedActivitySampleObserver"];





import { SimulatedActivitySample_setTimestamp } from 'ftdt/commands/SimulatedActivitySample_setTimestamp';


import { SimulatedActivitySample_setRunning } from 'ftdt/commands/SimulatedActivitySample_setRunning';


import { SimulatedActivitySample_setMachineName } from 'ftdt/commands/SimulatedActivitySample_setMachineName';


import { SimulatedActivitySampleObserver } from 'ftdt/SimulatedActivitySampleObserver';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';

