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

export class SimHighBay_setStoredItems extends Command<void> {
    gemId: number;

    storedItems: number;

    public constructor(gemId: number, storedItems: number) {
        super("dtps.commands.SimHighBay_setStoredItems");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.storedItems === undefined) { this.storedItems = null; }
        this.gemId = gemId;
        this.storedItems = storedItems;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_storedItems to " + this.storedItems + " on simHighBay " + this.gemId, LogUtil.getLoggerName());
        const simHighBayOpt: (SimHighBay | null) = await DtpsManager.simHighBayOpt(this.gemId);
        if ((simHighBayOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simHighBayOpt).setStoredItems$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.storedItems, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimHighBayAccessPolicy = new SimHighBayAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getStoredItems(): number {
        return this.storedItems;
    }
}
SimHighBay_setStoredItems["__class"] = "dtps.commands.SimHighBay_setStoredItems";




import { SimHighBayAccessPolicy } from 'dtps/SimHighBayAccessPolicy';


import { SimHighBay } from 'dtps/SimHighBay';


import { DtpsManager } from 'dtps/DtpsManager';

