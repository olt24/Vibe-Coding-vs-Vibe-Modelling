/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { ValidationMessage } from '@umlp/commonj2ts';
import { ValidationStatus } from '@umlp/commonj2ts';

export class MonitoringVacuumGripper_create extends Command<void> {
    monitoringVacuumGripper: MonitoringVacuumGripper;

    public constructor(monitoringVacuumGripper: MonitoringVacuumGripper) {
        super("dtps.commands.MonitoringVacuumGripper_create");
        if (this.monitoringVacuumGripper === undefined) { this.monitoringVacuumGripper = null; }
        this.monitoringVacuumGripper = monitoringVacuumGripper;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeMonitoringVacuumGripper(this.monitoringVacuumGripper, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringVacuumGripperAccessPolicy = new MonitoringVacuumGripperAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.monitoringVacuumGripper.getGemId()];
    }

    public getMonitoringVacuumGripper(): MonitoringVacuumGripper {
        return this.monitoringVacuumGripper;
    }
}
MonitoringVacuumGripper_create["__class"] = "dtps.commands.MonitoringVacuumGripper_create";




import { MonitoringVacuumGripperAccessPolicy } from 'dtps/MonitoringVacuumGripperAccessPolicy';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { DtpsManager } from 'dtps/DtpsManager';

