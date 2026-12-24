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

export class SimulationRun_setRealTimePerPackage extends Command<void> {
    gemId: number;

    realTimePerPackage: number;

    public constructor(gemId: number, realTimePerPackage: number) {
        super("ftdt.commands.SimulationRun_setRealTimePerPackage");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.realTimePerPackage === undefined) { this.realTimePerPackage = null; }
        this.gemId = gemId;
        this.realTimePerPackage = realTimePerPackage;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_realTimePerPackage to " + this.realTimePerPackage + " on simulationRun " + this.gemId, LogUtil.getLoggerName());
        const simulationRunOpt: (SimulationRun | null) = await FtdtManager.simulationRunOpt(this.gemId);
        if ((simulationRunOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationRunOpt).setRealTimePerPackage$java_lang_Double$umlp_backendrte_common_NotificationScope(this.realTimePerPackage, NotificationScope.LOCAL);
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

    public getRealTimePerPackage(): number {
        return this.realTimePerPackage;
    }
}
SimulationRun_setRealTimePerPackage["__class"] = "ftdt.commands.SimulationRun_setRealTimePerPackage";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { FtdtManager } from 'ftdt/FtdtManager';

