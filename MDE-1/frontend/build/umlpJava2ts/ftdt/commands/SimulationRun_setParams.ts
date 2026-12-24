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

export class SimulationRun_setParams extends Command<void> {
    gemId: number;

    paramsGemId: number;

    public constructor(gemId: number, paramsGemId: number) {
        super("ftdt.commands.SimulationRun_setParams");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.paramsGemId === undefined) { this.paramsGemId = 0; }
        this.gemId = gemId;
        this.paramsGemId = paramsGemId;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_params to " + this.paramsGemId + " on simulationRun " + this.gemId, LogUtil.getLoggerName());
        const simulationRunOpt: (SimulationRun | null) = await FtdtManager.simulationRunOpt(this.gemId);
        if ((simulationRunOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationRunOpt).setParamsGem$umlp_backendrte_common_Gem$umlp_backendrte_common_NotificationScope((await FtdtManager.createSimulationParametersGem(this.paramsGemId)), NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public getEffectedGemIds(): Array<number> {
        return [this.gemId, this.paramsGemId];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap1: SimulationRunAccessPolicy = new SimulationRunAccessPolicy();
        const ap2: SimulationParametersAccessPolicy = new SimulationParametersAccessPolicy();
        return ap1.checkUpdatePermission(this) && ap2.checkUpdatePermission(this);
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getParamsGemId(): number {
        return this.paramsGemId;
    }
}
SimulationRun_setParams["__class"] = "ftdt.commands.SimulationRun_setParams";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { SimulationParametersAccessPolicy } from 'ftdt/SimulationParametersAccessPolicy';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { FtdtManager } from 'ftdt/FtdtManager';

