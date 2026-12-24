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

export class SimulationParameters_addMachinePowerMultipliers extends Command<void> {
    gemId: number;

    machinePowerMultipliers: number;

    indexInList: number;

    public constructor(gemId: number, machinePowerMultipliers: number, indexInList: number) {
        super("ftdt.commands.SimulationParameters_addMachinePowerMultipliers");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.machinePowerMultipliers === undefined) { this.machinePowerMultipliers = null; }
        if (this.indexInList === undefined) { this.indexInList = 0; }
        this.gemId = gemId;
        this.machinePowerMultipliers = machinePowerMultipliers;
        this.indexInList = indexInList;
    }

    public async doAction(): Promise<StatusResult> {
        const simulationParametersOpt: (SimulationParameters | null) = await FtdtManager.simulationParametersOpt(this.gemId);
        if ((simulationParametersOpt == null)){
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
        await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationParametersOpt).addMachinePowerMultipliers$int$java_lang_Double$umlp_backendrte_common_NotificationScope(this.indexInList, this.machinePowerMultipliers, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationParametersAccessPolicy = new SimulationParametersAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getMachinePowerMultipliers(): number {
        return this.machinePowerMultipliers;
    }

    public getIndexInList(): number {
        return this.indexInList;
    }
}
SimulationParameters_addMachinePowerMultipliers["__class"] = "ftdt.commands.SimulationParameters_addMachinePowerMultipliers";




import { SimulationParametersAccessPolicy } from 'ftdt/SimulationParametersAccessPolicy';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { FtdtManager } from 'ftdt/FtdtManager';

