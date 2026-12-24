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

export class HighBayTwin_setCantileverDown extends Command<void> {
    gemId: number;

    cantileverDown: boolean;

    public constructor(gemId: number, cantileverDown: boolean) {
        super("ftdt.commands.HighBayTwin_setCantileverDown");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.cantileverDown === undefined) { this.cantileverDown = null; }
        this.gemId = gemId;
        this.cantileverDown = cantileverDown;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_cantileverDown to " + this.cantileverDown + " on highBayTwin " + this.gemId, LogUtil.getLoggerName());
        const highBayTwinOpt: (HighBayTwin | null) = await FtdtManager.highBayTwinOpt(this.gemId);
        if ((highBayTwinOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(highBayTwinOpt).setCantileverDown$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.cantileverDown, NotificationScope.LOCAL);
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

    public isCantileverDown(): boolean {
        return this.cantileverDown;
    }
}
HighBayTwin_setCantileverDown["__class"] = "ftdt.commands.HighBayTwin_setCantileverDown";




import { HighBayTwinAccessPolicy } from 'ftdt/HighBayTwinAccessPolicy';


import { HighBayTwin } from 'ftdt/HighBayTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

