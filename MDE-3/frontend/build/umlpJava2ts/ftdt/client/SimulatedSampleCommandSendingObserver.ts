/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulatedSampleCommandSendingObserver implements SimulatedSampleObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {SimulatedSample} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: SimulatedSample, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedSample_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulatedSample} p
     * @param {Date} oldValue
     * @param {Date} o
     */
    public async notifySetTimestamp(p: SimulatedSample, oldValue: Date, o: Date) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedSample_setTimestamp(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulatedSample} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetRunning(p: SimulatedSample, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedSample_setRunning(p.getGemId(), o));
    }

    constructor() {
    }
}
SimulatedSampleCommandSendingObserver["__class"] = "ftdt.client.SimulatedSampleCommandSendingObserver";
SimulatedSampleCommandSendingObserver["__interfaces"] = ["ftdt.SimulatedSampleObserver"];





import { SimulatedSample_setTimestamp } from 'ftdt/commands/SimulatedSample_setTimestamp';


import { SimulatedSample_setRunning } from 'ftdt/commands/SimulatedSample_setRunning';


import { SimulatedSample_setMachineName } from 'ftdt/commands/SimulatedSample_setMachineName';


import { SimulatedSampleObserver } from 'ftdt/SimulatedSampleObserver';


import { SimulatedSample } from 'ftdt/SimulatedSample';

