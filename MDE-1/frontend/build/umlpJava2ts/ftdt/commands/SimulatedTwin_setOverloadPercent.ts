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

export class SimulatedTwin_setOverloadPercent extends Command<void> {
    gemId: number;

    overloadPercent: number;

    public constructor(gemId: number, overloadPercent: number) {
        super("ftdt.commands.SimulatedTwin_setOverloadPercent");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.overloadPercent === undefined) { this.overloadPercent = null; }
        this.gemId = gemId;
        this.overloadPercent = overloadPercent;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_overloadPercent to " + this.overloadPercent + " on simulatedTwin " + this.gemId, LogUtil.getLoggerName());
        const simulatedTwinOpt: (SimulatedTwin | null) = await FtdtManager.simulatedTwinOpt(this.gemId);
        if ((simulatedTwinOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulatedTwinOpt).setOverloadPercent$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.overloadPercent, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulatedTwinAccessPolicy = new SimulatedTwinAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getOverloadPercent(): number {
        return this.overloadPercent;
    }
}
SimulatedTwin_setOverloadPercent["__class"] = "ftdt.commands.SimulatedTwin_setOverloadPercent";




import { SimulatedTwinAccessPolicy } from 'ftdt/SimulatedTwinAccessPolicy';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

