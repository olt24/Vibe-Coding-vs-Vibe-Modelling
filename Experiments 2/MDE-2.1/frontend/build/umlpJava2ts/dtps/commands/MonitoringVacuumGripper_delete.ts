/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_delete extends Command<void> {
    /*private*/ gemId: number;

    public constructor(gemId: number) {
        super("dtps.commands.MonitoringVacuumGripper_delete");
        if (this.gemId === undefined) { this.gemId = 0; }
        this.gemId = gemId;
    }

    public async doAction(): Promise<StatusResult> {
        if (await DtpsManager.deleteMonitoringVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(this.gemId, NotificationScope.LOCAL)){
            return StatusResult.ok(this.getId());
        } else {
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringVacuumGripperAccessPolicy = new MonitoringVacuumGripperAccessPolicy();
        return ap.checkDeletePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.gemId];
    }

    public getGemId(): number {
        return this.gemId;
    }
}
MonitoringVacuumGripper_delete["__class"] = "dtps.commands.MonitoringVacuumGripper_delete";




import { MonitoringVacuumGripperAccessPolicy } from 'dtps/MonitoringVacuumGripperAccessPolicy';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { DtpsManager } from 'dtps/DtpsManager';

