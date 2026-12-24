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

export class SimulationParameters_setSpeedMultiplier extends Command<void> {
    gemId: number;

    speedMultiplier: number;

    public constructor(gemId: number, speedMultiplier: number) {
        super("ftdt.commands.SimulationParameters_setSpeedMultiplier");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.speedMultiplier === undefined) { this.speedMultiplier = null; }
        this.gemId = gemId;
        this.speedMultiplier = speedMultiplier;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_speedMultiplier to " + this.speedMultiplier + " on simulationParameters " + this.gemId, LogUtil.getLoggerName());
        const simulationParametersOpt: (SimulationParameters | null) = await FtdtManager.simulationParametersOpt(this.gemId);
        if ((simulationParametersOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationParametersOpt).setSpeedMultiplier$java_lang_Integer$umlp_backendrte_common_NotificationScope(this.speedMultiplier, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationParametersAccessPolicy = new SimulationParametersAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getSpeedMultiplier(): number {
        return this.speedMultiplier;
    }
}
SimulationParameters_setSpeedMultiplier["__class"] = "ftdt.commands.SimulationParameters_setSpeedMultiplier";




import { SimulationParametersAccessPolicy } from 'ftdt/SimulationParametersAccessPolicy';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { FtdtManager } from 'ftdt/FtdtManager';

