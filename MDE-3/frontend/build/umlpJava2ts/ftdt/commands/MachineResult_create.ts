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

export class MachineResult_create extends Command<void> {
    machineResult: MachineResult;

    public constructor(machineResult: MachineResult) {
        super("ftdt.commands.MachineResult_create");
        if (this.machineResult === undefined) { this.machineResult = null; }
        this.machineResult = machineResult;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeMachineResult(this.machineResult, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MachineResultAccessPolicy = new MachineResultAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.machineResult.getGemId()];
    }

    public getMachineResult(): MachineResult {
        return this.machineResult;
    }
}
MachineResult_create["__class"] = "ftdt.commands.MachineResult_create";




import { MachineResultAccessPolicy } from 'ftdt/MachineResultAccessPolicy';


import { MachineResult } from 'ftdt/MachineResult';


import { FtdtManager } from 'ftdt/FtdtManager';

