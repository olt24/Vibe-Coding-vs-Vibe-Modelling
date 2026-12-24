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

export class SimPackage_create extends Command<void> {
    simPackage: SimPackage;

    public constructor(simPackage: SimPackage) {
        super("ftdt.commands.SimPackage_create");
        if (this.simPackage === undefined) { this.simPackage = null; }
        this.simPackage = simPackage;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeSimPackage(this.simPackage, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimPackageAccessPolicy = new SimPackageAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simPackage.getGemId()];
    }

    public getSimPackage(): SimPackage {
        return this.simPackage;
    }
}
SimPackage_create["__class"] = "ftdt.commands.SimPackage_create";




import { SimPackageAccessPolicy } from 'ftdt/SimPackageAccessPolicy';


import { SimPackage } from 'ftdt/SimPackage';


import { FtdtManager } from 'ftdt/FtdtManager';

