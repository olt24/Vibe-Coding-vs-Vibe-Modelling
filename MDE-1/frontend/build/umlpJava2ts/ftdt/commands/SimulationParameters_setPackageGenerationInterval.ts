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

export class SimulationParameters_setPackageGenerationInterval extends Command<void> {
    gemId: number;

    packageGenerationInterval: number;

    public constructor(gemId: number, packageGenerationInterval: number) {
        super("ftdt.commands.SimulationParameters_setPackageGenerationInterval");
        if (this.gemId === undefined) { this.gemId = 0; }
        if (this.packageGenerationInterval === undefined) { this.packageGenerationInterval = null; }
        this.gemId = gemId;
        this.packageGenerationInterval = packageGenerationInterval;
    }

    public async doAction(): Promise<StatusResult> {
        Log.trace("Executing set_packageGenerationInterval to " + this.packageGenerationInterval + " on simulationParameters " + this.gemId, LogUtil.getLoggerName());
        const simulationParametersOpt: (SimulationParameters | null) = await FtdtManager.simulationParametersOpt(this.gemId);
        if ((simulationParametersOpt != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(simulationParametersOpt).setPackageGenerationInterval$java_lang_Double$umlp_backendrte_common_NotificationScope(this.packageGenerationInterval, NotificationScope.LOCAL);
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

    public getPackageGenerationInterval(): number {
        return this.packageGenerationInterval;
    }
}
SimulationParameters_setPackageGenerationInterval["__class"] = "ftdt.commands.SimulationParameters_setPackageGenerationInterval";




import { SimulationParametersAccessPolicy } from 'ftdt/SimulationParametersAccessPolicy';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { FtdtManager } from 'ftdt/FtdtManager';

