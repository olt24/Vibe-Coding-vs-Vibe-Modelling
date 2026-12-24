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

export class MonitoringSortingLine_setCompressorRunning extends Command<void> {
    gemId: number;

    compressorRunning: boolean;

    public constructor(gemId: number, compressorRunning: boolean) {
        super("dtps.commands.MonitoringSortingLine_setCompressorRunning");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.compressorRunning === undefined) { this.compressorRunning = null; }
        this.gemId = gemId;
        this.compressorRunning = compressorRunning;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_compressorRunning to " + this.compressorRunning + " on monitoringSortingLine " + this.gemId, LogUtil.getLoggerName());
        const monitoringSortingLineOpt: (MonitoringSortingLine | null) = await DtpsManager.monitoringSortingLineOpt(this.gemId);
        if ((monitoringSortingLineOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringSortingLineOpt).setCompressorRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.compressorRunning, NotificationScope.LOCAL);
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

    public isCompressorRunning(): boolean {
        return this.compressorRunning;
    }
}
MonitoringSortingLine_setCompressorRunning["__class"] = "dtps.commands.MonitoringSortingLine_setCompressorRunning";




import { MonitoringSortingLineAccessPolicy } from 'dtps/MonitoringSortingLineAccessPolicy';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { DtpsManager } from 'dtps/DtpsManager';

