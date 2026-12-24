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

export class MonitoringMultiProcessing_create extends Command<void> {
    monitoringMultiProcessing: MonitoringMultiProcessing;

    public constructor(monitoringMultiProcessing: MonitoringMultiProcessing) {
        super("dtps.commands.MonitoringMultiProcessing_create");
        if (this.monitoringMultiProcessing === undefined) { this.monitoringMultiProcessing = null; }
        this.monitoringMultiProcessing = monitoringMultiProcessing;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeMonitoringMultiProcessing(this.monitoringMultiProcessing, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringMultiProcessingAccessPolicy = new MonitoringMultiProcessingAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.monitoringMultiProcessing.getGemId()];
    }

    public getMonitoringMultiProcessing(): MonitoringMultiProcessing {
        return this.monitoringMultiProcessing;
    }
}
MonitoringMultiProcessing_create["__class"] = "dtps.commands.MonitoringMultiProcessing_create";




import { MonitoringMultiProcessingAccessPolicy } from 'dtps/MonitoringMultiProcessingAccessPolicy';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { DtpsManager } from 'dtps/DtpsManager';

