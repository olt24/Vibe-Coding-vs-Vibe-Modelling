/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class MonitoringSortingLine_setRpm extends Command<void> {
    gemId: number;

    rpm: number;

    public constructor(gemId: number, rpm: number) {
        super("dtps.commands.MonitoringSortingLine_setRpm");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.rpm === undefined) { this.rpm = null; }
        this.gemId = gemId;
        this.rpm = rpm;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_rpm to " + this.rpm + " on monitoringSortingLine " + this.gemId, LogUtil.getLoggerName());
        const monitoringSortingLineOpt: (MonitoringSortingLine | null) = await DtpsManager.monitoringSortingLineOpt(this.gemId);
        if ((monitoringSortingLineOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringSortingLineOpt).setRpm$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.rpm, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringSortingLineAccessPolicy = new MonitoringSortingLineAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getRpm(): number {
        return this.rpm;
    }
}
MonitoringSortingLine_setRpm["__class"] = "dtps.commands.MonitoringSortingLine_setRpm";




import { MonitoringSortingLineAccessPolicy } from 'dtps/MonitoringSortingLineAccessPolicy';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { DtpsManager } from 'dtps/DtpsManager';

