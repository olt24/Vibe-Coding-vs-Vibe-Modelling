/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export abstract class StartRunTOP extends Request<void> {
    simulationDays: number;

    simulationHours: number;

    simulationMinutes: number;

    speedMultiplier: number;

    packageGenerationInterval: number;

    mSortingLine01: number;

    mVacuumGripper02: number;

    mConveyorBelt01: number;

    mVacuumGripper01: number;

    mMultiProcessing01: number;

    mHighBay01: number;

    public constructor(simulationDays: number, simulationHours: number, simulationMinutes: number, speedMultiplier: number, packageGenerationInterval: number, mSortingLine01: number, mVacuumGripper02: number, mConveyorBelt01: number, mVacuumGripper01: number, mMultiProcessing01: number, mHighBay01: number) {
        super("ftdt.commands.StartRun");
        if (this.simulationDays === undefined) { this.simulationDays = 0; }
        if (this.simulationHours === undefined) { this.simulationHours = 0; }
        if (this.simulationMinutes === undefined) { this.simulationMinutes = 0; }
        if (this.speedMultiplier === undefined) { this.speedMultiplier = 0; }
        if (this.packageGenerationInterval === undefined) { this.packageGenerationInterval = 0; }
        if (this.mSortingLine01 === undefined) { this.mSortingLine01 = 0; }
        if (this.mVacuumGripper02 === undefined) { this.mVacuumGripper02 = 0; }
        if (this.mConveyorBelt01 === undefined) { this.mConveyorBelt01 = 0; }
        if (this.mVacuumGripper01 === undefined) { this.mVacuumGripper01 = 0; }
        if (this.mMultiProcessing01 === undefined) { this.mMultiProcessing01 = 0; }
        if (this.mHighBay01 === undefined) { this.mHighBay01 = 0; }
        this.simulationDays = simulationDays;
        this.simulationHours = simulationHours;
        this.simulationMinutes = simulationMinutes;
        this.speedMultiplier = speedMultiplier;
        this.packageGenerationInterval = packageGenerationInterval;
        this.mSortingLine01 = mSortingLine01;
        this.mVacuumGripper02 = mVacuumGripper02;
        this.mConveyorBelt01 = mConveyorBelt01;
        this.mVacuumGripper01 = mVacuumGripper01;
        this.mMultiProcessing01 = mMultiProcessing01;
        this.mHighBay01 = mHighBay01;
    }

    public getSimulationDays(): number {
        return this.simulationDays;
    }

    public getSimulationHours(): number {
        return this.simulationHours;
    }

    public getSimulationMinutes(): number {
        return this.simulationMinutes;
    }

    public getSpeedMultiplier(): number {
        return this.speedMultiplier;
    }

    public getPackageGenerationInterval(): number {
        return this.packageGenerationInterval;
    }

    public getMSortingLine01(): number {
        return this.mSortingLine01;
    }

    public getMVacuumGripper02(): number {
        return this.mVacuumGripper02;
    }

    public getMConveyorBelt01(): number {
        return this.mConveyorBelt01;
    }

    public getMVacuumGripper01(): number {
        return this.mVacuumGripper01;
    }

    public getMMultiProcessing01(): number {
        return this.mMultiProcessing01;
    }

    public getMHighBay01(): number {
        return this.mHighBay01;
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
StartRunTOP["__class"] = "ftdt.commands.StartRunTOP";



