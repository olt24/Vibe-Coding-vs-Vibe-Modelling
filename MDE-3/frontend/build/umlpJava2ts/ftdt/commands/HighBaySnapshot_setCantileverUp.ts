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

export class HighBaySnapshot_setCantileverUp extends Command<void> {
    gemId: number;

    cantileverUp: boolean;

    public constructor(gemId: number, cantileverUp: boolean) {
        super("ftdt.commands.HighBaySnapshot_setCantileverUp");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.cantileverUp === undefined) { this.cantileverUp = null; }
        this.gemId = gemId;
        this.cantileverUp = cantileverUp;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_cantileverUp to " + this.cantileverUp + " on highBaySnapshot " + this.gemId, LogUtil.getLoggerName());
        const highBaySnapshotOpt: (HighBaySnapshot | null) = await FtdtManager.highBaySnapshotOpt(this.gemId);
        if ((highBaySnapshotOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(highBaySnapshotOpt).setCantileverUp$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.cantileverUp, NotificationScope.LOCAL);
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

    public isCantileverUp(): boolean {
        return this.cantileverUp;
    }
}
HighBaySnapshot_setCantileverUp["__class"] = "ftdt.commands.HighBaySnapshot_setCantileverUp";




import { HighBaySnapshotAccessPolicy } from 'ftdt/HighBaySnapshotAccessPolicy';


import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';

