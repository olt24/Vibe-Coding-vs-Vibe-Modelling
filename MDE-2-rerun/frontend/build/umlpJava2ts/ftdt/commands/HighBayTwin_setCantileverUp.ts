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

export class HighBayTwin_setCantileverUp extends Command<void> {
    gemId: number;

    cantileverUp: boolean;

    public constructor(gemId: number, cantileverUp: boolean) {
        super("ftdt.commands.HighBayTwin_setCantileverUp");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.cantileverUp === undefined) { this.cantileverUp = null; }
        this.gemId = gemId;
        this.cantileverUp = cantileverUp;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_cantileverUp to " + this.cantileverUp + " on highBayTwin " + this.gemId, LogUtil.getLoggerName());
        const highBayTwinOpt: (HighBayTwin | null) = await FtdtManager.highBayTwinOpt(this.gemId);
        if ((highBayTwinOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(highBayTwinOpt).setCantileverUp$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.cantileverUp, NotificationScope.LOCAL);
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

    public isCantileverUp(): boolean {
        return this.cantileverUp;
    }
}
HighBayTwin_setCantileverUp["__class"] = "ftdt.commands.HighBayTwin_setCantileverUp";




import { HighBayTwinAccessPolicy } from 'ftdt/HighBayTwinAccessPolicy';


import { HighBayTwin } from 'ftdt/HighBayTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

