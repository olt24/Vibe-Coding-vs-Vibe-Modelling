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

export class SimHighBay_setCranePosition extends Command<void> {
    gemId: number;

    cranePosition: SimCranePosition;

    public constructor(gemId: number, cranePosition: SimCranePosition) {
        super("dtps.commands.SimHighBay_setCranePosition");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.cranePosition === undefined) { this.cranePosition = null; }
        this.gemId = gemId;
        this.cranePosition = cranePosition;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_cranePosition to " + this.cranePosition + " on simHighBay " + this.gemId, LogUtil.getLoggerName());
        const simHighBayOpt: (SimHighBay | null) = await DtpsManager.simHighBayOpt(this.gemId);
        if ((simHighBayOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simHighBayOpt).setCranePosition$dtps_SimCranePosition$umlp_backendrte_common_NotificationScope(this.cranePosition, NotificationScope.LOCAL);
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

    public getCranePosition(): SimCranePosition {
        return this.cranePosition;
    }
}
SimHighBay_setCranePosition["__class"] = "dtps.commands.SimHighBay_setCranePosition";




import { SimHighBayAccessPolicy } from 'dtps/SimHighBayAccessPolicy';


import { SimHighBay } from 'dtps/SimHighBay';


import { SimCranePosition } from 'dtps/SimCranePosition';


import { DtpsManager } from 'dtps/DtpsManager';

