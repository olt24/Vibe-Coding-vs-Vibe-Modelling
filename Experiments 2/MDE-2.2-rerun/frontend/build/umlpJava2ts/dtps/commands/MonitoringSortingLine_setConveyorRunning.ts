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

export class MonitoringSortingLine_setConveyorRunning extends Command<void> {
    gemId: number;

    conveyorRunning: boolean;

    public constructor(gemId: number, conveyorRunning: boolean) {
        super("dtps.commands.MonitoringSortingLine_setConveyorRunning");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.conveyorRunning === undefined) { this.conveyorRunning = null; }
        this.gemId = gemId;
        this.conveyorRunning = conveyorRunning;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_conveyorRunning to " + this.conveyorRunning + " on monitoringSortingLine " + this.gemId, LogUtil.getLoggerName());
        const monitoringSortingLineOpt: (MonitoringSortingLine | null) = await DtpsManager.monitoringSortingLineOpt(this.gemId);
        if ((monitoringSortingLineOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringSortingLineOpt).setConveyorRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.conveyorRunning, NotificationScope.LOCAL);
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

    public isConveyorRunning(): boolean {
        return this.conveyorRunning;
    }
}
MonitoringSortingLine_setConveyorRunning["__class"] = "dtps.commands.MonitoringSortingLine_setConveyorRunning";




import { MonitoringSortingLineAccessPolicy } from 'dtps/MonitoringSortingLineAccessPolicy';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { DtpsManager } from 'dtps/DtpsManager';

