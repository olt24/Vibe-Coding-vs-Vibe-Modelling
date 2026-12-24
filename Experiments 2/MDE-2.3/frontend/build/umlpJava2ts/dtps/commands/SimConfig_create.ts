/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { ValidationMessage } from '@umlp/commonj2ts';
import { ValidationStatus } from '@umlp/commonj2ts';

export class SimConfig_create extends Command<void> {
    simConfig: SimConfig;

    public constructor(simConfig: SimConfig) {
        super("dtps.commands.SimConfig_create");
        if (this.simConfig === undefined) { this.simConfig = null; }
        this.simConfig = simConfig;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeSimConfig(this.simConfig, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimConfigAccessPolicy = new SimConfigAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simConfig.getGemId()];
    }

    public getSimConfig(): SimConfig {
        return this.simConfig;
    }
}
SimConfig_create["__class"] = "dtps.commands.SimConfig_create";




import { SimConfigAccessPolicy } from 'dtps/SimConfigAccessPolicy';


import { SimConfig } from 'dtps/SimConfig';


import { DtpsManager } from 'dtps/DtpsManager';

