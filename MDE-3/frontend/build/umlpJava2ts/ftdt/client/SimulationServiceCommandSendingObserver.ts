/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulationServiceCommandSendingObserver implements SimulationServiceObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetRunActive(p: SimulationService, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setRunActive(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetActiveRunId(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setActiveRunId(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetStatusMessage(p: SimulationService, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setStatusMessage(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetElapsedSimSeconds(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setElapsedSimSeconds(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetTotalSimSeconds(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setTotalSimSeconds(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetExpectedPackages(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setExpectedPackages(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetGeneratedPackages(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setGeneratedPackages(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetCompletedPackages(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setCompletedPackages(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetOverheatingEvents(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setOverheatingEvents(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetPackagesRed(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setPackagesRed(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetPackagesBlue(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setPackagesBlue(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetPackagesWhite(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setPackagesWhite(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetAverageLeadTimeSeconds(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setAverageLeadTimeSeconds(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRealThroughput(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setRealThroughput(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetLastEndedRunId(p: SimulationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_setLastEndedRunId(p.getGemId(), o));
    }

    constructor() {
    }
}
SimulationServiceCommandSendingObserver["__class"] = "ftdt.client.SimulationServiceCommandSendingObserver";
SimulationServiceCommandSendingObserver["__interfaces"] = ["ftdt.SimulationServiceObserver"];





import { SimulationService_setTotalSimSeconds } from 'ftdt/commands/SimulationService_setTotalSimSeconds';


import { SimulationService_setStatusMessage } from 'ftdt/commands/SimulationService_setStatusMessage';


import { SimulationService_setRunActive } from 'ftdt/commands/SimulationService_setRunActive';


import { SimulationService_setRealThroughput } from 'ftdt/commands/SimulationService_setRealThroughput';


import { SimulationService_setPackagesWhite } from 'ftdt/commands/SimulationService_setPackagesWhite';


import { SimulationService_setPackagesRed } from 'ftdt/commands/SimulationService_setPackagesRed';


import { SimulationService_setPackagesBlue } from 'ftdt/commands/SimulationService_setPackagesBlue';


import { SimulationService_setOverheatingEvents } from 'ftdt/commands/SimulationService_setOverheatingEvents';


import { SimulationService_setLastEndedRunId } from 'ftdt/commands/SimulationService_setLastEndedRunId';


import { SimulationService_setGeneratedPackages } from 'ftdt/commands/SimulationService_setGeneratedPackages';


import { SimulationService_setExpectedPackages } from 'ftdt/commands/SimulationService_setExpectedPackages';


import { SimulationService_setElapsedSimSeconds } from 'ftdt/commands/SimulationService_setElapsedSimSeconds';


import { SimulationService_setCompletedPackages } from 'ftdt/commands/SimulationService_setCompletedPackages';


import { SimulationService_setAverageLeadTimeSeconds } from 'ftdt/commands/SimulationService_setAverageLeadTimeSeconds';


import { SimulationService_setActiveRunId } from 'ftdt/commands/SimulationService_setActiveRunId';


import { SimulationServiceObserver } from 'ftdt/SimulationServiceObserver';


import { SimulationService } from 'ftdt/SimulationService';

