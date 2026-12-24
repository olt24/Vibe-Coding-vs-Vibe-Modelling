/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class SimSortingLine_setActionLog extends Command<void> {
    gemId: number;

    actionLog: string;

    public constructor(gemId: number, actionLog: string) {
        super("dtps.commands.SimSortingLine_setActionLog");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.actionLog === undefined) { this.actionLog = null; }
        this.gemId = gemId;
        this.actionLog = actionLog;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_actionLog to " + this.actionLog + " on simSortingLine " + this.gemId, LogUtil.getLoggerName());
        const simSortingLineOpt: (SimSortingLine | null) = await DtpsManager.simSortingLineOpt(this.gemId);
        if ((simSortingLineOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simSortingLineOpt).setActionLog$java_lang_String$umlp_backendrte_common_NotificationScope(this.actionLog, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimSortingLineAccessPolicy = new SimSortingLineAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getActionLog(): string {
        return this.actionLog;
    }
}
SimSortingLine_setActionLog["__class"] = "dtps.commands.SimSortingLine_setActionLog";




import { SimSortingLineAccessPolicy } from 'dtps/SimSortingLineAccessPolicy';


import { SimSortingLine } from 'dtps/SimSortingLine';


import { DtpsManager } from 'dtps/DtpsManager';

