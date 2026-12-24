/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export abstract class RequestSuggestionsTOP extends Request<number> {
    runId: number;

    fixG: boolean;

    fixMSortingLine01: boolean;

    fixMVacuumGripper02: boolean;

    fixMConveyorBelt01: boolean;

    fixMVacuumGripper01: boolean;

    fixMMultiProcessing01: boolean;

    fixMHighBay01: boolean;

    public constructor(runId: number, fixG: boolean, fixMSortingLine01: boolean, fixMVacuumGripper02: boolean, fixMConveyorBelt01: boolean, fixMVacuumGripper01: boolean, fixMMultiProcessing01: boolean, fixMHighBay01: boolean) {
        super("ftdt.commands.RequestSuggestions");
        if (this.runId === undefined) { this.runId = 0; }
        if (this.fixG === undefined) { this.fixG = false; }
        if (this.fixMSortingLine01 === undefined) { this.fixMSortingLine01 = false; }
        if (this.fixMVacuumGripper02 === undefined) { this.fixMVacuumGripper02 = false; }
        if (this.fixMConveyorBelt01 === undefined) { this.fixMConveyorBelt01 = false; }
        if (this.fixMVacuumGripper01 === undefined) { this.fixMVacuumGripper01 = false; }
        if (this.fixMMultiProcessing01 === undefined) { this.fixMMultiProcessing01 = false; }
        if (this.fixMHighBay01 === undefined) { this.fixMHighBay01 = false; }
        this.runId = runId;
        this.fixG = fixG;
        this.fixMSortingLine01 = fixMSortingLine01;
        this.fixMVacuumGripper02 = fixMVacuumGripper02;
        this.fixMConveyorBelt01 = fixMConveyorBelt01;
        this.fixMVacuumGripper01 = fixMVacuumGripper01;
        this.fixMMultiProcessing01 = fixMMultiProcessing01;
        this.fixMHighBay01 = fixMHighBay01;
    }

    public getRunId(): number {
        return this.runId;
    }

    public isFixG(): boolean {
        return this.fixG;
    }

    public isFixMSortingLine01(): boolean {
        return this.fixMSortingLine01;
    }

    public isFixMVacuumGripper02(): boolean {
        return this.fixMVacuumGripper02;
    }

    public isFixMConveyorBelt01(): boolean {
        return this.fixMConveyorBelt01;
    }

    public isFixMVacuumGripper01(): boolean {
        return this.fixMVacuumGripper01;
    }

    public isFixMMultiProcessing01(): boolean {
        return this.fixMMultiProcessing01;
    }

    public isFixMHighBay01(): boolean {
        return this.fixMHighBay01;
    }

    public abstract doAction(): Promise<SimpleResult<number>>;

    replySuccess(obj: number): SimpleResult<number> {
        return <any>(new SimpleResult().createFromObject(this.getId(), obj, "java.lang.Long"));
    }

    replyFail(loadingState: LoadingState): SimpleResult<number> {
        return <any>(new SimpleResult().createFromLoadingState(this.getId(), loadingState, "java.lang.Long"));
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        return true;
    }
}
RequestSuggestionsTOP["__class"] = "ftdt.commands.RequestSuggestionsTOP";



