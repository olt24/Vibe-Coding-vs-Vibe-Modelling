/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimConfigCommandSendingObserver implements SimConfigObserver {
    /* Default method injected from dtps.SimConfigObserver */
    async maybeNotifySetSpeedModifier(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSpeedModifier(simConfig, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimConfigObserver */
    async maybeNotifySetErrorChance(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetErrorChance(simConfig, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimConfigObserver */
    async maybeNotifySetNonRecoverableErrorChance(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetNonRecoverableErrorChance(simConfig, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimConfigObserver */
    async maybeNotifySetMaxRetriesPerPackage(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMaxRetriesPerPackage(simConfig, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimConfigObserver */
    async maybeNotifySetErrorRecoveryTimeMs(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetErrorRecoveryTimeMs(simConfig, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimConfigObserver */
    async maybeNotifySetRandomSeed(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRandomSeed(simConfig, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimConfigObserver */
    async maybeNotifySetRedPackagesCount(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRedPackagesCount(simConfig, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimConfigObserver */
    async maybeNotifySetBluePackagesCount(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetBluePackagesCount(simConfig, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimConfigObserver */
    async maybeNotifySetPackageOrder(simConfig: SimConfig, oldValue: SimPackageOrder, o: SimPackageOrder, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetPackageOrder(simConfig, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimConfigObserver */
    async maybeNotifySetVerboseLog(simConfig: SimConfig, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetVerboseLog(simConfig, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimConfigObserver */
    async maybeNotifySetProcessName(simConfig: SimConfig, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetProcessName(simConfig, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimConfigObserver */
    notifyBuild(simConfig: SimConfig) {
    }
    /* Default method injected from dtps.SimConfigObserver */
    maybeNotifyBuild(simConfig: SimConfig, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simConfig);
        }
    }
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {SimConfig} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetSpeedModifier(p: SimConfig, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_setSpeedModifier(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimConfig} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetErrorChance(p: SimConfig, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_setErrorChance(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimConfig} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetNonRecoverableErrorChance(p: SimConfig, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_setNonRecoverableErrorChance(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimConfig} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetMaxRetriesPerPackage(p: SimConfig, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_setMaxRetriesPerPackage(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimConfig} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetErrorRecoveryTimeMs(p: SimConfig, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_setErrorRecoveryTimeMs(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimConfig} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRandomSeed(p: SimConfig, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_setRandomSeed(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimConfig} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRedPackagesCount(p: SimConfig, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_setRedPackagesCount(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimConfig} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetBluePackagesCount(p: SimConfig, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_setBluePackagesCount(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimConfig} p
     * @param {SimPackageOrder} oldValue
     * @param {SimPackageOrder} o
     */
    public async notifySetPackageOrder(p: SimConfig, oldValue: SimPackageOrder, o: SimPackageOrder) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_setPackageOrder(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimConfig} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetVerboseLog(p: SimConfig, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_setVerboseLog(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimConfig} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetProcessName(p: SimConfig, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_setProcessName(p.getGemId(), o));
    }

    constructor() {
    }
}
SimConfigCommandSendingObserver["__class"] = "dtps.client.SimConfigCommandSendingObserver";
SimConfigCommandSendingObserver["__interfaces"] = ["dtps.SimConfigObserver"];





import { SimConfig_setVerboseLog } from 'dtps/commands/SimConfig_setVerboseLog';


import { SimConfig_setSpeedModifier } from 'dtps/commands/SimConfig_setSpeedModifier';


import { SimConfig_setRedPackagesCount } from 'dtps/commands/SimConfig_setRedPackagesCount';


import { SimConfig_setRandomSeed } from 'dtps/commands/SimConfig_setRandomSeed';


import { SimConfig_setProcessName } from 'dtps/commands/SimConfig_setProcessName';


import { SimConfig_setPackageOrder } from 'dtps/commands/SimConfig_setPackageOrder';


import { SimConfig_setNonRecoverableErrorChance } from 'dtps/commands/SimConfig_setNonRecoverableErrorChance';


import { SimConfig_setMaxRetriesPerPackage } from 'dtps/commands/SimConfig_setMaxRetriesPerPackage';


import { SimConfig_setErrorRecoveryTimeMs } from 'dtps/commands/SimConfig_setErrorRecoveryTimeMs';


import { SimConfig_setErrorChance } from 'dtps/commands/SimConfig_setErrorChance';


import { SimConfig_setBluePackagesCount } from 'dtps/commands/SimConfig_setBluePackagesCount';


import { SimPackageOrder } from 'dtps/SimPackageOrder';


import { SimConfigObserver } from 'dtps/SimConfigObserver';


import { SimConfig } from 'dtps/SimConfig';

