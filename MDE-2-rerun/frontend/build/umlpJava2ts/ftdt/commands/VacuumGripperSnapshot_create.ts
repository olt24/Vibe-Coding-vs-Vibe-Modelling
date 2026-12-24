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

export class VacuumGripperSnapshot_create extends Command<void> {
    vacuumGripperSnapshot: VacuumGripperSnapshot;

    public constructor(vacuumGripperSnapshot: VacuumGripperSnapshot) {
        super("ftdt.commands.VacuumGripperSnapshot_create");
        if (this.vacuumGripperSnapshot === undefined) { this.vacuumGripperSnapshot = null; }
        this.vacuumGripperSnapshot = vacuumGripperSnapshot;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeVacuumGripperSnapshot(this.vacuumGripperSnapshot, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: VacuumGripperSnapshotAccessPolicy = new VacuumGripperSnapshotAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.vacuumGripperSnapshot.getGemId()];
    }

    public getVacuumGripperSnapshot(): VacuumGripperSnapshot {
        return this.vacuumGripperSnapshot;
    }
}
VacuumGripperSnapshot_create["__class"] = "ftdt.commands.VacuumGripperSnapshot_create";




import { VacuumGripperSnapshotAccessPolicy } from 'ftdt/VacuumGripperSnapshotAccessPolicy';


import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { FtdtManager } from 'ftdt/FtdtManager';

