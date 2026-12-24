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

export class HighBaySnapshot_setCantileverDown extends Command<void> {
    gemId: number;

    cantileverDown: boolean;

    public constructor(gemId: number, cantileverDown: boolean) {
        super("ftdt.commands.HighBaySnapshot_setCantileverDown");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.cantileverDown === undefined) { this.cantileverDown = null; }
        this.gemId = gemId;
        this.cantileverDown = cantileverDown;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_cantileverDown to " + this.cantileverDown + " on highBaySnapshot " + this.gemId, LogUtil.getLoggerName());
        const highBaySnapshotOpt: (HighBaySnapshot | null) = await FtdtManager.highBaySnapshotOpt(this.gemId);
        if ((highBaySnapshotOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(highBaySnapshotOpt).setCantileverDown$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.cantileverDown, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: HighBaySnapshotAccessPolicy = new HighBaySnapshotAccessPolicy();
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
HighBaySnapshot_setCantileverDown["__class"] = "ftdt.commands.HighBaySnapshot_setCantileverDown";




import { HighBaySnapshotAccessPolicy } from 'ftdt/HighBaySnapshotAccessPolicy';


import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';

