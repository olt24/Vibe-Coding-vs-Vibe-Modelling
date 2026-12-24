/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export abstract class StartSimulationTOP extends Request<void> {
    simulationName: string;

    simulationSpeed: number;

    allMachines: boolean;

    machineKeys: string;

    errorChancePercent: number;

    nonRecoverableErrorChancePercent: number;

    maxRetriesPerPackage: number;

    errorRecoveryTimeSec: number;

    redPackagesCount: number;

    bluePackagesCount: number;

    packageOrder: string;

    randomSeed: number;

    verboseLog: boolean;

    public constructor(simulationName: string, simulationSpeed: number, allMachines: boolean, machineKeys: string, errorChancePercent: number, nonRecoverableErrorChancePercent: number, maxRetriesPerPackage: number, errorRecoveryTimeSec: number, redPackagesCount: number, bluePackagesCount: number, packageOrder: string, randomSeed: number, verboseLog: boolean) {
        super("dtps.commands.StartSimulation");
        if (this.simulationName === undefined) { this.simulationName = null; }
        if (this.simulationSpeed === undefined) { this.simulationSpeed = 0; }
        if (this.allMachines === undefined) { this.allMachines = false; }
        if (this.machineKeys === undefined) { this.machineKeys = null; }
        if (this.errorChancePercent === undefined) { this.errorChancePercent = 0; }
        if (this.nonRecoverableErrorChancePercent === undefined) { this.nonRecoverableErrorChancePercent = 0; }
        if (this.maxRetriesPerPackage === undefined) { this.maxRetriesPerPackage = 0; }
        if (this.errorRecoveryTimeSec === undefined) { this.errorRecoveryTimeSec = 0; }
        if (this.redPackagesCount === undefined) { this.redPackagesCount = 0; }
        if (this.bluePackagesCount === undefined) { this.bluePackagesCount = 0; }
        if (this.packageOrder === undefined) { this.packageOrder = null; }
        if (this.randomSeed === undefined) { this.randomSeed = 0; }
        if (this.verboseLog === undefined) { this.verboseLog = false; }
        this.simulationName = simulationName;
        this.simulationSpeed = simulationSpeed;
        this.allMachines = allMachines;
        this.machineKeys = machineKeys;
        this.errorChancePercent = errorChancePercent;
        this.nonRecoverableErrorChancePercent = nonRecoverableErrorChancePercent;
        this.maxRetriesPerPackage = maxRetriesPerPackage;
        this.errorRecoveryTimeSec = errorRecoveryTimeSec;
        this.redPackagesCount = redPackagesCount;
        this.bluePackagesCount = bluePackagesCount;
        this.packageOrder = packageOrder;
        this.randomSeed = randomSeed;
        this.verboseLog = verboseLog;
    }

    public getSimulationName(): string {
        return this.simulationName;
    }

    public getSimulationSpeed(): number {
        return this.simulationSpeed;
    }

    public isAllMachines(): boolean {
        return this.allMachines;
    }

    public getMachineKeys(): string {
        return this.machineKeys;
    }

    public getErrorChancePercent(): number {
        return this.errorChancePercent;
    }

    public getNonRecoverableErrorChancePercent(): number {
        return this.nonRecoverableErrorChancePercent;
    }

    public getMaxRetriesPerPackage(): number {
        return this.maxRetriesPerPackage;
    }

    public getErrorRecoveryTimeSec(): number {
        return this.errorRecoveryTimeSec;
    }

    public getRedPackagesCount(): number {
        return this.redPackagesCount;
    }

    public getBluePackagesCount(): number {
        return this.bluePackagesCount;
    }

    public getPackageOrder(): string {
        return this.packageOrder;
    }

    public getRandomSeed(): number {
        return this.randomSeed;
    }

    public isVerboseLog(): boolean {
        return this.verboseLog;
    }

    public abstract doAction(): Promise<StatusResult>;

    replySuccess(): StatusResult {
        return StatusResult.ok(this.getId());
    }

    replyFail(): StatusResult {
        return StatusResult.error(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        return true;
    }
}
StartSimulationTOP["__class"] = "dtps.commands.StartSimulationTOP";



