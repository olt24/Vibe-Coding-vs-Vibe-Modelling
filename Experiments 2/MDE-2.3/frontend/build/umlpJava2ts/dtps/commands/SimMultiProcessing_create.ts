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

export class SimMultiProcessing_create extends Command<void> {
    simMultiProcessing: SimMultiProcessing;

    public constructor(simMultiProcessing: SimMultiProcessing) {
        super("dtps.commands.SimMultiProcessing_create");
        if (this.simMultiProcessing === undefined) { this.simMultiProcessing = null; }
        this.simMultiProcessing = simMultiProcessing;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeSimMultiProcessing(this.simMultiProcessing, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMultiProcessingAccessPolicy = new SimMultiProcessingAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simMultiProcessing.getGemId()];
    }

    public getSimMultiProcessing(): SimMultiProcessing {
        return this.simMultiProcessing;
    }
}
SimMultiProcessing_create["__class"] = "dtps.commands.SimMultiProcessing_create";




import { SimMultiProcessingAccessPolicy } from 'dtps/SimMultiProcessingAccessPolicy';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { DtpsManager } from 'dtps/DtpsManager';

