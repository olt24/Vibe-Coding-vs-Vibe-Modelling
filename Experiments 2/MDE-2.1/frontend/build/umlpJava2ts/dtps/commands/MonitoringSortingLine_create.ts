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

export class MonitoringSortingLine_create extends Command<void> {
    monitoringSortingLine: MonitoringSortingLine;

    public constructor(monitoringSortingLine: MonitoringSortingLine) {
        super("dtps.commands.MonitoringSortingLine_create");
        if (this.monitoringSortingLine === undefined) { this.monitoringSortingLine = null; }
        this.monitoringSortingLine = monitoringSortingLine;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeMonitoringSortingLine(this.monitoringSortingLine, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringSortingLineAccessPolicy = new MonitoringSortingLineAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.monitoringSortingLine.getGemId()];
    }

    public getMonitoringSortingLine(): MonitoringSortingLine {
        return this.monitoringSortingLine;
    }
}
MonitoringSortingLine_create["__class"] = "dtps.commands.MonitoringSortingLine_create";




import { MonitoringSortingLineAccessPolicy } from 'dtps/MonitoringSortingLineAccessPolicy';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { DtpsManager } from 'dtps/DtpsManager';

