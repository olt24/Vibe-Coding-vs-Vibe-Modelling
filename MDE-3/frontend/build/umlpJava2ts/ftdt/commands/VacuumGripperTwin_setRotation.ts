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

export class VacuumGripperTwin_setRotation extends Command<void> {
    gemId: number;

    rotation: number;

    public constructor(gemId: number, rotation: number) {
        super("ftdt.commands.VacuumGripperTwin_setRotation");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.rotation === undefined) { this.rotation = null; }
        this.gemId = gemId;
        this.rotation = rotation;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_rotation to " + this.rotation + " on vacuumGripperTwin " + this.gemId, LogUtil.getLoggerName());
        const vacuumGripperTwinOpt: (VacuumGripperTwin | null) = await FtdtManager.vacuumGripperTwinOpt(this.gemId);
        if ((vacuumGripperTwinOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(vacuumGripperTwinOpt).setRotation$java_lang_Double$umlp_backendrte_common_NotificationScope(this.rotation, NotificationScope.LOCAL);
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

    public getRotation(): number {
        return this.rotation;
    }
}
VacuumGripperTwin_setRotation["__class"] = "ftdt.commands.VacuumGripperTwin_setRotation";




import { VacuumGripperTwinAccessPolicy } from 'ftdt/VacuumGripperTwinAccessPolicy';


import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

