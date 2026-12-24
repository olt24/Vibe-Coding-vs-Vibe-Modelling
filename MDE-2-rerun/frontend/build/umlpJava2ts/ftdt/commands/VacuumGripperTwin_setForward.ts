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

export class VacuumGripperTwin_setForward extends Command<void> {
    gemId: number;

    forward: number;

    public constructor(gemId: number, forward: number) {
        super("ftdt.commands.VacuumGripperTwin_setForward");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.forward === undefined) { this.forward = null; }
        this.gemId = gemId;
        this.forward = forward;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_forward to " + this.forward + " on vacuumGripperTwin " + this.gemId, LogUtil.getLoggerName());
        const vacuumGripperTwinOpt: (VacuumGripperTwin | null) = await FtdtManager.vacuumGripperTwinOpt(this.gemId);
        if ((vacuumGripperTwinOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(vacuumGripperTwinOpt).setForward$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.forward, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: VacuumGripperTwinAccessPolicy = new VacuumGripperTwinAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getForward(): number {
        return this.forward;
    }
}
VacuumGripperTwin_setForward["__class"] = "ftdt.commands.VacuumGripperTwin_setForward";




import { VacuumGripperTwinAccessPolicy } from 'ftdt/VacuumGripperTwinAccessPolicy';


import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

