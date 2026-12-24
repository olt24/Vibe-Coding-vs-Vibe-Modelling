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

export class SimVacuumGripper_create extends Command<void> {
    simVacuumGripper: SimVacuumGripper;

    public constructor(simVacuumGripper: SimVacuumGripper) {
        super("dtps.commands.SimVacuumGripper_create");
        if (this.simVacuumGripper === undefined) { this.simVacuumGripper = null; }
        this.simVacuumGripper = simVacuumGripper;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeSimVacuumGripper(this.simVacuumGripper, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimVacuumGripperAccessPolicy = new SimVacuumGripperAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simVacuumGripper.getGemId()];
    }

    public getSimVacuumGripper(): SimVacuumGripper {
        return this.simVacuumGripper;
    }
}
SimVacuumGripper_create["__class"] = "dtps.commands.SimVacuumGripper_create";




import { SimVacuumGripperAccessPolicy } from 'dtps/SimVacuumGripperAccessPolicy';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { DtpsManager } from 'dtps/DtpsManager';

