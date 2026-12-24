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

export class SimHighBay_setResult extends Command<void> {
    gemId: number;

    resultGemId: number;

    public constructor(gemId: number, resultGemId: number) {
        super("dtps.commands.SimHighBay_setResult");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.resultGemId === undefined) { this.resultGemId = 0; }
        this.gemId = gemId;
        this.resultGemId = resultGemId;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_result to " + this.resultGemId + " on simHighBay " + this.gemId, LogUtil.getLoggerName());
        const simHighBayOpt: (SimHighBay | null) = await DtpsManager.simHighBayOpt(this.gemId);
        if ((simHighBayOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simHighBayOpt).setResultGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope((await DtpsManager.createSimMachineResultGem(this.resultGemId)), NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public getEffectedGemIds(): Array<number> {
        return [this.gemId, this.resultGemId];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap1: SimHighBayAccessPolicy = new SimHighBayAccessPolicy();
        const ap2: SimMachineResultAccessPolicy = new SimMachineResultAccessPolicy();
        return ap1.checkUpdatePermission(this) && ap2.checkUpdatePermission(this);
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getResultGemId(): number {
        return this.resultGemId;
    }
}
SimHighBay_setResult["__class"] = "dtps.commands.SimHighBay_setResult";




import { SimMachineResultAccessPolicy } from 'dtps/SimMachineResultAccessPolicy';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimHighBayAccessPolicy } from 'dtps/SimHighBayAccessPolicy';


import { SimHighBay } from 'dtps/SimHighBay';


import { DtpsManager } from 'dtps/DtpsManager';

