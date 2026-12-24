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

export class HighBayTwin_setCantileverForward extends Command<void> {
    gemId: number;

    cantileverForward: boolean;

    public constructor(gemId: number, cantileverForward: boolean) {
        super("ftdt.commands.HighBayTwin_setCantileverForward");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.cantileverForward === undefined) { this.cantileverForward = null; }
        this.gemId = gemId;
        this.cantileverForward = cantileverForward;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_cantileverForward to " + this.cantileverForward + " on highBayTwin " + this.gemId, LogUtil.getLoggerName());
        const highBayTwinOpt: (HighBayTwin | null) = await FtdtManager.highBayTwinOpt(this.gemId);
        if ((highBayTwinOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(highBayTwinOpt).setCantileverForward$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.cantileverForward, NotificationScope.LOCAL);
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

    public isCantileverForward(): boolean {
        return this.cantileverForward;
    }
}
HighBayTwin_setCantileverForward["__class"] = "ftdt.commands.HighBayTwin_setCantileverForward";




import { HighBayTwinAccessPolicy } from 'ftdt/HighBayTwinAccessPolicy';


import { HighBayTwin } from 'ftdt/HighBayTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

