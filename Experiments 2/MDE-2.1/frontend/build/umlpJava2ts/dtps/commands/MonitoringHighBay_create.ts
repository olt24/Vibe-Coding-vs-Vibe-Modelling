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

export class MonitoringHighBay_create extends Command<void> {
    monitoringHighBay: MonitoringHighBay;

    public constructor(monitoringHighBay: MonitoringHighBay) {
        super("dtps.commands.MonitoringHighBay_create");
        if (this.monitoringHighBay === undefined) { this.monitoringHighBay = null; }
        this.monitoringHighBay = monitoringHighBay;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeMonitoringHighBay(this.monitoringHighBay, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringHighBayAccessPolicy = new MonitoringHighBayAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.monitoringHighBay.getGemId()];
    }

    public getMonitoringHighBay(): MonitoringHighBay {
        return this.monitoringHighBay;
    }
}
MonitoringHighBay_create["__class"] = "dtps.commands.MonitoringHighBay_create";




import { MonitoringHighBayAccessPolicy } from 'dtps/MonitoringHighBayAccessPolicy';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { DtpsManager } from 'dtps/DtpsManager';

