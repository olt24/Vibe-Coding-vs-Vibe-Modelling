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

export class MonitoringMultiProcessing_setSensTurntablePosVacuum extends Command<void> {
    gemId: number;

    sensTurntablePosVacuum: boolean;

    public constructor(gemId: number, sensTurntablePosVacuum: boolean) {
        super("dtps.commands.MonitoringMultiProcessing_setSensTurntablePosVacuum");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.sensTurntablePosVacuum === undefined) { this.sensTurntablePosVacuum = null; }
        this.gemId = gemId;
        this.sensTurntablePosVacuum = sensTurntablePosVacuum;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_sensTurntablePosVacuum to " + this.sensTurntablePosVacuum + " on monitoringMultiProcessing " + this.gemId, LogUtil.getLoggerName());
        const monitoringMultiProcessingOpt: (MonitoringMultiProcessing | null) = await DtpsManager.monitoringMultiProcessingOpt(this.gemId);
        if ((monitoringMultiProcessingOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(monitoringMultiProcessingOpt).setSensTurntablePosVacuum$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.sensTurntablePosVacuum, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringMultiProcessingAccessPolicy = new MonitoringMultiProcessingAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public isSensTurntablePosVacuum(): boolean {
        return this.sensTurntablePosVacuum;
    }
}
MonitoringMultiProcessing_setSensTurntablePosVacuum["__class"] = "dtps.commands.MonitoringMultiProcessing_setSensTurntablePosVacuum";




import { MonitoringMultiProcessingAccessPolicy } from 'dtps/MonitoringMultiProcessingAccessPolicy';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { DtpsManager } from 'dtps/DtpsManager';

