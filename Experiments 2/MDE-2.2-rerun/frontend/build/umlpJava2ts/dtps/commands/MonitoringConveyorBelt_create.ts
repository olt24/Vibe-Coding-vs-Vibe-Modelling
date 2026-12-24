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

export class MonitoringConveyorBelt_create extends Command<void> {
    monitoringConveyorBelt: MonitoringConveyorBelt;

    public constructor(monitoringConveyorBelt: MonitoringConveyorBelt) {
        super("dtps.commands.MonitoringConveyorBelt_create");
        if (this.monitoringConveyorBelt === undefined) { this.monitoringConveyorBelt = null; }
        this.monitoringConveyorBelt = monitoringConveyorBelt;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeMonitoringConveyorBelt(this.monitoringConveyorBelt, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringConveyorBeltAccessPolicy = new MonitoringConveyorBeltAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.monitoringConveyorBelt.getGemId()];
    }

    public getMonitoringConveyorBelt(): MonitoringConveyorBelt {
        return this.monitoringConveyorBelt;
    }
}
MonitoringConveyorBelt_create["__class"] = "dtps.commands.MonitoringConveyorBelt_create";




import { MonitoringConveyorBeltAccessPolicy } from 'dtps/MonitoringConveyorBeltAccessPolicy';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { DtpsManager } from 'dtps/DtpsManager';

