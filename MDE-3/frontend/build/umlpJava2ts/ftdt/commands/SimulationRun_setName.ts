/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export class SimulationRun_setName extends Command<void> {
    gemId: number;

    name: string;

    public constructor(gemId: number, name: string) {
        super("ftdt.commands.SimulationRun_setName");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.name === undefined) { this.name = null; }
        this.gemId = gemId;
        this.name = name;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_name to " + this.name + " on simulationRun " + this.gemId, LogUtil.getLoggerName());
        const simulationRunOpt: (SimulationRun | null) = await FtdtManager.simulationRunOpt(this.gemId);
        if ((simulationRunOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationRunOpt).setName$java_lang_String$umlp_backendrte_common_NotificationScope(this.name, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationRunAccessPolicy = new SimulationRunAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getName(): string {
        return this.name;
    }
}
SimulationRun_setName["__class"] = "ftdt.commands.SimulationRun_setName";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { FtdtManager } from 'ftdt/FtdtManager';

