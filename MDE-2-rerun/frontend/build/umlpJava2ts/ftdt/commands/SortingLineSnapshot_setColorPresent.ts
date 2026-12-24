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

export class SortingLineSnapshot_setColorPresent extends Command<void> {
    gemId: number;

    colorPresent: Colour;

    public constructor(gemId: number, colorPresent: Colour) {
        super("ftdt.commands.SortingLineSnapshot_setColorPresent");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.colorPresent === undefined) { this.colorPresent = null; }
        this.gemId = gemId;
        this.colorPresent = colorPresent;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_colorPresent to " + this.colorPresent + " on sortingLineSnapshot " + this.gemId, LogUtil.getLoggerName());
        const sortingLineSnapshotOpt: (SortingLineSnapshot | null) = await FtdtManager.sortingLineSnapshotOpt(this.gemId);
        if ((sortingLineSnapshotOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(sortingLineSnapshotOpt).setColorPresent$ftdt_Colour$umlp_backendrte_common_NotificationScope(this.colorPresent, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SortingLineSnapshotAccessPolicy = new SortingLineSnapshotAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getColorPresent(): Colour {
        return this.colorPresent;
    }
}
SortingLineSnapshot_setColorPresent["__class"] = "ftdt.commands.SortingLineSnapshot_setColorPresent";




import { SortingLineSnapshotAccessPolicy } from 'ftdt/SortingLineSnapshotAccessPolicy';


import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';


import { Colour } from 'ftdt/Colour';

