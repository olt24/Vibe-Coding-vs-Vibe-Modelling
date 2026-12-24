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

export class SimMultiProcessing_setTurntablePosition extends Command<void> {
    gemId: number;

    turntablePosition: SimTurntablePosition;

    public constructor(gemId: number, turntablePosition: SimTurntablePosition) {
        super("dtps.commands.SimMultiProcessing_setTurntablePosition");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.turntablePosition === undefined) { this.turntablePosition = null; }
        this.gemId = gemId;
        this.turntablePosition = turntablePosition;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_turntablePosition to " + this.turntablePosition + " on simMultiProcessing " + this.gemId, LogUtil.getLoggerName());
        const simMultiProcessingOpt: (SimMultiProcessing | null) = await DtpsManager.simMultiProcessingOpt(this.gemId);
        if ((simMultiProcessingOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simMultiProcessingOpt).setTurntablePosition$dtps_SimTurntablePosition$umlp_backendrte_common_NotificationScope(this.turntablePosition, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMultiProcessingAccessPolicy = new SimMultiProcessingAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getTurntablePosition(): SimTurntablePosition {
        return this.turntablePosition;
    }
}
SimMultiProcessing_setTurntablePosition["__class"] = "dtps.commands.SimMultiProcessing_setTurntablePosition";




import { SimTurntablePosition } from 'dtps/SimTurntablePosition';


import { SimMultiProcessingAccessPolicy } from 'dtps/SimMultiProcessingAccessPolicy';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { DtpsManager } from 'dtps/DtpsManager';

