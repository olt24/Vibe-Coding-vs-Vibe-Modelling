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

export class SimulationRun_setTimeEnded extends Command<void> {
    gemId: number;

    timeEnded: (Date | null);

    public constructor(gemId: number, timeEnded: (Date | null)) {
        super("ftdt.commands.SimulationRun_setTimeEnded");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.timeEnded === undefined) { this.timeEnded = null; }
        this.gemId = gemId;
        this.timeEnded = timeEnded;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_timeEnded to " + this.timeEnded + " on simulationRun " + this.gemId, LogUtil.getLoggerName());
        const simulationRunOpt: (SimulationRun | null) = await FtdtManager.simulationRunOpt(this.gemId);
        if ((simulationRunOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationRunOpt).setTimeEnded$java_util_Optional$umlp_backendrte_common_NotificationScope(this.timeEnded, NotificationScope.LOCAL);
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

    public getTimeEnded(): Date {
        if (this.isPresentTimeEnded()){
            return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.timeEnded);
        }
        Log.error("0xA7003x03337 get for TimeEnded can\'t return a value. Attribute is empty.");
        throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
    }

    public isPresentTimeEnded(): boolean {
        return (this.timeEnded != null);
    }
}
SimulationRun_setTimeEnded["__class"] = "ftdt.commands.SimulationRun_setTimeEnded";




import { SimulationRunAccessPolicy } from 'ftdt/SimulationRunAccessPolicy';


import { SimulationRun } from 'ftdt/SimulationRun';


import { FtdtManager } from 'ftdt/FtdtManager';

