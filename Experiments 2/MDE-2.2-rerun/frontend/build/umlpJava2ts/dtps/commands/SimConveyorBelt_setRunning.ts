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

export class SimConveyorBelt_setRunning extends Command<void> {
    gemId: number;

    running: boolean;

    public constructor(gemId: number, running: boolean) {
        super("dtps.commands.SimConveyorBelt_setRunning");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.running === undefined) { this.running = null; }
        this.gemId = gemId;
        this.running = running;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_running to " + this.running + " on simConveyorBelt " + this.gemId, LogUtil.getLoggerName());
        const simConveyorBeltOpt: (SimConveyorBelt | null) = await DtpsManager.simConveyorBeltOpt(this.gemId);
        if ((simConveyorBeltOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simConveyorBeltOpt).setRunning$java_lang_Boolean$umlp_backendrte_common_NotificationScope(this.running, NotificationScope.LOCAL);
            return StatusResult.ok(this.getId());
        } else {
            GeneralErrorCollector.reportSyncError();
            return StatusResult.error(this.getId());
        }
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimConveyorBeltAccessPolicy = new SimConveyorBeltAccessPolicy();
        return ap.checkUpdatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.getGemId()];
    }

    public getGemId(): number {
        return this.gemId;
    }

    public isRunning(): boolean {
        return this.running;
    }
}
SimConveyorBelt_setRunning["__class"] = "dtps.commands.SimConveyorBelt_setRunning";




import { SimConveyorBeltAccessPolicy } from 'dtps/SimConveyorBeltAccessPolicy';


import { SimConveyorBelt } from 'dtps/SimConveyorBelt';


import { DtpsManager } from 'dtps/DtpsManager';

