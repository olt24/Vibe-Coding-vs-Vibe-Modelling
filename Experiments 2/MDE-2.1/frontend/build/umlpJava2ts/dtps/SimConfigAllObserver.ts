/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimConfigAllObserver implements SimConfigObserver {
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
     * @param {SimConfig} simConfig
     * @param {number} oldValue
     * @param {number} speedModifier
     */
    public async notifySetSpeedModifier(simConfig: SimConfig, oldValue: number, speedModifier: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimConfig} simConfig
     * @param {number} oldValue
     * @param {number} errorChance
     */
    public async notifySetErrorChance(simConfig: SimConfig, oldValue: number, errorChance: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimConfig} simConfig
     * @param {number} oldValue
     * @param {number} nonRecoverableErrorChance
     */
    public async notifySetNonRecoverableErrorChance(simConfig: SimConfig, oldValue: number, nonRecoverableErrorChance: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimConfig} simConfig
     * @param {number} oldValue
     * @param {number} maxRetriesPerPackage
     */
    public async notifySetMaxRetriesPerPackage(simConfig: SimConfig, oldValue: number, maxRetriesPerPackage: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimConfig} simConfig
     * @param {number} oldValue
     * @param {number} errorRecoveryTimeMs
     */
    public async notifySetErrorRecoveryTimeMs(simConfig: SimConfig, oldValue: number, errorRecoveryTimeMs: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimConfig} simConfig
     * @param {number} oldValue
     * @param {number} randomSeed
     */
    public async notifySetRandomSeed(simConfig: SimConfig, oldValue: number, randomSeed: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimConfig} simConfig
     * @param {number} oldValue
     * @param {number} redPackagesCount
     */
    public async notifySetRedPackagesCount(simConfig: SimConfig, oldValue: number, redPackagesCount: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimConfig} simConfig
     * @param {number} oldValue
     * @param {number} bluePackagesCount
     */
    public async notifySetBluePackagesCount(simConfig: SimConfig, oldValue: number, bluePackagesCount: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimConfig} simConfig
     * @param {SimPackageOrder} oldValue
     * @param {SimPackageOrder} packageOrder
     */
    public async notifySetPackageOrder(simConfig: SimConfig, oldValue: SimPackageOrder, packageOrder: SimPackageOrder) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimConfig} simConfig
     * @param {boolean} oldValue
     * @param {boolean} verboseLog
     */
    public async notifySetVerboseLog(simConfig: SimConfig, oldValue: boolean, verboseLog: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimConfig} simConfig
     * @param {string} oldValue
     * @param {string} processName
     */
    public async notifySetProcessName(simConfig: SimConfig, oldValue: string, processName: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
SimConfigAllObserver["__class"] = "dtps.SimConfigAllObserver";
SimConfigAllObserver["__interfaces"] = ["dtps.SimConfigObserver"];





import { SimConfigObserver } from 'dtps/SimConfigObserver';


import { SimPackageOrder } from 'dtps/SimPackageOrder';


import { SimConfig } from 'dtps/SimConfig';

