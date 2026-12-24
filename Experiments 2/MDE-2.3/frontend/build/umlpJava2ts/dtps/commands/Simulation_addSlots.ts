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

export class Simulation_addSlots extends Command<void> {
    gemId: number;

    slotsGemId: number;

    indexInList: number;

    public constructor(gemId: number, slotsGemId: number, indexInList: number) {
        super("dtps.commands.Simulation_addSlots");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.slotsGemId === undefined) { this.slotsGemId = 0; }
        if (this.indexInList === undefined) { this.indexInList = 0; }
        this.gemId = gemId;
        this.slotsGemId = slotsGemId;
        this.indexInList = indexInList;
    }

    public async doAction(): Promise<StatusResult> {
        const simulationOpt: (Simulation | null) = await DtpsManager.simulationOpt(this.gemId);
        if ((simulationOpt == null)){
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
        const slotsOpt: (SimMachine | null) = await DtpsManager.simMachineOpt(this.slotsGemId);
        if ((slotsOpt == null)){
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
        await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationOpt).addSlots$int$dtps_SimMachine$umlp_backendrte_common_NotificationScope(this.indexInList, ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(slotsOpt), NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulationAccessPolicy = new SimulationAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.gemId, this.slotsGemId];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public getSlotsGemId(): number {
        return this.slotsGemId;
    }

    public getIndexInList(): number {
        return this.indexInList;
    }
}
Simulation_addSlots["__class"] = "dtps.commands.Simulation_addSlots";




import { SimulationAccessPolicy } from 'dtps/SimulationAccessPolicy';


import { Simulation } from 'dtps/Simulation';


import { SimMachine } from 'dtps/SimMachine';


import { DtpsManager } from 'dtps/DtpsManager';

