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

export class HighBayTwin_setCantileverBackward extends Command<void> {
    gemId: number;

    cantileverBackward: boolean;

    public constructor(gemId: number, cantileverBackward: boolean) {
        super("ftdt.commands.HighBayTwin_setCantileverBackward");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.cantileverBackward === undefined) { this.cantileverBackward = null; }
        this.gemId = gemId;
        this.cantileverBackward = cantileverBackward;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_cantileverBackward to " + this.cantileverBackward + " on highBayTwin " + this.gemId, LogUtil.getLoggerName());
        const highBayTwinOpt: (HighBayTwin | null) = await FtdtManager.highBayTwinOpt(this.gemId);
        if ((highBayTwinOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(highBayTwinOpt).setCantileverBackward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.cantileverBackward, NotificationScope.LOCAL);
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

    public isCantileverBackward(): boolean {
        return this.cantileverBackward;
    }
}
HighBayTwin_setCantileverBackward["__class"] = "ftdt.commands.HighBayTwin_setCantileverBackward";




import { HighBayTwinAccessPolicy } from 'ftdt/HighBayTwinAccessPolicy';


import { HighBayTwin } from 'ftdt/HighBayTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

