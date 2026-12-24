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

export class SimMachineResult_create extends Command<void> {
    simMachineResult: SimMachineResult;

    public constructor(simMachineResult: SimMachineResult) {
        super("dtps.commands.SimMachineResult_create");
        if (this.simMachineResult === undefined) { this.simMachineResult = null; }
        this.simMachineResult = simMachineResult;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeSimMachineResult(this.simMachineResult, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMachineResultAccessPolicy = new SimMachineResultAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simMachineResult.getGemId()];
    }

    public getSimMachineResult(): SimMachineResult {
        return this.simMachineResult;
    }
}
SimMachineResult_create["__class"] = "dtps.commands.SimMachineResult_create";




import { SimMachineResultAccessPolicy } from 'dtps/SimMachineResultAccessPolicy';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { DtpsManager } from 'dtps/DtpsManager';

