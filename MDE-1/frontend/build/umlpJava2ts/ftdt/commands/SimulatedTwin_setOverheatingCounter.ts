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

export class SimulatedTwin_setOverheatingCounter extends Command<void> {
    gemId: number;

    overheatingCounter: number;

    public constructor(gemId: number, overheatingCounter: number) {
        super("ftdt.commands.SimulatedTwin_setOverheatingCounter");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.overheatingCounter === undefined) { this.overheatingCounter = null; }
        this.gemId = gemId;
        this.overheatingCounter = overheatingCounter;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_overheatingCounter to " + this.overheatingCounter + " on simulatedTwin " + this.gemId, LogUtil.getLoggerName());
        const simulatedTwinOpt: (SimulatedTwin | null) = await FtdtManager.simulatedTwinOpt(this.gemId);
        if ((simulatedTwinOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulatedTwinOpt).setOverheatingCounter$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.overheatingCounter, NotificationScope.LOCAL);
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

    public getOverheatingCounter(): number {
        return this.overheatingCounter;
    }
}
SimulatedTwin_setOverheatingCounter["__class"] = "ftdt.commands.SimulatedTwin_setOverheatingCounter";




import { SimulatedTwinAccessPolicy } from 'ftdt/SimulatedTwinAccessPolicy';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

