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

export class HighBayTwin_setConveyorBackward extends Command<void> {
    gemId: number;

    conveyorBackward: boolean;

    public constructor(gemId: number, conveyorBackward: boolean) {
        super("ftdt.commands.HighBayTwin_setConveyorBackward");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.conveyorBackward === undefined) { this.conveyorBackward = null; }
        this.gemId = gemId;
        this.conveyorBackward = conveyorBackward;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_conveyorBackward to " + this.conveyorBackward + " on highBayTwin " + this.gemId, LogUtil.getLoggerName());
        const highBayTwinOpt: (HighBayTwin | null) = await FtdtManager.highBayTwinOpt(this.gemId);
        if ((highBayTwinOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(highBayTwinOpt).setConveyorBackward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.conveyorBackward, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: HighBayTwinAccessPolicy = new HighBayTwinAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public isConveyorBackward(): boolean {
        return this.conveyorBackward;
    }
}
HighBayTwin_setConveyorBackward["__class"] = "ftdt.commands.HighBayTwin_setConveyorBackward";




import { HighBayTwinAccessPolicy } from 'ftdt/HighBayTwinAccessPolicy';


import { HighBayTwin } from 'ftdt/HighBayTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

