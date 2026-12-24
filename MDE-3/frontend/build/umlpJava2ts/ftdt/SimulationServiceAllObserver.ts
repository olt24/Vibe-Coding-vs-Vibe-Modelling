/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulationServiceAllObserver implements SimulationServiceObserver {
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetRunActive(simulationService: SimulationService, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRunActive(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetActiveRunId(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActiveRunId(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetStatusMessage(simulationService: SimulationService, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetStatusMessage(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetElapsedSimSeconds(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetElapsedSimSeconds(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetTotalSimSeconds(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTotalSimSeconds(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetExpectedPackages(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetExpectedPackages(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetGeneratedPackages(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetGeneratedPackages(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetCompletedPackages(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCompletedPackages(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetOverheatingEvents(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetOverheatingEvents(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetPackagesRed(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetPackagesRed(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetPackagesBlue(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetPackagesBlue(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetPackagesWhite(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetPackagesWhite(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetAverageLeadTimeSeconds(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetAverageLeadTimeSeconds(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetRealThroughput(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRealThroughput(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    async maybeNotifySetLastEndedRunId(simulationService: SimulationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetLastEndedRunId(simulationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    notifyBuild(simulationService: SimulationService) {
    }
    /* Default method injected from ftdt.SimulationServiceObserver */
    maybeNotifyBuild(simulationService: SimulationService, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simulationService);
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
     * @param {SimulationService} simulationService
     * @param {boolean} oldValue
     * @param {boolean} runActive
     */
    public async notifySetRunActive(simulationService: SimulationService, oldValue: boolean, runActive: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} activeRunId
     */
    public async notifySetActiveRunId(simulationService: SimulationService, oldValue: number, activeRunId: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {string} oldValue
     * @param {string} statusMessage
     */
    public async notifySetStatusMessage(simulationService: SimulationService, oldValue: string, statusMessage: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} elapsedSimSeconds
     */
    public async notifySetElapsedSimSeconds(simulationService: SimulationService, oldValue: number, elapsedSimSeconds: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} totalSimSeconds
     */
    public async notifySetTotalSimSeconds(simulationService: SimulationService, oldValue: number, totalSimSeconds: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} expectedPackages
     */
    public async notifySetExpectedPackages(simulationService: SimulationService, oldValue: number, expectedPackages: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} generatedPackages
     */
    public async notifySetGeneratedPackages(simulationService: SimulationService, oldValue: number, generatedPackages: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} completedPackages
     */
    public async notifySetCompletedPackages(simulationService: SimulationService, oldValue: number, completedPackages: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} overheatingEvents
     */
    public async notifySetOverheatingEvents(simulationService: SimulationService, oldValue: number, overheatingEvents: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} packagesRed
     */
    public async notifySetPackagesRed(simulationService: SimulationService, oldValue: number, packagesRed: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} packagesBlue
     */
    public async notifySetPackagesBlue(simulationService: SimulationService, oldValue: number, packagesBlue: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} packagesWhite
     */
    public async notifySetPackagesWhite(simulationService: SimulationService, oldValue: number, packagesWhite: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} averageLeadTimeSeconds
     */
    public async notifySetAverageLeadTimeSeconds(simulationService: SimulationService, oldValue: number, averageLeadTimeSeconds: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} realThroughput
     */
    public async notifySetRealThroughput(simulationService: SimulationService, oldValue: number, realThroughput: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationService} simulationService
     * @param {number} oldValue
     * @param {number} lastEndedRunId
     */
    public async notifySetLastEndedRunId(simulationService: SimulationService, oldValue: number, lastEndedRunId: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
SimulationServiceAllObserver["__class"] = "ftdt.SimulationServiceAllObserver";
SimulationServiceAllObserver["__interfaces"] = ["ftdt.SimulationServiceObserver"];





import { SimulationServiceObserver } from 'ftdt/SimulationServiceObserver';


import { SimulationService } from 'ftdt/SimulationService';

