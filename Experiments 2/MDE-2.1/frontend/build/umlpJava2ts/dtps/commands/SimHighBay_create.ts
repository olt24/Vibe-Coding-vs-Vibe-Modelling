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

export class SimHighBay_create extends Command<void> {
    simHighBay: SimHighBay;

    public constructor(simHighBay: SimHighBay) {
        super("dtps.commands.SimHighBay_create");
        if (this.simHighBay === undefined) { this.simHighBay = null; }
        this.simHighBay = simHighBay;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeSimHighBay(this.simHighBay, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimHighBayAccessPolicy = new SimHighBayAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simHighBay.getGemId()];
    }

    public getSimHighBay(): SimHighBay {
        return this.simHighBay;
    }
}
SimHighBay_create["__class"] = "dtps.commands.SimHighBay_create";




import { SimHighBayAccessPolicy } from 'dtps/SimHighBayAccessPolicy';


import { SimHighBay } from 'dtps/SimHighBay';


import { DtpsManager } from 'dtps/DtpsManager';

