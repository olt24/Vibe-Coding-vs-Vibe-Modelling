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

export abstract class RestartSimulationTOP extends Request<void> {
    simulationGemId: number;

    public constructor(simulationGemId: number) {
        super("dtps.commands.RestartSimulation");
        if (this.simulationGemId === undefined) { this.simulationGemId = 0; }
        this.simulationGemId = simulationGemId;
    }

    public getSimulationGemId(): number {
        return this.simulationGemId;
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
        let ret: boolean = true;
        ret = ret && new SimulationAccessPolicy().checkPermission(this);
        return ret;
    }
}
RestartSimulationTOP["__class"] = "dtps.commands.RestartSimulationTOP";




import { SimulationAccessPolicy } from 'dtps/SimulationAccessPolicy';


import { Simulation } from 'dtps/Simulation';

