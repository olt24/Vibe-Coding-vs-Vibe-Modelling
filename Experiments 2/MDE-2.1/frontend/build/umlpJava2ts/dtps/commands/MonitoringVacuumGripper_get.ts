/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_get extends Request<MonitoringVacuumGripper> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("dtps.commands.MonitoringVacuumGripper_get");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringVacuumGripperAccessPolicy = new MonitoringVacuumGripperAccessPolicy();
        return ap.checkReadPermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async doAction(): Promise<SimpleResult<MonitoringVacuumGripper>> {
        const monitoringVacuumGripper: (MonitoringVacuumGripper | null) = await DtpsManager.monitoringVacuumGripperOpt(this.gemId);
        if ((monitoringVacuumGripper != null)){
            return <any>(new SimpleResult().createFromObject(this.getId(), ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringVacuumGripper), "dtps.MonitoringVacuumGripper"));
        } else {
            return <any>(new SimpleResult().createFromLoadingState(this.getId(), LoadingState.EMPTY, "dtps.MonitoringVacuumGripper"));
        }
    }

    public getNewlySubscribedGemIds(): Array<number> {
        return /* singleton */[this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
MonitoringVacuumGripper_get["__class"] = "dtps.commands.MonitoringVacuumGripper_get";




import { MonitoringVacuumGripperAccessPolicy } from 'dtps/MonitoringVacuumGripperAccessPolicy';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { DtpsManager } from 'dtps/DtpsManager';

